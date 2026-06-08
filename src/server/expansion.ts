import { createServerFn } from '@tanstack/react-start'
import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@supabase/supabase-js'
import type {
  Franchise, GameState, ProtectionListResult, TradeEvaluation,
  FAEvaluation, SeasonResult, RosterAddition, DraftPick, TradeOffer,
} from '#/lib/nba-types'
import type { NBAPlayer } from '#/lib/nba-types'

function getSupabase() {
  return createClient(
    process.env.VITE_SUPABASE_URL!,
    process.env.VITE_SUPABASE_ANON_KEY!
  )
}

function getAnthropic() {
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
}

const NBA_SYSTEM_PROMPT = `You are a veteran NBA front office executive with 20+ years of experience. You think deeply about cap implications, age curves, contract value, positional fit, and long-term team building. You respond with structured JSON only — no markdown, no prose outside the JSON. Be realistic and occasionally unpredictable like a real GM.`

// ── FRANCHISE CRUD ──────────────────────────────────────────────────────────

export const createFranchise = createServerFn({ method: 'POST' })
  .validator((d: Omit<Franchise, 'id' | 'createdAt' | 'phase'>) => d)
  .handler(async ({ data }) => {
    const sb = getSupabase()
    const { data: franchise, error } = await sb
      .from('franchises')
      .insert({
        city: data.city,
        team_name: data.teamName,
        abbreviation: data.abbreviation,
        arena_name: data.arenaName,
        primary_color: data.primaryColor,
        secondary_color: data.secondaryColor,
        phase: 'protection',
      })
      .select()
      .single()
    if (error) throw new Error(error.message)

    await sb.from('game_states').insert({
      franchise_id: franchise.id,
      protection_lists: {},
      drafted_player_ids: [],
      roster_additions: [],
      waived: [],
      draft_picks: [{ round: 1, year: 2026, originalTeam: franchise.abbreviation, tradedTo: null }],
      season_result: null,
    })

    return mapFranchise(franchise)
  })

export const getFranchise = createServerFn({ method: 'GET' })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    const sb = getSupabase()
    const { data, error } = await sb.from('franchises').select('*').eq('id', id).single()
    if (error) throw new Error(error.message)
    return mapFranchise(data)
  })

export const listFranchises = createServerFn({ method: 'GET' })
  .handler(async () => {
    const sb = getSupabase()
    const { data, error } = await sb.from('franchises').select('*').order('created_at', { ascending: false })
    if (error) throw new Error(error.message)
    return (data ?? []).map(mapFranchise)
  })

export const updateFranchisePhase = createServerFn({ method: 'POST' })
  .validator((d: { id: string; phase: string }) => d)
  .handler(async ({ data }) => {
    const sb = getSupabase()
    const { error } = await sb.from('franchises').update({ phase: data.phase }).eq('id', data.id)
    if (error) throw new Error(error.message)
    return { ok: true }
  })

// ── GAME STATE ──────────────────────────────────────────────────────────────

export const getGameState = createServerFn({ method: 'GET' })
  .validator((franchiseId: string) => franchiseId)
  .handler(async ({ data: franchiseId }) => {
    const sb = getSupabase()
    const { data, error } = await sb
      .from('game_states').select('*').eq('franchise_id', franchiseId).single()
    if (error) throw new Error(error.message)
    return mapGameState(data)
  })

export const saveProtectionLists = createServerFn({ method: 'POST' })
  .validator((d: { franchiseId: string; lists: Record<string, string[]> }) => d)
  .handler(async ({ data }) => {
    const sb = getSupabase()
    const { error } = await sb
      .from('game_states')
      .update({ protection_lists: data.lists, updated_at: new Date().toISOString() })
      .eq('franchise_id', data.franchiseId)
    if (error) throw new Error(error.message)
    await sb.from('franchises').update({ phase: 'draft' }).eq('id', data.franchiseId)
    return { ok: true }
  })

export const saveDraftPicks = createServerFn({ method: 'POST' })
  .validator((d: { franchiseId: string; draftedPlayerIds: string[] }) => d)
  .handler(async ({ data }) => {
    const sb = getSupabase()
    const { error } = await sb
      .from('game_states')
      .update({ drafted_player_ids: data.draftedPlayerIds, updated_at: new Date().toISOString() })
      .eq('franchise_id', data.franchiseId)
    if (error) throw new Error(error.message)
    await sb.from('franchises').update({ phase: 'build' }).eq('id', data.franchiseId)
    return { ok: true }
  })

export const saveRosterAdditions = createServerFn({ method: 'POST' })
  .validator((d: { franchiseId: string; additions: RosterAddition[]; waived: string[] }) => d)
  .handler(async ({ data }) => {
    const sb = getSupabase()
    const { error } = await sb
      .from('game_states')
      .update({
        roster_additions: data.additions,
        waived: data.waived,
        updated_at: new Date().toISOString(),
      })
      .eq('franchise_id', data.franchiseId)
    if (error) throw new Error(error.message)
    return { ok: true }
  })

export const saveSeasonResult = createServerFn({ method: 'POST' })
  .validator((d: { franchiseId: string; result: SeasonResult }) => d)
  .handler(async ({ data }) => {
    const sb = getSupabase()
    const { error } = await sb
      .from('game_states')
      .update({ season_result: data.result, updated_at: new Date().toISOString() })
      .eq('franchise_id', data.franchiseId)
    if (error) throw new Error(error.message)
    await sb.from('franchises').update({ phase: 'complete' }).eq('id', data.franchiseId)
    return { ok: true }
  })

// ── CLAUDE: PROTECTION LISTS ────────────────────────────────────────────────

export const generateProtectionLists = createServerFn({ method: 'POST' })
  .validator((d: { teams: { abbr: string; name: string; players: NBAPlayer[] }[] }) => d)
  .handler(async ({ data }) => {
    const client = getAnthropic()
    const results: ProtectionListResult[] = []

    for (const team of data.teams) {
      const playerList = team.players.map(p =>
        `${p.id} | ${p.name} | ${p.position} | Age ${p.age} | ${p.stats.ppg}PPG/${p.stats.rpg}RPG/${p.stats.apg}APG | $${p.contract.aav}M/${p.contract.yearsRemaining}yr${p.contract.hasNoTradeClause ? ' NTC' : ''}${p.contract.isMaxContract ? ' MAX' : ''}`
      ).join('\n')

      const msg = await client.messages.create({
        model: 'claude-sonnet-4-6',
        max_tokens: 512,
        system: NBA_SYSTEM_PROMPT,
        messages: [{
          role: 'user',
          content: `You are GM of the ${team.name}. An expansion team is entering the league and you must submit your protection list. Protect exactly 8 players. Players with NTC are auto-protected. Consider: star players, team-friendly contracts, young upside, positional balance. Sacrificing aging veterans on bad deals may help your rebuild.

Roster:
${playerList}

Respond with ONLY this JSON (no extra text):
{"protectedIds":["id1","id2","id3","id4","id5","id6","id7","id8"],"reasoning":"<2 sentences explaining your protection strategy>"}`
        }],
      })

      const text = msg.content[0].type === 'text' ? msg.content[0].text.trim() : '{}'
      try {
        const parsed = JSON.parse(text)
        const ntcIds = team.players.filter(p => p.contract.hasNoTradeClause).map(p => p.id)
        const protected8 = [...new Set([...ntcIds, ...(parsed.protectedIds ?? [])])].slice(0, 8)
        results.push({ teamAbbr: team.abbr, protectedIds: protected8, reasoning: parsed.reasoning ?? '' })
      } catch {
        const top8 = [...team.players].sort((a, b) => b.stats.ppg - a.stats.ppg).slice(0, 8).map(p => p.id)
        results.push({ teamAbbr: team.abbr, protectedIds: top8, reasoning: 'Protected top scorers by default.' })
      }
    }

    return results
  })

// ── CLAUDE: TRADE EVALUATION ─────────────────────────────────────────────────

export const evaluateTrade = createServerFn({ method: 'POST' })
  .validator((d: {
    otherTeam: string
    otherTeamName: string
    userFranchiseName: string
    offer: TradeOffer
    userGivesPlayers: NBAPlayer[]
    userReceivesPlayers: NBAPlayer[]
  }) => d)
  .handler(async ({ data }) => {
    const client = getAnthropic()

    const giving = data.userGivesPlayers.map(p =>
      `${p.name} (${p.position}, ${p.age}yo, ${p.stats.ppg}PPG, $${p.contract.aav}M/${p.contract.yearsRemaining}yr)`
    ).join(', ')
    const receiving = data.userReceivesPlayers.map(p =>
      `${p.name} (${p.position}, ${p.age}yo, ${p.stats.ppg}PPG, $${p.contract.aav}M/${p.contract.yearsRemaining}yr)`
    ).join(', ')

    const msg = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 512,
      system: NBA_SYSTEM_PROMPT,
      messages: [{
        role: 'user',
        content: `You are the GM of the ${data.otherTeamName}. The ${data.userFranchiseName} (expansion team) proposes this trade:

They give you: ${giving}
You give them: ${receiving}

Evaluate this trade from YOUR perspective as ${data.otherTeamName} GM. Consider fit, cap, age, value exchange.

Respond ONLY with JSON:
{"accept":true/false,"reasoning":"<2-3 sentences from your GM perspective>","counterOffer":null}

If rejecting, you may optionally propose a counter — include it as:
{"accept":false,"reasoning":"...","counterOffer":{"userGives":["id1"],"userReceives":["id2"],"picksInvolved":[]}}`
      }],
    })

    const text = msg.content[0].type === 'text' ? msg.content[0].text.trim() : '{}'
    try {
      return JSON.parse(text) as TradeEvaluation
    } catch {
      return { accept: false, counterOffer: null, reasoning: 'Trade declined at this time.' } as TradeEvaluation
    }
  })

// ── CLAUDE: FREE AGENT EVALUATION ───────────────────────────────────────────

export const evaluateFreeAgent = createServerFn({ method: 'POST' })
  .validator((d: {
    player: NBAPlayer
    offerAav: number
    offerYears: number
    franchiseName: string
    currentRoster: NBAPlayer[]
  }) => d)
  .handler(async ({ data }) => {
    const client = getAnthropic()

    const rosterSummary = data.currentRoster.slice(0, 8).map(p =>
      `${p.name} (${p.position})`
    ).join(', ')

    const msg = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 384,
      system: NBA_SYSTEM_PROMPT,
      messages: [{
        role: 'user',
        content: `Free agent ${data.player.name} (${data.player.position}, ${data.player.age}yo, ${data.player.stats.ppg}PPG/${data.player.stats.rpg}RPG/${data.player.stats.apg}APG, market value ~$${data.player.contract.aav}M/yr) is evaluating offers.

The ${data.franchiseName} offers: $${data.offerAav}M/yr for ${data.offerYears} years.
Their current roster: ${rosterSummary}

As the player's agent/advisor, would you accept this offer? Consider: market rate, role fit, winning chances (expansion team = rebuilding), term.

Respond ONLY with JSON:
{"accept":true/false,"reasoning":"<2 sentences>","counterAav":null,"counterYears":null}

If rejecting, you may include counter terms as numbers.`
      }],
    })

    const text = msg.content[0].type === 'text' ? msg.content[0].text.trim() : '{}'
    try {
      return JSON.parse(text) as FAEvaluation
    } catch {
      return { accept: false, reasoning: 'Player is evaluating other options.', counterAav: null, counterYears: null } as FAEvaluation
    }
  })

// ── CLAUDE: SEASON SIMULATION ────────────────────────────────────────────────

export const simulateSeason = createServerFn({ method: 'POST' })
  .validator((d: {
    franchise: Franchise
    roster: NBAPlayer[]
    additions: RosterAddition[]
    draftPicks: DraftPick[]
  }) => d)
  .handler(async ({ data }) => {
    const client = getAnthropic()

    const rosterStr = data.roster.map(p =>
      `${p.name} | ${p.position} | ${p.age}yo | ${p.stats.ppg}PPG/${p.stats.rpg}RPG/${p.stats.apg}APG | $${p.contract.aav}M`
    ).join('\n')

    const msg = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      system: NBA_SYSTEM_PROMPT,
      messages: [{
        role: 'user',
        content: `Simulate the inaugural NBA season for the ${data.franchise.city} ${data.franchise.teamName}, an expansion franchise.

Full Roster:
${rosterStr}

Important context: Many of these players were previously in limited or poor fits on their old teams. On this expansion franchise they have new roles, fresh starts, and a coach who believes in them. Young players (under 25) with talent may break out with increased opportunity. Veterans who were buried on deep rosters may rediscover their prime. Consider each player's upside and new situation — this team could surprise people. Expansion teams typically win 20-35 games, but a well-constructed roster with players seizing opportunity could reach 40+ wins. Give them a compelling narrative arc that reflects how opportunity transforms careers.

Respond ONLY with JSON matching this exact shape:
{
  "wins": <integer>,
  "losses": <integer>,
  "record": "<W>-<L>",
  "standingConference": <1-15>,
  "standingLeague": <1-30>,
  "playoffResult": null,
  "topPerformers": [
    {"playerId":"<id>","playerName":"<name>","statLine":"<e.g. 22.4 PPG / 6.2 RPG / 5.1 APG>"}
  ],
  "keyMoments": [
    "<moment 1>",
    "<moment 2>",
    "<moment 3>",
    "<moment 4>",
    "<moment 5>"
  ],
  "awards": [
    {"award":"<e.g. Most Improved Player>","playerName":"<name>","isWinner":false}
  ],
  "grade": "<A+|A|A-|B+|B|B-|C+|C|C-|D+|D|F>",
  "gradeReasoning": "<2-3 sentences grading the GM's expansion draft and roster building>",
  "narrative": "<3-4 sentences painting the full season story — opening night, mid-season arc, how it ended>"
}`
      }],
    })

    const text = msg.content[0].type === 'text' ? msg.content[0].text.trim() : '{}'
    try {
      return JSON.parse(text) as SeasonResult
    } catch {
      return {
        wins: 24, losses: 58, record: '24-58',
        standingConference: 14, standingLeague: 28,
        playoffResult: null,
        topPerformers: [],
        keyMoments: ['Expansion season completed.'],
        awards: [],
        grade: 'C',
        gradeReasoning: 'Typical expansion season. Room to grow.',
        narrative: `The ${data.franchise.city} ${data.franchise.teamName} completed their inaugural season with growing pains typical of an expansion franchise.`,
      } as SeasonResult
    }
  })

// ── HELPERS ──────────────────────────────────────────────────────────────────

function mapFranchise(row: Record<string, unknown>): Franchise {
  return {
    id: row.id as string,
    city: row.city as string,
    teamName: row.team_name as string,
    abbreviation: row.abbreviation as string,
    arenaName: row.arena_name as string,
    primaryColor: row.primary_color as string,
    secondaryColor: row.secondary_color as string,
    phase: row.phase as Franchise['phase'],
    createdAt: row.created_at as string,
  }
}

function mapGameState(row: Record<string, unknown>): GameState {
  return {
    id: row.id as string,
    franchiseId: row.franchise_id as string,
    protectionLists: (row.protection_lists as Record<string, string[]>) ?? {},
    draftedPlayerIds: (row.drafted_player_ids as string[]) ?? [],
    rosterAdditions: (row.roster_additions as RosterAddition[]) ?? [],
    waived: (row.waived as string[]) ?? [],
    draftPicks: (row.draft_picks as DraftPick[]) ?? [],
    seasonResult: (row.season_result as SeasonResult | null) ?? null,
    updatedAt: row.updated_at as string,
  }
}

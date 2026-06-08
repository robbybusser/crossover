import { useState, useMemo } from 'react'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getFranchise, getGameState, saveDraftPicks } from '#/server/expansion'
import { NBA_TEAMS, NBA_PLAYERS_BY_TEAM, NBA_PLAYERS_BY_ID, CAP_INFO } from '#/lib/nba-data'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Badge } from '#/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '#/components/ui/dialog'
import { CapBar } from '#/components/expansion/CapBar'
import { PlayerCard } from '#/components/expansion/PlayerCard'
import { formatContract, getCapUsed, sortPlayersByValue } from '#/lib/game-logic'
import type { NBAPlayer, DraftBoardFilters } from '#/lib/nba-types'
import { ArrowLeft, ChevronRight, Search, X, Check } from 'lucide-react'
import { cn } from '#/lib/utils'

export const Route = createFileRoute('/$franchiseId/draft')({ component: DraftPage })

const MAX_PICKS = 14

function DraftPage() {
  const { franchiseId } = Route.useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [draftedIds, setDraftedIds] = useState<string[]>([])
  const [confirming, setConfirming] = useState<NBAPlayer | null>(null)
  const [filters, setFilters] = useState<Partial<DraftBoardFilters>>({ search: '', position: '', team: '' })

  const { data: franchise } = useQuery({
    queryKey: ['franchise', franchiseId],
    queryFn: () => getFranchise({ data: franchiseId }),
  })
  const { data: gameState } = useQuery({
    queryKey: ['gameState', franchiseId],
    queryFn: () => getGameState({ data: franchiseId }),
  })

  const accentColor = franchise?.primaryColor ?? '#00C853'
  const lists = gameState?.protectionLists ?? {}
  const savedDraft = gameState?.draftedPlayerIds ?? []
  const activeDraftedIds = draftedIds.length ? draftedIds : savedDraft
  const usedTeams = new Set(activeDraftedIds.map(id => NBA_PLAYERS_BY_ID[id]?.team).filter(Boolean))

  const exposedPlayers = useMemo(() => {
    const all: NBAPlayer[] = []
    for (const team of NBA_TEAMS) {
      const protected8 = lists[team.abbreviation] ?? []
      const teamPlayers = NBA_PLAYERS_BY_TEAM[team.abbreviation] ?? []
      teamPlayers.filter(p => !protected8.includes(p.id)).forEach(p => all.push(p))
    }
    return sortPlayersByValue(all)
  }, [lists])

  const filtered = useMemo(() => {
    let p = exposedPlayers
    if (filters.search) p = p.filter(x => x.name.toLowerCase().includes(filters.search!.toLowerCase()))
    if (filters.position) p = p.filter(x => x.position === filters.position)
    if (filters.team) p = p.filter(x => x.team === filters.team)
    return p
  }, [exposedPlayers, filters])

  const draftedPlayers = activeDraftedIds.map(id => NBA_PLAYERS_BY_ID[id]).filter(Boolean)
  const capUsed = getCapUsed(draftedPlayers)

  const canDraftFromTeam = (player: NBAPlayer) => !usedTeams.has(player.team)
  const canDraftMore = activeDraftedIds.length < MAX_PICKS
  const alreadyDrafted = (id: string) => activeDraftedIds.includes(id)

  function pickPlayer(player: NBAPlayer) {
    if (!canDraftFromTeam(player) || !canDraftMore || alreadyDrafted(player.id)) return
    setDraftedIds([...activeDraftedIds, player.id])
    setConfirming(null)
  }

  const saveMutation = useMutation({
    mutationFn: () => saveDraftPicks({ data: { franchiseId, draftedPlayerIds: activeDraftedIds } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['franchise', franchiseId] })
      navigate({ to: `/${franchiseId}/build` })
    },
  })

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col overflow-hidden">
      <header className="border-b border-[#1F1F1F] px-6 h-14 flex items-center gap-3 flex-shrink-0">
        <Link to={`/${franchiseId}/protection`} className="text-[#555] hover:text-[#888] transition-colors no-underline">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        {franchise && (
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded text-xs font-bold flex items-center justify-center text-[#0A0A0A]" style={{ background: accentColor }}>
              {franchise.abbreviation}
            </div>
            <span className="text-sm font-medium text-[#F5F5F5]">{franchise.city} {franchise.teamName}</span>
          </div>
        )}
        <span className="text-[#1F1F1F]">/</span>
        <span className="text-sm text-[#888]">Expansion Draft</span>
        <div className="ml-auto flex items-center gap-3">
          <span className="text-xs tabular-nums text-[#555]">
            {activeDraftedIds.length}/{MAX_PICKS} picks
          </span>
          <Button
            onClick={() => saveMutation.mutate()}
            disabled={activeDraftedIds.length < 1 || saveMutation.isPending}
            className="h-8 px-4 text-xs font-semibold gap-1.5"
            style={{ background: accentColor, color: '#0A0A0A' }}
          >
            {activeDraftedIds.length < MAX_PICKS ? `Finish Draft (${activeDraftedIds.length})` : 'Finish Draft'}
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left: team locks */}
        <aside className="w-40 border-r border-[#1F1F1F] overflow-y-auto flex-shrink-0">
          <div className="p-2 border-b border-[#1F1F1F]">
            <p className="text-[9px] uppercase tracking-widest text-[#555] font-medium">Teams</p>
          </div>
          {NBA_TEAMS.map(t => {
            const locked = usedTeams.has(t.abbreviation)
            const draftedFromTeam = activeDraftedIds.find(id => NBA_PLAYERS_BY_ID[id]?.team === t.abbreviation)
            return (
              <button
                key={t.abbreviation}
                onClick={() => setFilters(f => ({ ...f, team: f.team === t.abbreviation ? '' : t.abbreviation }))}
                className={cn(
                  'w-full text-left px-2.5 py-1.5 flex items-center gap-1.5 transition-colors',
                  filters.team === t.abbreviation ? 'bg-[#1A1A1A]' : 'hover:bg-[#111]'
                )}
              >
                <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', locked ? 'bg-[#555]' : 'bg-[#1F1F1F]')} />
                <span className={cn('text-[11px] font-medium', locked ? 'text-[#555]' : 'text-[#888]')}>{t.abbreviation}</span>
                {locked && (
                  <Check className="w-3 h-3 text-[#555] ml-auto" />
                )}
              </button>
            )
          })}
        </aside>

        {/* Center: draft board */}
        <main className="flex-1 overflow-y-auto p-4">
          {/* Filters */}
          <div className="flex items-center gap-2 mb-4 sticky top-0 bg-[#0A0A0A] py-1 z-10">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#555]" />
              <Input
                className="pl-8 h-8 text-xs"
                placeholder="Search players…"
                value={filters.search ?? ''}
                onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
              />
            </div>
            {(['PG', 'SG', 'SF', 'PF', 'C'] as const).map(pos => (
              <button
                key={pos}
                onClick={() => setFilters(f => ({ ...f, position: f.position === pos ? '' : pos }))}
                className={cn(
                  'px-2.5 py-1 rounded text-xs font-medium transition-colors',
                  filters.position === pos ? 'bg-[#1A1A1A] text-[#F5F5F5]' : 'text-[#555] hover:text-[#888]'
                )}
              >
                {pos}
              </button>
            ))}
            {(filters.search || filters.position || filters.team) && (
              <button onClick={() => setFilters({ search: '', position: '', team: '' })} className="text-[#555] hover:text-[#888]">
                <X className="w-4 h-4" />
              </button>
            )}
            <span className="text-xs text-[#555] ml-auto">{filtered.length} available</span>
          </div>

          <div className="flex flex-col gap-1.5">
            {filtered.map(player => {
              const drafted = alreadyDrafted(player.id)
              const locked = !canDraftFromTeam(player)
              const teamInfo = NBA_TEAMS.find(t => t.abbreviation === player.team)

              return (
                <button
                  key={player.id}
                  disabled={drafted || locked || !canDraftMore}
                  onClick={() => !drafted && !locked && canDraftMore && setConfirming(player)}
                  className={cn(
                    'w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-all',
                    drafted ? 'border-[#1F1F1F] opacity-30 cursor-default'
                      : locked ? 'border-[#1F1F1F] opacity-40 cursor-not-allowed'
                      : 'border-[#1F1F1F] bg-[#141414] hover:border-[#2A2A2A] hover:bg-[#1A1A1A] cursor-pointer'
                  )}
                >
                  <img src={player.headshotUrl} alt={player.name} className="w-9 h-9 rounded-full object-cover flex-shrink-0" loading="lazy" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold text-[#F5F5F5] truncate">{player.name}</span>
                      <span className="text-[10px] font-medium text-[#555]">{player.position}</span>
                      {drafted && <Check className="w-3 h-3 text-[#00C853] ml-1" />}
                    </div>
                    <div className="text-[11px] text-[#555] tabular-nums mt-0.5 flex items-center gap-2">
                      <span className="text-[#888]">{player.team}</span>
                      <span>·</span>
                      <span>{player.stats.ppg} PPG</span>
                      <span>·</span>
                      <span>{player.stats.rpg} RPG</span>
                      <span>·</span>
                      <span>{player.stats.apg} APG</span>
                      <span>·</span>
                      <span>{player.stats.efgPct}% eFG</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-xs tabular-nums text-[#888]">${player.contract.aav}M</div>
                    <div className="text-[10px] text-[#555]">{player.contract.yearsRemaining}yr</div>
                  </div>
                </button>
              )
            })}
          </div>
        </main>

        {/* Right: roster */}
        <aside className="w-64 border-l border-[#1F1F1F] flex flex-col overflow-hidden flex-shrink-0">
          <div className="p-4 border-b border-[#1F1F1F]">
            <p className="text-[10px] uppercase tracking-widest text-[#555] font-medium mb-3">My Roster</p>
            <CapBar capUsed={capUsed} accentColor={accentColor} />
            <div className="mt-2 text-[10px] text-[#555] tabular-nums">
              {activeDraftedIds.length}/{MAX_PICKS} picks used
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-1.5">
            {draftedPlayers.length === 0 && (
              <p className="text-xs text-[#555] text-center mt-8">No picks yet</p>
            )}
            {draftedPlayers.map((p, i) => (
              <div key={p.id} className="flex items-center gap-2 px-2.5 py-2 rounded-lg border border-[#1F1F1F] bg-[#141414]">
                <span className="text-[10px] tabular-nums text-[#555] w-4">{i + 1}</span>
                <img src={p.headshotUrl} alt={p.name} className="w-7 h-7 rounded-full object-cover" loading="lazy" />
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-medium text-[#F5F5F5] truncate">{p.name}</div>
                  <div className="text-[10px] text-[#555]">{p.position} · {p.team}</div>
                </div>
                <button
                  onClick={() => setDraftedIds(activeDraftedIds.filter(id => id !== p.id))}
                  className="text-[#333] hover:text-[#555] transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
          {activeDraftedIds.length >= 1 && (
            <div className="p-3 border-t border-[#1F1F1F] flex flex-col gap-2">
              {!canDraftMore && (
                <p className="text-[10px] text-[#00C853] font-medium text-center">Draft complete!</p>
              )}
              <Button
                onClick={() => saveMutation.mutate()}
                disabled={saveMutation.isPending}
                className="w-full h-9 text-xs font-semibold gap-1.5"
                style={{ background: '#00C853', color: '#0A0A0A' }}
              >
                {saveMutation.isPending ? 'Saving…' : <>Finish Draft → Simulate Season <ChevronRight className="w-3.5 h-3.5" /></>}
              </Button>
              <p className="text-[9px] text-[#555] text-center leading-tight">
                Next: sign free agents &amp; trades, then simulate your season
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* Draft confirmation modal */}
      <Dialog open={Boolean(confirming)} onOpenChange={() => setConfirming(null)}>
        <DialogContent className="max-w-md">
          {confirming && (
            <>
              <DialogHeader>
                <DialogTitle>Draft this player?</DialogTitle>
              </DialogHeader>
              <div className="p-6 pt-4">
                <PlayerCard player={confirming} variant="full" accentColor={accentColor} />
                <p className="text-xs text-[#555] mt-4 text-center">
                  Selecting {confirming.name} locks out the {confirming.team} for further picks.
                </p>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setConfirming(null)} className="text-[#555]">Cancel</Button>
                <Button
                  onClick={() => pickPlayer(confirming)}
                  className="font-semibold"
                  style={{ background: '#00C853', color: '#0A0A0A' }}
                >
                  Select for {franchise?.city ?? 'Your Team'}
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

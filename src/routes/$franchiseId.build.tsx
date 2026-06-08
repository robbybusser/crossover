import { useState } from 'react'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getFranchise, getGameState, saveRosterAdditions,
  evaluateTrade, evaluateFreeAgent,
} from '#/server/expansion'
import { NBA_PLAYERS_BY_ID, FREE_AGENTS, CAP_INFO, NBA_TEAMS, NBA_PLAYERS_BY_TEAM } from '#/lib/nba-data'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Label } from '#/components/ui/label'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '#/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '#/components/ui/dialog'
import { Badge } from '#/components/ui/badge'
import { CapBar } from '#/components/expansion/CapBar'
import { PlayerCard } from '#/components/expansion/PlayerCard'
import { formatContract, getCapUsed, getRosterCap, sortPlayersByValue } from '#/lib/game-logic'
import type { NBAPlayer, RosterAddition } from '#/lib/nba-types'
import { ArrowLeft, ChevronRight, Plus, X, RefreshCcw, Loader2 } from 'lucide-react'
import { cn } from '#/lib/utils'

export const Route = createFileRoute('/$franchiseId/build')({ component: BuildPage })

function BuildPage() {
  const { franchiseId } = Route.useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()

  const { data: franchise } = useQuery({
    queryKey: ['franchise', franchiseId],
    queryFn: () => getFranchise({ data: franchiseId }),
  })
  const { data: gameState } = useQuery({
    queryKey: ['gameState', franchiseId],
    queryFn: () => getGameState({ data: franchiseId }),
  })

  const accentColor = franchise?.primaryColor ?? '#00C853'
  const draftedIds = gameState?.draftedPlayerIds ?? []
  const [additions, setAdditions] = useState<RosterAddition[]>(gameState?.rosterAdditions ?? [])
  const [waived, setWaived] = useState<string[]>(gameState?.waived ?? [])

  const draftedPlayers = draftedIds.map(id => NBA_PLAYERS_BY_ID[id]).filter(Boolean).filter(p => !waived.includes(p.id))
  const additionPlayers = additions.map(a => ({ ...NBA_PLAYERS_BY_ID[a.playerId], contract: { ...NBA_PLAYERS_BY_ID[a.playerId]?.contract, aav: a.aav, yearsRemaining: a.years } } as NBAPlayer)).filter(Boolean)
  const roster = [...draftedPlayers, ...additionPlayers]
  const capUsed = getRosterCap(draftedPlayers, additions)
  const capRemaining = CAP_INFO.salaryCap - capUsed

  const saveMutation = useMutation({
    mutationFn: () => saveRosterAdditions({ data: { franchiseId, additions, waived } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['gameState', franchiseId] })
      navigate({ to: `/${franchiseId}/season` })
    },
  })

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col">
      <header className="border-b border-[#1F1F1F] px-6 h-14 flex items-center gap-3 flex-shrink-0">
        <Link to={`/${franchiseId}/draft`} className="text-[#555] hover:text-[#888] transition-colors no-underline">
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
        <span className="text-sm text-[#888]">Roster Building</span>
        <div className="ml-auto">
          <Button
            onClick={() => saveMutation.mutate()}
            disabled={saveMutation.isPending}
            className="h-8 px-4 text-xs font-semibold gap-1.5"
            style={{ background: accentColor, color: '#0A0A0A' }}
          >
            {saveMutation.isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <>Simulate Season <ChevronRight className="w-3.5 h-3.5" /></>}
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left: current roster */}
        <aside className="w-72 border-r border-[#1F1F1F] flex flex-col overflow-hidden flex-shrink-0">
          <div className="p-4 border-b border-[#1F1F1F]">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium text-[#F5F5F5]">Roster ({roster.length}/15)</p>
              <span className={cn('text-xs tabular-nums', roster.length < CAP_INFO.rosterMinimum ? 'text-[#FF4444]' : 'text-[#555]')}>
                {roster.length < CAP_INFO.rosterMinimum ? `Need ${CAP_INFO.rosterMinimum - roster.length} more` : ''}
              </span>
            </div>
            <CapBar capUsed={capUsed} accentColor={accentColor} />
            <div className="mt-2 text-[10px] text-[#555] tabular-nums">
              ${capRemaining.toFixed(1)}M remaining
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-1.5">
            {roster.map(p => (
              <div key={p.id} className="flex items-center gap-2 px-2.5 py-2 rounded-lg border border-[#1F1F1F] bg-[#141414]">
                <img src={p.headshotUrl} alt={p.name} className="w-7 h-7 rounded-full object-cover" loading="lazy" />
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-medium text-[#F5F5F5] truncate">{p.name}</div>
                  <div className="text-[10px] text-[#555]">{p.position} · ${p.contract.aav}M</div>
                </div>
                {draftedIds.includes(p.id) && (
                  <button
                    onClick={() => setWaived([...waived, p.id])}
                    className="text-[#333] hover:text-[#FF4444] transition-colors"
                    title="Waive player"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
                {additions.some(a => a.playerId === p.id) && (
                  <button
                    onClick={() => setAdditions(additions.filter(a => a.playerId !== p.id))}
                    className="text-[#333] hover:text-[#FF4444] transition-colors"
                    title="Remove"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </aside>

        {/* Main: FA / Trades */}
        <main className="flex-1 overflow-y-auto p-6">
          <Tabs defaultValue="fa">
            <TabsList className="mb-6">
              <TabsTrigger value="fa">Free Agency</TabsTrigger>
              <TabsTrigger value="trade">Trade Machine</TabsTrigger>
              <TabsTrigger value="cap">Cap Sheet</TabsTrigger>
            </TabsList>

            <TabsContent value="fa">
              <FreeAgencyTab
                franchise={franchise ? { ...franchise, accentColor } : null}
                capRemaining={capRemaining}
                currentRoster={roster}
                additions={additions}
                onSign={(player, aav, years) => setAdditions([...additions, {
                  type: 'signing', playerId: player.id, playerName: player.name, aav, years
                }])}
              />
            </TabsContent>

            <TabsContent value="trade">
              <TradeTab
                franchise={franchise ? { ...franchise, accentColor } : null}
                draftedPlayers={draftedPlayers}
                additions={additions}
                capRemaining={capRemaining}
                onTrade={(give, receive) => {
                  const newWaived = [...waived, ...give]
                  const newAdditions = [...additions, ...receive.map(p => ({
                    type: 'trade_in' as const,
                    playerId: p.id, playerName: p.name,
                    aav: p.contract.aav, years: p.contract.yearsRemaining,
                    fromTeam: p.team,
                  }))]
                  setWaived(newWaived)
                  setAdditions(newAdditions)
                }}
              />
            </TabsContent>

            <TabsContent value="cap">
              <CapSheetTab players={roster} />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}

// ── FREE AGENCY TAB ──────────────────────────────────────────────────────────

interface FATabProps {
  franchise: ({ accentColor: string; city: string; teamName: string } & Record<string, unknown>) | null
  capRemaining: number
  currentRoster: NBAPlayer[]
  additions: RosterAddition[]
  onSign: (player: NBAPlayer, aav: number, years: number) => void
}

function FreeAgencyTab({ franchise, capRemaining, currentRoster, additions, onSign }: FATabProps) {
  const [search, setSearch] = useState('')
  const [offerTarget, setOfferTarget] = useState<NBAPlayer | null>(null)
  const [offerAav, setOfferAav] = useState('')
  const [offerYears, setOfferYears] = useState('2')
  const [result, setResult] = useState<{ accept: boolean; reasoning: string } | null>(null)
  const signedIds = new Set(additions.map(a => a.playerId))

  const faMutation = useMutation({
    mutationFn: () => evaluateFreeAgent({
      data: {
        player: offerTarget!,
        offerAav: Number(offerAav),
        offerYears: Number(offerYears),
        franchiseName: franchise ? `${franchise.city} ${franchise.teamName}` : 'Expansion Team',
        currentRoster,
      }
    }),
    onSuccess: (res) => {
      setResult(res)
      if (res.accept) onSign(offerTarget!, Number(offerAav), Number(offerYears))
    },
  })

  const filtered = FREE_AGENTS.filter(p =>
    !signedIds.has(p.id) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-xs">
          <Input placeholder="Search free agents…" value={search} onChange={e => setSearch(e.target.value)} className="h-8 text-xs" />
        </div>
        <span className="text-xs text-[#555]">{filtered.length} available · ${capRemaining.toFixed(1)}M cap space</span>
      </div>

      <div className="flex flex-col gap-1.5">
        {filtered.map(player => (
          <div key={player.id} className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-[#1F1F1F] bg-[#141414]">
            <img src={player.headshotUrl} alt={player.name} className="w-9 h-9 rounded-full object-cover" loading="lazy" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-medium text-[#F5F5F5]">{player.name}</span>
                <span className="text-[10px] text-[#555]">{player.position} · Age {player.age}</span>
              </div>
              <div className="text-[11px] text-[#555] tabular-nums">{player.stats.ppg} PPG / {player.stats.rpg} RPG / {player.stats.apg} APG · Market: ${player.contract.aav}M/yr</div>
            </div>
            <Button
              size="xs"
              variant="ghost"
              onClick={() => { setOfferTarget(player); setOfferAav(String(player.contract.aav)); setResult(null) }}
              className="text-[#555] hover:text-[#F5F5F5] text-xs"
            >
              <Plus className="w-3 h-3 mr-1" /> Offer
            </Button>
          </div>
        ))}
      </div>

      {/* Offer dialog */}
      <Dialog open={Boolean(offerTarget)} onOpenChange={() => { setOfferTarget(null); setResult(null) }}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Sign {offerTarget?.name}</DialogTitle>
          </DialogHeader>
          {offerTarget && (
            <div className="p-6 pt-2 flex flex-col gap-4">
              {!result ? (
                <>
                  <div className="flex flex-col gap-1 text-xs text-[#555]">
                    <span>Market value: ${offerTarget.contract.aav}M/yr</span>
                    <span>Cap remaining: ${capRemaining.toFixed(1)}M</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1.5">
                      <Label>AAV ($/yr)</Label>
                      <Input type="number" value={offerAav} onChange={e => setOfferAav(e.target.value)} min="1.1" max={Math.min(50, capRemaining).toString()} step="0.5" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label>Years</Label>
                      <Input type="number" value={offerYears} onChange={e => setOfferYears(e.target.value)} min="1" max="4" />
                    </div>
                  </div>
                  <Button
                    disabled={faMutation.isPending || !offerAav || Number(offerAav) > capRemaining}
                    onClick={() => faMutation.mutate()}
                    className="w-full"
                    style={{ background: franchise?.accentColor ?? '#00C853', color: '#0A0A0A' }}
                  >
                    {faMutation.isPending ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Negotiating…</> : 'Submit Offer'}
                  </Button>
                </>
              ) : (
                <div className="flex flex-col gap-3">
                  <div className={cn('flex items-center gap-2 text-sm font-semibold', result.accept ? 'text-[#00C853]' : 'text-[#FF4444]')}>
                    {result.accept ? '✓ Deal Accepted' : '✗ Offer Rejected'}
                  </div>
                  <p className="text-xs text-[#888]">{result.reasoning}</p>
                  {!result.accept && (
                    <Button variant="ghost" size="sm" onClick={() => setResult(null)} className="text-xs text-[#555]">
                      <RefreshCcw className="w-3 h-3 mr-1.5" /> Revise Offer
                    </Button>
                  )}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

// ── TRADE TAB ────────────────────────────────────────────────────────────────

interface TradeTabProps {
  franchise: ({ accentColor: string; city: string; teamName: string } & Record<string, unknown>) | null
  draftedPlayers: NBAPlayer[]
  additions: RosterAddition[]
  capRemaining: number
  onTrade: (give: string[], receive: NBAPlayer[]) => void
}

function TradeTab({ franchise, draftedPlayers, additions, capRemaining, onTrade }: TradeTabProps) {
  const [selectedTeam, setSelectedTeam] = useState('')
  const [iGive, setIGive] = useState<string[]>([])
  const [iReceive, setIReceive] = useState<string[]>([])
  const [result, setResult] = useState<{ accept: boolean; reasoning: string; counterOffer: unknown } | null>(null)

  const myPlayers = draftedPlayers
  const theirPlayers: NBAPlayer[] = selectedTeam ? (NBA_PLAYERS_BY_TEAM[selectedTeam] ?? []) : []

  const tradeMutation = useMutation({
    mutationFn: () => evaluateTrade({
      data: {
        otherTeam: selectedTeam,
        otherTeamName: NBA_TEAMS.find((t) => t.abbreviation === selectedTeam)?.name ?? selectedTeam,
        userFranchiseName: franchise ? `${franchise.city} ${franchise.teamName}` : 'Expansion Team',
        offer: { userGives: iGive, userReceives: iReceive, picksInvolved: [] },
        userGivesPlayers: myPlayers.filter(p => iGive.includes(p.id)),
        userReceivesPlayers: theirPlayers.filter(p => iReceive.includes(p.id)),
      }
    }),
    onSuccess: (res) => {
      setResult(res)
      if (res.accept) {
        const receivePlayers = theirPlayers.filter(p => iReceive.includes(p.id))
        onTrade(iGive, receivePlayers)
      }
    },
  })

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label>Trade With</Label>
        <div className="flex flex-wrap gap-1.5">
          {NBA_TEAMS.map((t) => (
            <button
              key={t.abbreviation}
              onClick={() => { setSelectedTeam(t.abbreviation); setIGive([]); setIReceive([]); setResult(null) }}
              className={cn(
                'px-2.5 py-1 rounded text-xs font-medium transition-colors border',
                selectedTeam === t.abbreviation
                  ? 'border-[var(--accent)] text-[#F5F5F5] bg-[#1A1A1A]'
                  : 'border-[#1F1F1F] text-[#555] hover:text-[#888] hover:border-[#2A2A2A]'
              )}
              style={{ ['--accent' as string]: franchise?.accentColor ?? '#00C853' }}
            >
              {t.abbreviation}
            </button>
          ))}
        </div>
      </div>

      {selectedTeam && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="mb-2 block">You Give</Label>
            <div className="flex flex-col gap-1.5 max-h-64 overflow-y-auto">
              {myPlayers.map(p => (
                <button
                  key={p.id}
                  onClick={() => setIGive(iGive.includes(p.id) ? iGive.filter(id => id !== p.id) : [...iGive, p.id])}
                  className={cn(
                    'flex items-center gap-2 px-2.5 py-1.5 rounded border text-left transition-colors text-xs',
                    iGive.includes(p.id) ? 'border-[#FF4444] bg-[#FF444415]' : 'border-[#1F1F1F] hover:border-[#2A2A2A]'
                  )}
                >
                  <span className="text-[#F5F5F5] font-medium">{p.name}</span>
                  <span className="text-[#555]">{p.position} · ${p.contract.aav}M</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <Label className="mb-2 block">You Receive</Label>
            <div className="flex flex-col gap-1.5 max-h-64 overflow-y-auto">
              {theirPlayers.map(p => (
                <button
                  key={p.id}
                  onClick={() => setIReceive(iReceive.includes(p.id) ? iReceive.filter(id => id !== p.id) : [...iReceive, p.id])}
                  className={cn(
                    'flex items-center gap-2 px-2.5 py-1.5 rounded border text-left transition-colors text-xs',
                    iReceive.includes(p.id) ? 'border-[#00C853] bg-[#00C85315]' : 'border-[#1F1F1F] hover:border-[#2A2A2A]'
                  )}
                >
                  <span className="text-[#F5F5F5] font-medium">{p.name}</span>
                  <span className="text-[#555]">{p.position} · ${p.contract.aav}M</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {(iGive.length > 0 || iReceive.length > 0) && !result && (
        <Button
          onClick={() => tradeMutation.mutate()}
          disabled={tradeMutation.isPending || iGive.length === 0 || iReceive.length === 0}
          className="w-full"
          style={{ background: franchise?.accentColor ?? '#00C853', color: '#0A0A0A' }}
        >
          {tradeMutation.isPending ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Evaluating…</> : 'Propose Trade'}
        </Button>
      )}

      {result && (
        <div className={cn('p-4 rounded-lg border', result.accept ? 'border-[#00C853] bg-[#00C85315]' : 'border-[#1F1F1F] bg-[#141414]')}>
          <p className={cn('text-sm font-semibold mb-1', result.accept ? 'text-[#00C853]' : 'text-[#FF4444]')}>
            {result.accept ? '✓ Trade Accepted' : '✗ Trade Rejected'}
          </p>
          <p className="text-xs text-[#888]">{result.reasoning}</p>
          {!result.accept && (
            <button onClick={() => setResult(null)} className="text-xs text-[#555] hover:text-[#888] mt-2">
              Revise offer →
            </button>
          )}
        </div>
      )}
    </div>
  )
}

// ── CAP SHEET TAB ────────────────────────────────────────────────────────────

function CapSheetTab({ players }: { players: NBAPlayer[] }) {
  const sorted = [...players].sort((a, b) => b.contract.aav - a.contract.aav)
  const total = players.reduce((s, p) => s + p.contract.aav, 0)

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#1F1F1F]">
              <th className="text-left py-2 pr-4 text-[#555] font-medium">Player</th>
              <th className="text-left py-2 pr-4 text-[#555] font-medium">Pos</th>
              <th className="text-right py-2 pr-4 text-[#555] font-medium tabular-nums">AAV</th>
              <th className="text-right py-2 pr-4 text-[#555] font-medium tabular-nums">Years</th>
              <th className="text-right py-2 text-[#555] font-medium tabular-nums">Total</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(p => (
              <tr key={p.id} className="border-b border-[#111]">
                <td className="py-2 pr-4 text-[#F5F5F5] font-medium">{p.name}</td>
                <td className="py-2 pr-4 text-[#555]">{p.position}</td>
                <td className="py-2 pr-4 text-right tabular-nums text-[#F5F5F5]">${p.contract.aav.toFixed(1)}M</td>
                <td className="py-2 pr-4 text-right tabular-nums text-[#555]">{p.contract.yearsRemaining}</td>
                <td className="py-2 text-right tabular-nums text-[#555]">${(p.contract.aav * Math.max(p.contract.yearsRemaining, 1)).toFixed(1)}M</td>
              </tr>
            ))}
            <tr className="border-t border-[#1F1F1F]">
              <td colSpan={2} className="py-2 text-[#888] font-medium">Total</td>
              <td className="py-2 text-right tabular-nums font-semibold text-[#F5F5F5]">${total.toFixed(1)}M</td>
              <td colSpan={2} />
            </tr>
            <tr>
              <td colSpan={2} className="py-1 text-[#555]">Salary Cap</td>
              <td className="py-1 text-right tabular-nums text-[#555]">${CAP_INFO.salaryCap}M</td>
              <td colSpan={2} />
            </tr>
            <tr>
              <td colSpan={2} className="py-1 text-[#555]">Luxury Tax</td>
              <td className="py-1 text-right tabular-nums text-[#555]">${CAP_INFO.luxuryTax}M</td>
              <td colSpan={2} />
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

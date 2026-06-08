import { useState } from 'react'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getFranchise, getGameState, generateProtectionLists, saveProtectionLists } from '#/server/expansion'
import { NBA_TEAMS, NBA_PLAYERS_BY_TEAM } from '#/lib/nba-data'
import { Button } from '#/components/ui/button'
import { Progress } from '#/components/ui/progress'
import { ArrowLeft, ChevronRight, Shield, Eye, Loader2 } from 'lucide-react'
import type { ProtectionListResult } from '#/lib/nba-types'
import { cn } from '#/lib/utils'

export const Route = createFileRoute('/$franchiseId/protection')({ component: ProtectionPage })

function ProtectionPage() {
  const { franchiseId } = Route.useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [viewTeam, setViewTeam] = useState<string | null>(null)
  const [lists, setLists] = useState<Record<string, string[]>>({})
  const [step, setStep] = useState<'idle' | 'generating' | 'done'>('idle')
  const [progress, setProgress] = useState(0)
  const [currentTeam, setCurrentTeam] = useState('')

  const { data: franchise } = useQuery({
    queryKey: ['franchise', franchiseId],
    queryFn: () => getFranchise({ data: franchiseId }),
  })
  const { data: gameState } = useQuery({
    queryKey: ['gameState', franchiseId],
    queryFn: () => getGameState({ data: franchiseId }),
  })

  const accentColor = franchise?.primaryColor ?? '#00C853'

  const generateMutation = useMutation({
    mutationFn: async () => {
      setStep('generating')
      setProgress(0)
      const teams = NBA_TEAMS.map(t => ({
        abbr: t.abbreviation,
        name: `${t.city} ${t.name}`,
        players: NBA_PLAYERS_BY_TEAM[t.abbreviation] ?? [],
      }))

      const BATCH = 5
      const allResults: ProtectionListResult[] = []

      for (let i = 0; i < teams.length; i += BATCH) {
        const batch = teams.slice(i, i + BATCH)
        setCurrentTeam(batch.map(t => t.abbr).join(', '))
        const results = await generateProtectionLists({ data: { teams: batch } })
        allResults.push(...results)
        setProgress(Math.round(((i + batch.length) / teams.length) * 100))
      }

      return allResults
    },
    onSuccess: async (results) => {
      const listsMap: Record<string, string[]> = {}
      results.forEach(r => { listsMap[r.teamAbbr] = r.protectedIds })
      setLists(listsMap)
      setStep('done')
      await saveProtectionLists({ data: { franchiseId, lists: listsMap } })
      qc.invalidateQueries({ queryKey: ['franchise', franchiseId] })
    },
  })

  const savedLists = gameState?.protectionLists ?? {}
  const displayLists = Object.keys(lists).length ? lists : savedLists
  const isDone = Object.keys(displayLists).length === 30

  const selectedTeam = viewTeam ?? NBA_TEAMS[0].abbreviation
  const teamInfo = NBA_TEAMS.find(t => t.abbreviation === selectedTeam)
  const teamPlayers = NBA_PLAYERS_BY_TEAM[selectedTeam] ?? []
  const protectedIds = displayLists[selectedTeam] ?? []
  const exposedPlayers = teamPlayers.filter(p => !protectedIds.includes(p.id))
  const protectedPlayers = teamPlayers.filter(p => protectedIds.includes(p.id))

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col">
      <header className="border-b border-[#1F1F1F] px-6 h-14 flex items-center gap-3 flex-shrink-0">
        <Link to="/" className="text-[#555] hover:text-[#888] transition-colors no-underline">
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
        <span className="text-sm text-[#888]">Protection Lists</span>
        {isDone && (
          <div className="ml-auto">
            <Link to={`/${franchiseId}/draft`}>
              <Button className="h-8 px-4 text-xs font-semibold gap-1.5" style={{ background: accentColor, color: '#0A0A0A' }}>
                Go to Draft <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        )}
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left: Team list */}
        <aside className="w-48 border-r border-[#1F1F1F] flex flex-col overflow-y-auto flex-shrink-0">
          <div className="p-3 border-b border-[#1F1F1F]">
            <p className="text-[10px] uppercase tracking-widest text-[#555] font-medium">All Teams</p>
          </div>
          {NBA_TEAMS.map(t => {
            const hasData = Boolean(displayLists[t.abbreviation]?.length)
            return (
              <button
                key={t.abbreviation}
                onClick={() => setViewTeam(t.abbreviation)}
                className={cn(
                  'w-full text-left px-3 py-2 flex items-center gap-2 transition-colors text-xs',
                  selectedTeam === t.abbreviation ? 'bg-[#1A1A1A] text-[#F5F5F5]' : 'text-[#888] hover:bg-[#141414]'
                )}
              >
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: hasData ? '#00C853' : '#1F1F1F' }} />
                <span className="font-medium">{t.abbreviation}</span>
                <span className="text-[#555] truncate">{t.name}</span>
              </button>
            )
          })}
        </aside>

        {/* Center: Team detail */}
        <main className="flex-1 overflow-y-auto p-6">
          {step === 'idle' && !isDone && (
            <div className="flex flex-col items-center justify-center h-full gap-6 text-center">
              <div>
                <Shield className="w-10 h-10 text-[#555] mx-auto mb-3" />
                <h2 className="text-xl font-bold text-[#F5F5F5] mb-2">Generate Protection Lists</h2>
                <p className="text-sm text-[#555] max-w-sm mx-auto">
                  Claude acts as each team's GM and selects 8 players to protect from the expansion draft. This takes about 60–90 seconds.
                </p>
              </div>
              <Button
                onClick={() => generateMutation.mutate()}
                className="h-11 px-8 text-sm font-semibold"
                style={{ background: accentColor, color: '#0A0A0A' }}
              >
                Generate All 30 Protection Lists
              </Button>
            </div>
          )}

          {step === 'generating' && (
            <div className="flex flex-col items-center justify-center h-full gap-6 text-center">
              <Loader2 className="w-8 h-8 animate-spin text-[#555]" />
              <div>
                <p className="text-sm font-medium text-[#F5F5F5] mb-1">
                  Generating protection lists… {progress}%
                </p>
                <p className="text-xs text-[#555] mb-4">Processing: {currentTeam}</p>
                <div className="w-72">
                  <Progress value={progress} />
                </div>
              </div>
            </div>
          )}

          {isDone && teamInfo && (
            <div className="flex flex-col gap-6 max-w-2xl">
              <div>
                <h2 className="text-lg font-bold text-[#F5F5F5]">{teamInfo.city} {teamInfo.name}</h2>
                <p className="text-xs text-[#555] mt-0.5">{teamInfo.conference} · {teamInfo.division}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-1.5 mb-3">
                    <Shield className="w-3.5 h-3.5 text-[#00C853]" />
                    <span className="text-xs uppercase tracking-wider font-medium text-[#00C853]">Protected (8)</span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {protectedPlayers.map(p => (
                      <div key={p.id} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#141414] border border-[#1F1F1F]">
                        <img src={p.headshotUrl} alt={p.name} className="w-7 h-7 rounded-full object-cover" />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-[#F5F5F5] truncate">{p.name}</div>
                          <div className="text-[10px] text-[#555] tabular-nums">{p.stats.ppg} PPG · ${p.contract.aav}M</div>
                        </div>
                        <span className="text-[10px] text-[#555]">{p.position}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 mb-3">
                    <Eye className="w-3.5 h-3.5 text-[#FF9800]" />
                    <span className="text-xs uppercase tracking-wider font-medium text-[#FF9800]">Exposed ({exposedPlayers.length})</span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {exposedPlayers.map(p => (
                      <div key={p.id} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#141414] border border-[#1F1F1F]">
                        <img src={p.headshotUrl} alt={p.name} className="w-7 h-7 rounded-full object-cover" />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-[#F5F5F5] truncate">{p.name}</div>
                          <div className="text-[10px] text-[#555] tabular-nums">{p.stats.ppg} PPG · ${p.contract.aav}M</div>
                        </div>
                        <span className="text-[10px] text-[#555]">{p.position}</span>
                      </div>
                    ))}
                    {exposedPlayers.length === 0 && (
                      <p className="text-xs text-[#555] px-3 py-2">No exposed players.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

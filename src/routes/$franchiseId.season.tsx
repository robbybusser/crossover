import { useState, useEffect } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getFranchise, getGameState, simulateSeason, saveSeasonResult } from '#/server/expansion'
import { NBA_PLAYERS_BY_ID } from '#/lib/nba-data'
import { Button } from '#/components/ui/button'
import { gradeColor } from '#/lib/game-logic'
import { ArrowLeft, Loader2, Trophy, Star, Zap, TrendingUp } from 'lucide-react'
import { cn } from '#/lib/utils'
import type { SeasonResult } from '#/lib/nba-types'

export const Route = createFileRoute('/$franchiseId/season')({ component: SeasonPage })

function SeasonPage() {
  const { franchiseId } = Route.useParams()
  const qc = useQueryClient()
  const [revealed, setRevealed] = useState(false)

  const { data: franchise } = useQuery({
    queryKey: ['franchise', franchiseId],
    queryFn: () => getFranchise({ data: franchiseId }),
  })
  const { data: gameState } = useQuery({
    queryKey: ['gameState', franchiseId],
    queryFn: () => getGameState({ data: franchiseId }),
  })

  const accentColor = franchise?.primaryColor ?? '#00C853'
  const savedResult = gameState?.seasonResult ?? null

  const simMutation = useMutation({
    mutationFn: async () => {
      const draftedIds = gameState?.draftedPlayerIds ?? []
      const roster = draftedIds
        .map(id => NBA_PLAYERS_BY_ID[id])
        .filter(Boolean)
        .filter(p => !(gameState?.waived ?? []).includes(p.id))
      return simulateSeason({
        data: {
          franchise: franchise!,
          roster,
          additions: gameState?.rosterAdditions ?? [],
          draftPicks: gameState?.draftPicks ?? [],
        }
      })
    },
    onSuccess: async (result) => {
      await saveSeasonResult({ data: { franchiseId, result } })
      qc.invalidateQueries({ queryKey: ['gameState', franchiseId] })
      qc.invalidateQueries({ queryKey: ['franchise', franchiseId] })
    },
  })

  const result: SeasonResult | null = simMutation.data ?? savedResult
  const isLoading = simMutation.isPending

  useEffect(() => {
    if (result && !revealed) {
      const t = setTimeout(() => setRevealed(true), 200)
      return () => clearTimeout(t)
    }
  }, [result, revealed])

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col">
      <header className="border-b border-[#1F1F1F] px-6 h-14 flex items-center gap-3">
        <Link to={`/${franchiseId}/build`} className="text-[#555] hover:text-[#888] transition-colors no-underline">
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
        <span className="text-sm text-[#888]">Season Simulation</span>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-10">
        {!result && !isLoading && (
          <div className="flex flex-col items-center gap-8 py-16 text-center">
            <div>
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-black text-[#0A0A0A] mx-auto mb-4"
                style={{ background: accentColor }}
              >
                {franchise?.abbreviation ?? '??'}
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-[#F5F5F5]">
                {franchise?.city} {franchise?.teamName}
              </h1>
              <p className="text-[#555] mt-2">Inaugural Season · 2025–26</p>
            </div>
            <Button
              onClick={() => simMutation.mutate()}
              disabled={!franchise || !gameState}
              className="h-12 px-10 text-sm font-bold gap-2"
              style={{ background: accentColor, color: '#0A0A0A' }}
            >
              <Zap className="w-4 h-4" />
              Simulate Season
            </Button>
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center gap-6 py-20">
            <Loader2 className="w-8 h-8 animate-spin" style={{ color: accentColor }} />
            <div className="text-center">
              <p className="text-sm font-medium text-[#F5F5F5]">Simulating 82 games…</p>
              <p className="text-xs text-[#555] mt-1">Claude is running the season</p>
            </div>
          </div>
        )}

        {result && revealed && (
          <div className="flex flex-col gap-8 animate-in fade-in duration-700">
            {/* Hero record */}
            <div
              className="rounded-2xl p-8 flex flex-col gap-2 border"
              style={{ background: `${accentColor}10`, borderColor: `${accentColor}30` }}
            >
              <p className="text-xs uppercase tracking-widest font-medium" style={{ color: accentColor }}>
                Inaugural Season — 2025–26
              </p>
              <div className="flex items-end gap-4">
                <span className="text-6xl font-black tabular-nums text-[#F5F5F5]">{result.record}</span>
                <div className="mb-1 text-[#555] text-sm">
                  <div>#{result.standingConference} in Conference</div>
                  {result.playoffResult && <div className="text-[#F5F5F5] mt-0.5">{result.playoffResult}</div>}
                </div>
              </div>
              <p className="text-sm text-[#888] mt-2 leading-relaxed">{result.narrative}</p>
            </div>

            {/* Grade card */}
            <div className="flex items-center gap-6 p-6 rounded-xl border border-[#1F1F1F] bg-[#141414]">
              <div
                className="text-5xl font-black w-20 h-20 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ color: gradeColor(result.grade), background: `${gradeColor(result.grade)}15` }}
              >
                {result.grade}
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#555] mb-1">GM Grade</p>
                <p className="text-sm text-[#F5F5F5] leading-relaxed">{result.gradeReasoning}</p>
              </div>
            </div>

            {/* Top performers */}
            {result.topPerformers?.length > 0 && (
              <div>
                <h3 className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#555] font-medium mb-3">
                  <Star className="w-3.5 h-3.5" /> Top Performers
                </h3>
                <div className="grid gap-2">
                  {result.topPerformers.slice(0, 4).map(perf => {
                    const player = NBA_PLAYERS_BY_ID[perf.playerId]
                    return (
                      <div key={perf.playerId} className="flex items-center gap-3 p-3 rounded-lg border border-[#1F1F1F] bg-[#141414]">
                        {player && <img src={player.headshotUrl} alt={player.name} className="w-9 h-9 rounded-full object-cover" />}
                        <div>
                          <div className="text-sm font-medium text-[#F5F5F5]">{perf.playerName}</div>
                          <div className="text-xs text-[#555] tabular-nums">{perf.statLine}</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Key moments */}
            {result.keyMoments?.length > 0 && (
              <div>
                <h3 className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#555] font-medium mb-3">
                  <TrendingUp className="w-3.5 h-3.5" /> Key Moments
                </h3>
                <div className="flex flex-col gap-0">
                  {result.keyMoments.map((moment, i) => (
                    <div key={i} className="flex gap-3 py-3 border-b border-[#111] last:border-0">
                      <div className="w-5 h-5 rounded-full bg-[#1A1A1A] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-[10px] tabular-nums text-[#555]">{i + 1}</span>
                      </div>
                      <p className="text-sm text-[#888] leading-relaxed">{moment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Awards */}
            {result.awards?.length > 0 && (
              <div>
                <h3 className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#555] font-medium mb-3">
                  <Trophy className="w-3.5 h-3.5" /> Award Recognition
                </h3>
                <div className="flex flex-col gap-2">
                  {result.awards.map((award, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-[#1F1F1F] bg-[#141414]">
                      <Trophy className="w-4 h-4 flex-shrink-0" style={{ color: award.isWinner ? '#FFD700' : '#555' }} />
                      <div>
                        <span className="text-sm font-medium text-[#F5F5F5]">{award.playerName}</span>
                        <span className="text-xs text-[#555] ml-2">{award.isWinner ? 'Won' : 'Finalist'} — {award.award}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <Link to="/">
                <Button variant="ghost" className="text-[#555]">Back to Home</Button>
              </Link>
              <Button
                onClick={() => { simMutation.reset(); setRevealed(false) }}
                variant="ghost"
                className="text-[#555]"
              >
                Re-simulate
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

import { createFileRoute, Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { listFranchises } from '#/server/expansion'
import { Button } from '#/components/ui/button'
import { getPhaseLabel } from '#/lib/game-logic'
import type { Franchise } from '#/lib/nba-types'

export const Route = createFileRoute('/')({ component: LandingPage })

function LandingPage() {
  const { data: franchises = [], isLoading } = useQuery({
    queryKey: ['franchises'],
    queryFn: () => listFranchises(),
  })

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col">
      <header className="border-b border-[#1F1F1F] px-6 h-14 flex items-center justify-between">
        <span className="text-base font-bold tracking-tight">
          <span className="text-[#00C853]">Expansion</span>
        </span>
        <Link to="/create">
          <Button className="h-8 px-4 text-xs font-semibold bg-[#00C853] text-[#0A0A0A] hover:bg-[#00E05A]">
            + New Franchise
          </Button>
        </Link>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-16">
        <div className="flex flex-col gap-3 mb-14">
          <h1 className="text-4xl font-bold tracking-tight text-[#F5F5F5]">
            Build the 31st Franchise.
          </h1>
          <p className="text-[#555] text-lg max-w-xl">
            Create a new NBA expansion team, run the draft, build your roster with real GMs' leftovers, and simulate your first season.
          </p>
          <div className="mt-4">
            <Link to="/create">
              <Button className="h-11 px-8 text-sm font-semibold bg-[#00C853] text-[#0A0A0A] hover:bg-[#00E05A]">
                Start a Franchise
              </Button>
            </Link>
          </div>
        </div>

        {franchises.length > 0 && (
          <div className="flex flex-col gap-4">
            <h2 className="text-xs uppercase tracking-widest text-[#555] font-medium">Your Franchises</h2>
            <div className="grid gap-3">
              {franchises.map(f => (
                <FranchiseCard key={f.id} franchise={f} />
              ))}
            </div>
          </div>
        )}

        {!isLoading && franchises.length === 0 && (
          <div className="border border-dashed border-[#1F1F1F] rounded-xl p-12 text-center">
            <p className="text-[#555] text-sm">No franchises yet. Create your first one.</p>
          </div>
        )}
      </main>
    </div>
  )
}

function FranchiseCard({ franchise }: { franchise: Franchise }) {
  const phaseRoute = {
    protection: `/${franchise.id}/protection`,
    draft: `/${franchise.id}/draft`,
    build: `/${franchise.id}/build`,
    season: `/${franchise.id}/season`,
    complete: `/${franchise.id}/season`,
  }[franchise.phase] ?? `/${franchise.id}/protection`

  return (
    <Link to={phaseRoute} className="no-underline">
      <div className="flex items-center gap-4 p-4 rounded-xl border border-[#1F1F1F] bg-[#141414] hover:border-[#2A2A2A] hover:bg-[#1A1A1A] transition-all cursor-pointer">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold text-[#0A0A0A] flex-shrink-0"
          style={{ background: franchise.primaryColor }}
        >
          {franchise.abbreviation}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-[#F5F5F5]">{franchise.city} {franchise.teamName}</div>
          <div className="text-xs text-[#555] mt-0.5">{franchise.arenaName}</div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span
            className="text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded-full"
            style={{ color: franchise.primaryColor, background: `${franchise.primaryColor}20` }}
          >
            {getPhaseLabel(franchise.phase)}
          </span>
          <span className="text-[10px] text-[#555]">
            {new Date(franchise.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </Link>
  )
}

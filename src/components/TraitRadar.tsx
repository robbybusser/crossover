import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { radarData, TRAIT_LABELS } from '#/lib/comp'
import type { Athlete } from '#/lib/types'

interface Props {
  athleteA: Athlete
  athleteB: Athlete
}

export function TraitRadar({ athleteA, athleteB }: Props) {
  const data = radarData(
    Object.keys(TRAIT_LABELS),
    athleteA.traits as unknown as Record<string, number>,
    athleteB.traits as unknown as Record<string, number>,
  ).map((d) => ({ ...d, trait: TRAIT_LABELS[d.trait] ?? d.trait }))

  return (
    <div className="rounded-xl border border-[#1F1F1F] bg-[#141414] p-4">
      <p className="text-xs tracking-widest uppercase text-[#555] font-medium mb-3">Trait Radar</p>
      <ResponsiveContainer width="100%" height={260}>
        <RadarChart data={data} margin={{ top: 8, right: 24, bottom: 8, left: 24 }}>
          <PolarGrid stroke="#1F1F1F" />
          <PolarAngleAxis
            dataKey="trait"
            tick={{ fill: '#555', fontSize: 11, fontFamily: 'Inter' }}
          />
          <Radar
            name={athleteA.name}
            dataKey="A"
            stroke="#00C853"
            fill="#00C853"
            fillOpacity={0.12}
            strokeWidth={2}
          />
          <Radar
            name={athleteB.name}
            dataKey="B"
            stroke="#F97316"
            fill="#F97316"
            fillOpacity={0.12}
            strokeWidth={2}
          />
          <Legend
            wrapperStyle={{ fontSize: '12px', color: '#888', paddingTop: '8px' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}

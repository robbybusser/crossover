import { motion } from 'framer-motion'
import { Badge } from '#/components/ui/badge'
import type { CompVerdict } from '#/lib/types'
import { verdictColor } from '#/lib/comp'

interface Props {
  verdict: CompVerdict
  athleteAName: string
  athleteBName: string
}

export function VerdictPanel({ verdict, athleteAName, athleteBName }: Props) {
  const color = verdictColor(verdict.verdict)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-xl border border-[#1F1F1F] bg-[#141414] p-6 flex flex-col gap-5"
    >
      {/* Header row */}
      <div className="flex items-center gap-4">
        {/* Score circle */}
        <div
          className="relative flex items-center justify-center rounded-full w-20 h-20 shrink-0"
          style={{ border: `3px solid ${color}30`, background: `${color}0D` }}
        >
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 80 80">
            <circle
              cx="40" cy="40" r="34"
              fill="none"
              stroke={color}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${(verdict.score / 100) * 213.6} 213.6`}
              opacity="0.8"
            />
          </svg>
          <span className="text-xl font-bold text-[#F5F5F5]">{verdict.score}</span>
        </div>

        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-[#555] tracking-widest uppercase font-medium">
            {athleteAName} × {athleteBName}
          </p>
          <Badge
            className="w-fit text-sm font-bold tracking-tight border-0 px-3 py-1"
            style={{
              backgroundColor: `${color}18`,
              color,
            }}
          >
            {verdict.verdict}
          </Badge>
        </div>
      </div>

      {/* Reasoning */}
      <p className="text-sm text-[#999] leading-relaxed border-t border-[#1F1F1F] pt-4">
        {verdict.reasoning}
      </p>

      {/* Shared traits */}
      {verdict.shared_traits.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="text-xs tracking-widest uppercase text-[#555] font-medium">Shared traits</span>
          <div className="flex flex-wrap gap-2">
            {verdict.shared_traits.map((trait) => (
              <span
                key={trait}
                className="text-xs px-2.5 py-1 rounded-full border border-[#00C853]/20 bg-[#00C853]/8 text-[#00C853]"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}

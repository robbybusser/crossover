import { motion, AnimatePresence } from 'framer-motion'
import { Badge } from '#/components/ui/badge'
import type { Athlete } from '#/lib/types'

interface Props {
  athlete: Athlete | null
  side: 'A' | 'B'
}

const SPORT_COLORS: Record<string, string> = {
  NBA: '#F97316',
  Soccer: '#3B82F6',
}

export function AthleteCard({ athlete, side }: Props) {
  return (
    <div className="relative flex flex-col rounded-xl border border-[#1F1F1F] bg-[#141414] overflow-hidden min-h-[420px] transition-all duration-300 hover:border-[#2A2A2A] hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-black/40">
      <AnimatePresence mode="wait">
        {athlete ? (
          <motion.div
            key={athlete.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col h-full"
          >
            {/* Image */}
            <div className="relative h-64 overflow-hidden bg-[#0F0F0F]">
              <motion.img
                initial={{ scale: 1.05, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                src={athlete.image_url}
                alt={athlete.name}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(athlete.name)}&background=1A1A1A&color=555&size=256`
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="text-xs font-bold tracking-widest uppercase text-[#555] bg-[#0A0A0A]/80 px-2 py-1 rounded-md">
                  {side}
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-2 p-4 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-lg font-bold tracking-tight text-[#F5F5F5] leading-tight">
                  {athlete.name}
                </h2>
                <Badge
                  className="shrink-0 text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 border-0"
                  style={{
                    backgroundColor: `${SPORT_COLORS[athlete.sport] ?? '#555'}20`,
                    color: SPORT_COLORS[athlete.sport] ?? '#888',
                  }}
                >
                  {athlete.sport}
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#888]">
                <span>{athlete.position}</span>
                <span className="text-[#333]">·</span>
                <span>Age {athlete.age}</span>
              </div>
              <p className="text-xs text-[#666] leading-relaxed mt-1 line-clamp-3">
                {athlete.career_summary}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center h-full gap-3 p-8 text-center"
          >
            <div className="w-16 h-16 rounded-full border border-[#1F1F1F] bg-[#1A1A1A] flex items-center justify-center">
              <span className="text-2xl font-bold text-[#2A2A2A]">{side}</span>
            </div>
            <p className="text-sm text-[#444]">Select an athlete</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

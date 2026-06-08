import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Button } from '#/components/ui/button'
import { submitTake, getTakesForComp, cosignTake, capTake } from '#/server/athletes'
import type { Take } from '#/lib/types'

const MAX_CHARS = 280

interface Props {
  compId: string
  athleteAName: string
  athleteBName: string
}

export function TakesPanel({ compId, athleteAName, athleteBName }: Props) {
  const [text, setText] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const queryClient = useQueryClient()

  const { data: takes = [] } = useQuery({
    queryKey: ['takes', compId],
    queryFn: () => getTakesForComp({ data: compId }),
    enabled: Boolean(compId),
  })

  const submitMutation = useMutation({
    mutationFn: () => submitTake({ data: { comp_id: compId, text } }),
    onSuccess: () => {
      setText('')
      setSubmitted(true)
      queryClient.invalidateQueries({ queryKey: ['takes', compId] })
    },
  })

  const cosignMutation = useMutation({
    mutationFn: (takeId: string) => cosignTake({ data: takeId }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['takes', compId] }),
  })

  const capMutation = useMutation({
    mutationFn: (takeId: string) => capTake({ data: takeId }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['takes', compId] }),
  })

  const remaining = MAX_CHARS - text.length
  const canSubmit = text.trim().length > 10 && remaining >= 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-xl border border-[#1F1F1F] bg-[#141414] overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-[#1F1F1F]">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-[#F5F5F5] tracking-tight">The Takes</h3>
            <p className="text-xs text-[#555] mt-0.5">
              Why do {athleteAName} and {athleteBName} comp? Make the case.
            </p>
          </div>
          {takes.length > 0 && (
            <span className="text-xs text-[#555] bg-[#1A1A1A] border border-[#1F1F1F] px-2.5 py-1 rounded-full">
              {takes.length} take{takes.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="p-5 border-b border-[#1F1F1F]">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 py-2"
          >
            <span className="text-[#00C853] text-sm">✓</span>
            <span className="text-sm text-[#888]">Take dropped.</span>
            <button
              onClick={() => setSubmitted(false)}
              className="text-xs text-[#555] hover:text-[#888] ml-auto transition-colors"
            >
              Drop another
            </button>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-3">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
              placeholder={`"${athleteAName} is literally ${athleteBName} in a different sport because…"`}
              rows={3}
              className="w-full bg-[#1A1A1A] border border-[#1F1F1F] rounded-lg px-3.5 py-3 text-sm text-[#F5F5F5] placeholder:text-[#444] outline-none focus:border-[#333] resize-none leading-relaxed transition-colors"
            />
            <div className="flex items-center justify-between">
              <span className={`text-xs transition-colors ${remaining < 30 ? (remaining < 10 ? 'text-red-400' : 'text-[#FFB300]') : 'text-[#444]'}`}>
                {remaining}
              </span>
              <Button
                onClick={() => submitMutation.mutate()}
                disabled={!canSubmit || submitMutation.isPending}
                size="sm"
                className="h-8 px-4 text-xs font-semibold bg-[#00C853] text-[#0A0A0A] hover:bg-[#00E05A] disabled:opacity-30 transition-all"
              >
                {submitMutation.isPending ? 'Dropping…' : 'Drop Take'}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Takes list */}
      <div className="flex flex-col divide-y divide-[#1A1A1A]">
        <AnimatePresence>
          {takes.length === 0 ? (
            <div className="px-5 py-8 text-center text-xs text-[#444]">
              No takes yet. Be the first to explain the comp.
            </div>
          ) : (
            takes.map((take, i) => (
              <TakeCard
                key={take.id}
                take={take}
                index={i}
                onCosign={() => cosignMutation.mutate(take.id)}
                onCap={() => capMutation.mutate(take.id)}
                isPending={cosignMutation.isPending || capMutation.isPending}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

function TakeCard({
  take,
  index,
  onCosign,
  onCap,
  isPending,
}: {
  take: Take
  index: number
  onCosign: () => void
  onCap: () => void
  isPending: boolean
}) {
  const total = take.cosigns + take.caps
  const cosignPct = total > 0 ? Math.round((take.cosigns / total) * 100) : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="px-5 py-4 flex flex-col gap-3"
    >
      {/* Top: rank badge + text */}
      <div className="flex gap-3">
        {index < 3 && (
          <span className="mt-0.5 text-xs font-bold text-[#333] w-4 shrink-0">
            #{index + 1}
          </span>
        )}
        <p className="text-sm text-[#CCC] leading-relaxed flex-1">{take.text}</p>
      </div>

      {/* Bottom row: vote bar + buttons */}
      <div className="flex items-center gap-3">
        {/* Sentiment bar */}
        {total > 0 && (
          <div className="flex-1 flex items-center gap-2">
            <div className="flex-1 h-1 bg-[#1F1F1F] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#00C853] rounded-full transition-all duration-500"
                style={{ width: `${cosignPct}%` }}
              />
            </div>
            <span className="text-[10px] text-[#444] shrink-0">{cosignPct}% cosign</span>
          </div>
        )}

        {/* Cosign / Cap */}
        <div className="flex items-center gap-1 ml-auto">
          <VoteButton
            label="Cosign"
            count={take.cosigns}
            onClick={onCosign}
            disabled={isPending}
            activeColor="#00C853"
          />
          <VoteButton
            label="Cap"
            count={take.caps}
            onClick={onCap}
            disabled={isPending}
            activeColor="#FF4444"
          />
        </div>
      </div>
    </motion.div>
  )
}

function VoteButton({
  label,
  count,
  onClick,
  disabled,
  activeColor,
}: {
  label: string
  count: number
  onClick: () => void
  disabled: boolean
  activeColor: string
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-[#555] hover:text-[#F5F5F5] hover:bg-[#1F1F1F] disabled:opacity-40 transition-all"
      style={{ '--active': activeColor } as React.CSSProperties}
    >
      <span>{label === 'Cosign' ? '✓' : '✗'}</span>
      <span>{count > 0 ? count : label}</span>
    </button>
  )
}

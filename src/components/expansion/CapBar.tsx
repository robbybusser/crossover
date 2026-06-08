import { CAP_INFO } from '#/lib/nba-data'
import { formatCurrency } from '#/lib/game-logic'

interface CapBarProps {
  capUsed: number
  accentColor?: string
}

export function CapBar({ capUsed, accentColor = '#00C853' }: CapBarProps) {
  const pct = Math.min(100, (capUsed / CAP_INFO.salaryCap) * 100)
  const isOverCap = capUsed > CAP_INFO.salaryCap
  const isOverTax = capUsed > CAP_INFO.luxuryTax

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center">
        <span className="text-xs text-[#555] uppercase tracking-wider">Cap Used</span>
        <span className={`text-xs tabular-nums font-medium ${isOverTax ? 'text-[#FF4444]' : isOverCap ? 'text-[#FFC107]' : 'text-[#F5F5F5]'}`}>
          {formatCurrency(capUsed)} / {formatCurrency(CAP_INFO.salaryCap)}
        </span>
      </div>
      <div className="relative h-2 w-full rounded-full bg-[#1F1F1F] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: isOverTax ? '#FF4444' : isOverCap ? '#FFC107' : accentColor }}
        />
        <div
          className="absolute top-0 bottom-0 w-px bg-[#555]"
          style={{ left: `${(CAP_INFO.salaryCap / CAP_INFO.luxuryTax) * 100}%` }}
          title={`Tax line: ${formatCurrency(CAP_INFO.luxuryTax)}`}
        />
      </div>
      {isOverTax && (
        <p className="text-[10px] text-[#FF4444]">Over luxury tax threshold ({formatCurrency(CAP_INFO.luxuryTax)})</p>
      )}
    </div>
  )
}

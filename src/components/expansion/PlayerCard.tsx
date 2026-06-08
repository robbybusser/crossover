import type { NBAPlayer } from '#/lib/nba-types'
import { formatContract } from '#/lib/game-logic'
import { Badge } from '#/components/ui/badge'
import { cn } from '#/lib/utils'

interface PlayerCardProps {
  player: NBAPlayer
  accentColor?: string
  variant?: 'compact' | 'full' | 'roster'
  selected?: boolean
  locked?: boolean
  onSelect?: () => void
  badge?: string
}

const POS_COLOR: Record<string, string> = {
  PG: '#60A5FA', SG: '#818CF8', SF: '#34D399', PF: '#FBBF24', C: '#FB923C',
}

export function PlayerCard({ player, accentColor = '#00C853', variant = 'compact', selected, locked, onSelect, badge }: PlayerCardProps) {
  if (variant === 'compact') {
    return (
      <button
        onClick={onSelect}
        disabled={locked}
        className={cn(
          'w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-all',
          'hover:bg-[#1A1A1A]',
          selected
            ? 'border-[var(--accent)] bg-[var(--accent-dim)]'
            : 'border-[#1F1F1F] bg-[#141414]',
          locked && 'opacity-40 cursor-not-allowed',
          !locked && 'cursor-pointer'
        )}
        style={{ ['--accent' as string]: accentColor, ['--accent-dim' as string]: `${accentColor}20` }}
      >
        <img
          src={player.headshotUrl}
          alt={player.name}
          className="w-9 h-9 rounded-full flex-shrink-0 object-cover"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-[#F5F5F5] truncate">{player.name}</span>
            <span className="text-xs font-medium px-1 py-0.5 rounded" style={{ color: POS_COLOR[player.position], background: `${POS_COLOR[player.position]}18` }}>
              {player.position}
            </span>
            {badge && <span className="text-xs px-1.5 py-0.5 rounded-sm bg-[#1F1F1F] text-[#888]">{badge}</span>}
          </div>
          <div className="text-[11px] text-[#555] tabular-nums mt-0.5">
            {player.stats.ppg} PPG · {player.stats.rpg} RPG · {player.stats.apg} APG · {formatContract(player.contract)}
          </div>
        </div>
        <div className="text-xs text-[#555] flex-shrink-0">Age {player.age}</div>
      </button>
    )
  }

  if (variant === 'roster') {
    return (
      <div className={cn(
        'flex items-center gap-3 px-3 py-2 rounded-lg border border-[#1F1F1F] bg-[#141414]',
      )}>
        <img src={player.headshotUrl} alt={player.name} className="w-8 h-8 rounded-full object-cover" loading="lazy" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-medium text-[#F5F5F5] truncate">{player.name}</span>
            <span className="text-xs font-medium" style={{ color: POS_COLOR[player.position] }}>{player.position}</span>
          </div>
          <div className="text-[11px] text-[#555] tabular-nums">{formatContract(player.contract)}</div>
        </div>
        <div className="text-xs tabular-nums text-[#888]">{player.stats.ppg} PPG</div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex flex-col gap-4 p-5 rounded-xl border bg-[#141414]',
        selected ? 'border-[var(--accent)]' : 'border-[#1F1F1F]'
      )}
      style={{ ['--accent' as string]: accentColor }}
    >
      <div className="flex items-start gap-4">
        <img src={player.headshotUrl} alt={player.name} className="w-16 h-16 rounded-xl object-cover" />
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-bold text-[#F5F5F5]">{player.name}</h3>
            <span className="text-sm font-medium px-2 py-0.5 rounded-full" style={{ color: POS_COLOR[player.position], background: `${POS_COLOR[player.position]}18` }}>
              {player.position}
            </span>
          </div>
          <div className="text-sm text-[#888] mt-0.5">{player.height} · {player.weight} lbs · Age {player.age}</div>
          <div className="text-sm text-[#555] mt-1">{formatContract(player.contract)}{player.contract.isMaxContract && ' (MAX)'}{player.contract.hasNoTradeClause && ' (NTC)'}</div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {[
          { label: 'PPG', val: player.stats.ppg },
          { label: 'RPG', val: player.stats.rpg },
          { label: 'APG', val: player.stats.apg },
          { label: 'eFG%', val: `${player.stats.efgPct}%` },
        ].map(stat => (
          <div key={stat.label} className="flex flex-col items-center gap-0.5 rounded-lg bg-[#1A1A1A] py-2">
            <span className="text-base font-bold tabular-nums text-[#F5F5F5]">{stat.val}</span>
            <span className="text-[10px] uppercase tracking-wider text-[#555]">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

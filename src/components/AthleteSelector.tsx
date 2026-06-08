import { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import type { Athlete } from '#/lib/types'

interface Props {
  athletes: Athlete[]
  value: string
  onChange: (id: string) => void
  label: string
  disabled?: boolean
}

export function AthleteSelector({ athletes, value, onChange, label, disabled }: Props) {
  const [search, setSearch] = useState('')

  const filtered = search
    ? athletes.filter((a) => a.name.toLowerCase().includes(search.toLowerCase()))
    : athletes

  const selected = athletes.find((a) => a.id === value)

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium tracking-widest uppercase text-[#555]">{label}</label>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger className="bg-[#141414] border-[#1F1F1F] text-[#F5F5F5] hover:border-[#333] focus:ring-[#00C853]/30 transition-colors h-11 disabled:opacity-40 disabled:cursor-not-allowed">
          <SelectValue placeholder={disabled ? 'Select a sport first…' : 'Select athlete…'}>
            {selected ? (
              <span className="flex items-center gap-2">
                {selected.name}
              </span>
            ) : null}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="bg-[#141414] border-[#1F1F1F] max-h-72">
          <div className="px-2 py-1.5 sticky top-0 bg-[#141414] border-b border-[#1F1F1F]">
            <input
              className="w-full bg-[#1A1A1A] border border-[#1F1F1F] rounded-md px-3 py-1.5 text-sm text-[#F5F5F5] placeholder:text-[#555] outline-none focus:border-[#333]"
              placeholder="Search athletes…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.stopPropagation()}
            />
          </div>
          {filtered.length === 0 ? (
            <div className="px-4 py-3 text-sm text-[#555]">No athletes found</div>
          ) : (
            filtered.map((athlete) => (
              <SelectItem
                key={athlete.id}
                value={athlete.id}
                className="text-[#F5F5F5] focus:bg-[#1F1F1F] focus:text-[#00C853] cursor-pointer py-2.5"
              >
                <div className="flex flex-col">
                  <span>{athlete.name}</span>
                  <span className="text-[11px] text-[#555]">{athlete.position}</span>
                </div>
              </SelectItem>
            ))
          )}
        </SelectContent>
      </Select>
    </div>
  )
}

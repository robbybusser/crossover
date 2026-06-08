import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { SPORTS } from '#/lib/comp'

interface Props {
  value: string
  onChange: (sport: string) => void
  label: string
}

export function SportSelector({ value, onChange, label }: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium tracking-widest uppercase text-[#555]">{label}</label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="bg-[#141414] border-[#1F1F1F] text-[#F5F5F5] hover:border-[#333] focus:ring-[#00C853]/30 transition-colors h-11">
          <SelectValue placeholder="Select sport…" />
        </SelectTrigger>
        <SelectContent className="bg-[#141414] border-[#1F1F1F]">
          {SPORTS.map((sport) => (
            <SelectItem
              key={sport}
              value={sport}
              className="text-[#F5F5F5] focus:bg-[#1F1F1F] focus:text-[#00C853] cursor-pointer"
            >
              {sport}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

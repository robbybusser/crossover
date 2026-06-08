import { useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query'
import { createFranchise } from '#/server/expansion'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Label } from '#/components/ui/label'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, ChevronRight } from 'lucide-react'

export const Route = createFileRoute('/create')({ component: CreateFranchise })

const ACCENT_PRESETS = [
  '#00C853', '#2196F3', '#FF3D00', '#FFD600', '#E040FB',
  '#00BCD4', '#FF6D00', '#F50057', '#69F0AE', '#40C4FF',
]

function CreateFranchise() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    city: '',
    teamName: '',
    abbreviation: '',
    arenaName: '',
    primaryColor: '#00C853',
    secondaryColor: '#FFFFFF',
  })

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const mutation = useMutation({
    mutationFn: () => createFranchise({ data: form }),
    onSuccess: (franchise) => navigate({ to: `/${franchise.id}/protection` }),
  })

  const isValid = form.city && form.teamName && form.abbreviation.length >= 2 && form.arenaName

  const fullName = [form.city, form.teamName].filter(Boolean).join(' ')

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <header className="border-b border-[#1F1F1F] px-6 h-14 flex items-center gap-3">
        <Link to="/" className="text-[#555] hover:text-[#888] transition-colors no-underline">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <span className="text-sm font-medium text-[#888]">New Franchise</span>
      </header>

      <div className="max-w-xl mx-auto px-6 py-12">
        <div className="flex flex-col gap-2 mb-10">
          <h1 className="text-2xl font-bold tracking-tight">Create Your Franchise</h1>
          <p className="text-sm text-[#555]">Choose your city, name your team, pick your colors.</p>
        </div>

        {/* Preview */}
        <div
          className="rounded-xl p-6 mb-8 flex items-center gap-4 border"
          style={{ background: `${form.primaryColor}15`, borderColor: `${form.primaryColor}30` }}
        >
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center text-lg font-black"
            style={{ background: form.primaryColor, color: form.secondaryColor }}
          >
            {form.abbreviation || '??'}
          </div>
          <div>
            <div className="text-xl font-bold text-[#F5F5F5]">{fullName || 'Your Team'}</div>
            <div className="text-sm text-[#555]">{form.arenaName || 'Arena TBD'}</div>
          </div>
        </div>

        <form
          onSubmit={e => { e.preventDefault(); mutation.mutate() }}
          className="flex flex-col gap-5"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" placeholder="Las Vegas" value={form.city} onChange={set('city')} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="teamName">Team Name</Label>
              <Input id="teamName" placeholder="Aces" value={form.teamName} onChange={set('teamName')} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="abbreviation">Abbreviation (2–3 letters)</Label>
              <Input
                id="abbreviation"
                placeholder="LVA"
                value={form.abbreviation}
                onChange={e => setForm(f => ({ ...f, abbreviation: e.target.value.toUpperCase().slice(0, 3) }))}
                maxLength={3}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="arenaName">Arena Name</Label>
              <Input id="arenaName" placeholder="Allegiant Arena" value={form.arenaName} onChange={set('arenaName')} />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Label>Primary Color</Label>
            <div className="flex items-center gap-3 flex-wrap">
              {ACCENT_PRESETS.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, primaryColor: c }))}
                  className="w-8 h-8 rounded-full border-2 transition-transform hover:scale-110"
                  style={{
                    background: c,
                    borderColor: form.primaryColor === c ? '#F5F5F5' : 'transparent',
                    transform: form.primaryColor === c ? 'scale(1.2)' : undefined,
                  }}
                />
              ))}
              <input
                type="color"
                value={form.primaryColor}
                onChange={e => setForm(f => ({ ...f, primaryColor: e.target.value }))}
                className="w-8 h-8 rounded-full cursor-pointer border-2 border-[#1F1F1F] bg-transparent p-0"
                title="Custom color"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label>Secondary Color</Label>
            <div className="flex items-center gap-3 flex-wrap">
              {['#FFFFFF', '#000000', '#C8B400', '#F5F5F5', '#888888'].map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, secondaryColor: c }))}
                  className="w-8 h-8 rounded-full border-2 transition-transform hover:scale-110"
                  style={{
                    background: c,
                    borderColor: form.secondaryColor === c ? '#F5F5F5' : '#1F1F1F',
                    transform: form.secondaryColor === c ? 'scale(1.2)' : undefined,
                  }}
                />
              ))}
              <input
                type="color"
                value={form.secondaryColor}
                onChange={e => setForm(f => ({ ...f, secondaryColor: e.target.value }))}
                className="w-8 h-8 rounded-full cursor-pointer border-2 border-[#1F1F1F] bg-transparent p-0"
              />
            </div>
          </div>

          <div className="pt-4">
            <Button
              type="submit"
              disabled={!isValid || mutation.isPending}
              className="w-full h-11 text-sm font-semibold gap-2"
              style={{ background: form.primaryColor, color: form.secondaryColor }}
            >
              {mutation.isPending ? (
                <><span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" /> Creating…</>
              ) : (
                <>Create Franchise <ChevronRight className="w-4 h-4" /></>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

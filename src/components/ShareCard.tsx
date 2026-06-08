import { useRef } from 'react'
import { toPng } from 'html-to-image'
import { Button } from '#/components/ui/button'
import type { Athlete, CompVerdict } from '#/lib/types'
import { verdictColor } from '#/lib/comp'

interface Props {
  athleteA: Athlete
  athleteB: Athlete
  verdict: CompVerdict
}

export function ShareCard({ athleteA, athleteB, verdict }: Props) {
  const cardRef = useRef<HTMLDivElement>(null)
  const color = verdictColor(verdict.verdict)

  const handleExport = async () => {
    if (!cardRef.current) return
    const dataUrl = await toPng(cardRef.current, { width: 540, height: 675, pixelRatio: 2 })
    const link = document.createElement('a')
    link.download = `crossover-${athleteA.name}-vs-${athleteB.name}.png`
    link.href = dataUrl
    link.click()
  }

  return (
    <div className="flex flex-col gap-3">
      {/* The exportable card */}
      <div
        ref={cardRef}
        className="rounded-xl overflow-hidden"
        style={{
          width: 540,
          height: 675,
          background: '#0A0A0A',
          border: '1px solid #1F1F1F',
          fontFamily: 'Inter, sans-serif',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div style={{ padding: '24px 28px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#00C853' }}>
            CROSSOVER
          </span>
          <span style={{ fontSize: 11, color: '#555', letterSpacing: '0.08em' }}>snapbacksports.com</span>
        </div>

        {/* Athletes */}
        <div style={{ display: 'flex', flex: 1, gap: 16, padding: '20px 28px 12px' }}>
          {[athleteA, athleteB].map((athlete, i) => (
            <div key={athlete.id} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ position: 'relative', borderRadius: 10, overflow: 'hidden', height: 280, background: '#141414' }}>
                <img
                  src={athlete.image_url}
                  alt={athlete.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #0A0A0A 0%, transparent 60%)' }} />
                <div style={{ position: 'absolute', top: 8, left: 8, background: '#0A0A0A99', borderRadius: 6, padding: '2px 8px', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: '#555' }}>
                  {i === 0 ? 'A' : 'B'}
                </div>
              </div>
              <div>
                <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#F5F5F5', lineHeight: 1.3 }}>{athlete.name}</p>
                <p style={{ margin: '2px 0 0', fontSize: 12, color: '#888' }}>{athlete.sport} · {athlete.position}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Verdict */}
        <div style={{ margin: '0 28px 28px', background: '#141414', border: `1px solid ${color}30`, borderRadius: 12, padding: '16px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', border: `2px solid ${color}40`, background: `${color}10`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, color: '#F5F5F5' }}>
              {verdict.score}
            </div>
            <span style={{ fontSize: 15, fontWeight: 700, color }}>{verdict.verdict}</span>
          </div>
          <p style={{ margin: 0, fontSize: 12, color: '#888', lineHeight: 1.6 }}>{verdict.reasoning}</p>
        </div>
      </div>

      <Button
        onClick={handleExport}
        variant="outline"
        className="w-full border-[#1F1F1F] bg-transparent text-[#888] hover:bg-[#1A1A1A] hover:text-[#F5F5F5] hover:border-[#333]"
      >
        Export as PNG
      </Button>
    </div>
  )
}

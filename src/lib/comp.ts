import type { CompVerdict, VerdictLabel } from './types'

export function verdictColor(verdict: VerdictLabel): string {
  switch (verdict) {
    case 'Perfect Comp': return '#00C853'
    case 'Loose Comp': return '#FFB300'
    case 'Cope': return '#FF4444'
  }
}

export function scoreLabel(score: number): VerdictLabel {
  if (score >= 75) return 'Perfect Comp'
  if (score >= 45) return 'Loose Comp'
  return 'Cope'
}

export function radarData(traitNames: string[], a: Record<string, number>, b: Record<string, number>) {
  return traitNames.map((name) => ({
    trait: name,
    A: a[name] ?? 0,
    B: b[name] ?? 0,
  }))
}

export const TRAIT_LABELS: Record<string, string> = {
  hype: 'Hype',
  skill_ceiling: 'Skill Ceiling',
  style: 'Style',
  cultural_impact: 'Cultural Impact',
  career_stage: 'Career Stage',
}

export const SPORTS = ['NBA', 'Soccer', 'NFL', 'Tennis', 'MLB', 'MMA/Boxing', 'NHL']

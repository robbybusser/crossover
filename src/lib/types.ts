export interface AthleteTraits {
  hype: number
  skill_ceiling: number
  style: number
  cultural_impact: number
  career_stage: number
}

export interface Athlete {
  id: string
  name: string
  sport: string
  position: string
  image_url: string
  age: number
  career_summary: string
  traits: AthleteTraits
}

export type VerdictLabel = 'Perfect Comp' | 'Loose Comp' | 'Cope'

export interface CompVerdict {
  score: number
  verdict: VerdictLabel
  reasoning: string
  shared_traits: string[]
}

export interface Take {
  id: string
  comp_id: string
  text: string
  cosigns: number
  caps: number
  created_at: string
}

export interface Comp {
  id: string
  athlete_a_id: string
  athlete_b_id: string
  verdict: CompVerdict
  score: number
  reasoning: string
  created_at: string
  votes: number
  athlete_a?: Athlete
  athlete_b?: Athlete
  takes?: Take[]
}

export interface CompRequest {
  athlete_a: Athlete
  athlete_b: Athlete
}

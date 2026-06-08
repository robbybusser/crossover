import { createServerFn } from '@tanstack/react-start'
import { createClient } from '@supabase/supabase-js'
import type { Athlete, Comp, Take } from '#/lib/types'

function getSupabase() {
  return createClient(
    process.env.VITE_SUPABASE_URL!,
    process.env.VITE_SUPABASE_ANON_KEY!,
  )
}

export const getAthletes = createServerFn({ method: 'GET' }).handler(async () => {
  const supabase = getSupabase()
  const { data, error } = await supabase
    .from('athletes')
    .select('*')
    .order('name')
  if (error) throw new Error(error.message)
  return data as Athlete[]
})

export const getAthletesBySport = createServerFn({ method: 'GET' })
  .validator((sport: string) => sport)
  .handler(async ({ data: sport }) => {
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('athletes')
      .select('*')
      .eq('sport', sport)
      .order('name')
    if (error) throw new Error(error.message)
    return data as Athlete[]
  })

export const saveComp = createServerFn({ method: 'POST' })
  .validator((input: { athlete_a_id: string; athlete_b_id: string; verdict: any; score: number; reasoning: string }) => input)
  .handler(async ({ data }) => {
    const supabase = getSupabase()
    const { data: comp, error } = await supabase
      .from('comps')
      .insert({
        athlete_a_id: data.athlete_a_id,
        athlete_b_id: data.athlete_b_id,
        verdict: data.verdict,
        score: data.score,
        reasoning: data.reasoning,
        votes: 0,
      })
      .select()
      .single()
    if (error) throw new Error(error.message)
    return comp
  })

export const getRecentComps = createServerFn({ method: 'GET' })
  .validator((sort: 'recent' | 'votes') => sort)
  .handler(async ({ data: sort }) => {
    const supabase = getSupabase()
    const orderCol = sort === 'votes' ? 'votes' : 'created_at'
    const { data, error } = await supabase
      .from('comps')
      .select(`
        *,
        athlete_a:athletes!comps_athlete_a_id_fkey(*),
        athlete_b:athletes!comps_athlete_b_id_fkey(*)
      `)
      .order(orderCol, { ascending: false })
      .limit(50)
    if (error) throw new Error(error.message)
    return data as Comp[]
  })

export const voteComp = createServerFn({ method: 'POST' })
  .validator((compId: string) => compId)
  .handler(async ({ data: compId }) => {
    const supabase = getSupabase()
    const { error } = await supabase.rpc('increment_votes', { comp_id: compId })
    if (error) throw new Error(error.message)
  })

export const getRandomComp = createServerFn({ method: 'GET' }).handler(async () => {
  const supabase = getSupabase()
  const { data: athletes, error } = await supabase
    .from('athletes')
    .select('*')
  if (error) throw new Error(error.message)
  // Pick two from different sports when possible
  const shuffled = [...athletes].sort(() => Math.random() - 0.5)
  const a = shuffled[0] as Athlete
  const b = (shuffled.find((x) => x.sport !== a.sport) ?? shuffled[1]) as Athlete
  return { athlete_a: a, athlete_b: b }
})

export const submitTake = createServerFn({ method: 'POST' })
  .validator((input: { comp_id: string; text: string }) => input)
  .handler(async ({ data }) => {
    const supabase = getSupabase()
    const { data: take, error } = await supabase
      .from('takes')
      .insert({ comp_id: data.comp_id, text: data.text.slice(0, 280) })
      .select()
      .single()
    if (error) throw new Error(error.message)
    return take as Take
  })

export const getTakesForComp = createServerFn({ method: 'GET' })
  .validator((compId: string) => compId)
  .handler(async ({ data: compId }) => {
    const supabase = getSupabase()
    const { data, error } = await supabase
      .from('takes')
      .select('*')
      .eq('comp_id', compId)
      .order('cosigns', { ascending: false })
    if (error) throw new Error(error.message)
    return data as Take[]
  })

export const cosignTake = createServerFn({ method: 'POST' })
  .validator((takeId: string) => takeId)
  .handler(async ({ data: takeId }) => {
    const supabase = getSupabase()
    const { error } = await supabase.rpc('cosign_take', { take_id: takeId })
    if (error) throw new Error(error.message)
  })

export const capTake = createServerFn({ method: 'POST' })
  .validator((takeId: string) => takeId)
  .handler(async ({ data: takeId }) => {
    const supabase = getSupabase()
    const { error } = await supabase.rpc('cap_take', { take_id: takeId })
    if (error) throw new Error(error.message)
  })

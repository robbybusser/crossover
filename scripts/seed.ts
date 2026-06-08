import { createClient } from '@supabase/supabase-js'
import { SEED_ATHLETES } from '../src/lib/seed-data.js'

const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in env')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function seed() {
  console.log(`Seeding ${SEED_ATHLETES.length} athletes…`)

  const { data, error } = await supabase
    .from('athletes')
    .upsert(SEED_ATHLETES, { onConflict: 'name' })
    .select()

  if (error) {
    console.error('Seed failed:', error.message)
    process.exit(1)
  }

  console.log(`Seeded ${data?.length ?? 0} athletes successfully.`)
}

seed()

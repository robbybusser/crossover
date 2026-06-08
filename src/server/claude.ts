import { createServerFn } from '@tanstack/react-start'
import Anthropic from '@anthropic-ai/sdk'
import type { Athlete, CompVerdict } from '#/lib/types'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

interface GenerateCompInput {
  athlete_a: Athlete
  athlete_b: Athlete
}

export const generateComp = createServerFn({ method: 'POST' })
  .validator((data: GenerateCompInput) => data)
  .handler(async ({ data }) => {
    const { athlete_a, athlete_b } = data

    const prompt = `You are a sports analyst comparing athlete archetypes across different sports.

Athlete A: ${athlete_a.name}
Sport: ${athlete_a.sport} | Position: ${athlete_a.position} | Age: ${athlete_a.age}
Summary: ${athlete_a.career_summary}
Traits (0-100): Hype=${athlete_a.traits.hype}, Skill Ceiling=${athlete_a.traits.skill_ceiling}, Style=${athlete_a.traits.style}, Cultural Impact=${athlete_a.traits.cultural_impact}, Career Stage=${athlete_a.traits.career_stage}

Athlete B: ${athlete_b.name}
Sport: ${athlete_b.sport} | Position: ${athlete_b.position} | Age: ${athlete_b.age}
Summary: ${athlete_b.career_summary}
Traits (0-100): Hype=${athlete_b.traits.hype}, Skill Ceiling=${athlete_b.traits.skill_ceiling}, Style=${athlete_b.traits.style}, Cultural Impact=${athlete_b.traits.cultural_impact}, Career Stage=${athlete_b.traits.career_stage}

Compare their archetypes across sports. How similar are they as athlete types? Consider playing style, role, cultural impact, and career trajectory.

Respond ONLY with valid JSON, no markdown, no code blocks:
{
  "score": <0-100 integer similarity score>,
  "verdict": <"Perfect Comp" | "Loose Comp" | "Cope">,
  "reasoning": "<2-3 sentences explaining the archetype match or mismatch>",
  "shared_traits": ["<trait1>", "<trait2>", "<trait3>"]
}`

    const message = await client.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 512,
      messages: [{ role: 'user', content: prompt }],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : ''
    const verdict: CompVerdict = JSON.parse(text)
    return verdict
  })

import { z } from 'zod'

// Checks the environment variables when the app starts (next.config.ts imports this file), so a missing
// or wrong value stops it with a clear message instead of causing a strange error later.
//
// Read variables from `env` instead of `process.env`, and only in server code such as Route Handlers.
// To add a variable, add it here, in .env.example and in the README table.
const envSchema = z.object({
  // Optional until the project has a database. Then remove `.optional()` to make it required.
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/, error: 'must start with postgresql://' }).optional(),
})

const result = envSchema.safeParse({
  // An empty value, like the one in .env.example, counts as "not set".
  DATABASE_URL: process.env.DATABASE_URL || undefined,
})

if (!result.success) {
  const problems = result.error.issues.map(issue => `  - ${issue.path.join('.')}: ${issue.message}`)

  throw new Error(`Invalid environment variables. Check your .env.local file:\n${problems.join('\n')}`)
}

export const env = result.data

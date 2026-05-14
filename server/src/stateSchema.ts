import { z } from 'zod'

const idSchema = z.union([z.string(), z.number(), z.bigint()]).transform((v) => String(v))

const isoDateSchema = z
  .string()
  .refine((s) => /^\d{4}-\d{2}-\d{2}$/.test(s), 'Expected YYYY-MM-DD')

const mealItemSchema = z.object({
  foodId: z.number().int().positive(),
  amount: z.number().positive(),
})

const mealSchema = z.object({
  id: idSchema,
  date: isoDateSchema,
  mealType: z.enum(['breakfast', 'lunch', 'dinner', 'snack']),
  items: z.array(mealItemSchema),
})

const workoutSetSchema = z.object({
  exerciseId: z.number().int().positive(),
  weight: z.number().nonnegative(),
  reps: z.number().int().positive(),
})

const workoutSchema = z.object({
  id: idSchema,
  date: isoDateSchema,
  dayKey: z.enum(['push', 'pull', 'legs']),
  bodyWeight: z.number().positive().nullable().optional(),
  sets: z.array(workoutSetSchema).optional(),
})

const measurementSchema = z.object({
  id: idSchema,
  date: isoDateSchema,
  weight_kg: z.number().positive(),
  body_fat: z.number().positive().nullable().optional(),
})

const sleepSchema = z.object({
  id: idSchema,
  date: isoDateSchema,
  hours: z.number().positive(),
  quality: z.number().int().min(1).max(5),
  energy: z.number().int().min(1).max(5),
})

export const appStateSchema = z.object({
  meals: z.array(mealSchema),
  workouts: z.array(workoutSchema),
  measurements: z.array(measurementSchema),
  sleepLogs: z.array(sleepSchema),
})

export type AppStateInput = z.infer<typeof appStateSchema>

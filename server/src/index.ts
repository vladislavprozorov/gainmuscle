import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import { MealType, WorkoutGroup } from '@prisma/client'
import { prisma } from './prisma'
import { ensureSeed } from './seed'
import { appStateSchema } from './stateSchema'

const PORT = Number(process.env.API_PORT || 5174)
const DEFAULT_USER_ID = 'default'

function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

function parseIsoDate(iso: string): Date {
  // Treat as UTC date to keep deterministic results.
  return new Date(`${iso}T00:00:00.000Z`)
}

function mapMealType(v: string): MealType {
  switch (v) {
    case 'breakfast':
      return MealType.BREAKFAST
    case 'lunch':
      return MealType.LUNCH
    case 'dinner':
      return MealType.DINNER
    case 'snack':
      return MealType.SNACK
  }
  return MealType.BREAKFAST
}

function mapDayKey(v: string): WorkoutGroup {
  switch (v) {
    case 'push':
      return WorkoutGroup.PUSH
    case 'pull':
      return WorkoutGroup.PULL
    case 'legs':
      return WorkoutGroup.LEGS
  }
  return WorkoutGroup.PUSH
}

async function getState(userId: string) {
  const [meals, workouts, measurements, sleepLogs] = await Promise.all([
    prisma.meal.findMany({
      where: { userId },
      include: { items: true },
      orderBy: { date: 'asc' },
    }),
    prisma.workout.findMany({
      where: { userId },
      include: { sets: true },
      orderBy: { date: 'asc' },
    }),
    prisma.bodyMeasurement.findMany({
      where: { userId },
      orderBy: { date: 'asc' },
    }),
    prisma.sleepLog.findMany({
      where: { userId },
      orderBy: { date: 'asc' },
    }),
  ])

  return {
    meals: meals.map((m) => ({
      id: m.id,
      date: toIsoDate(m.date),
      mealType: m.mealType.toLowerCase(),
      items: m.items.map((it) => ({ foodId: it.foodId, amount: it.amountG })),
    })),
    workouts: workouts.map((w) => ({
      id: w.id,
      date: toIsoDate(w.date),
      dayKey: w.dayKey.toLowerCase(),
      bodyWeight: w.bodyWeightKg ?? null,
      sets: w.sets.map((s) => ({ exerciseId: s.exerciseId, weight: s.weightKg, reps: s.reps })),
    })),
    measurements: measurements.map((m) => ({
      id: m.id,
      date: toIsoDate(m.date),
      weight_kg: m.weightKg,
      body_fat: m.bodyFatPct ?? null,
    })),
    sleepLogs: sleepLogs.map((s) => ({
      id: s.id,
      date: toIsoDate(s.date),
      hours: s.hours,
      quality: s.quality,
      energy: s.energy,
    })),
  }
}

const app = express()
app.use(cors())
app.use(express.json({ limit: '1mb' }))

app.get('/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`
    return res.json({ ok: true })
  } catch {
    return res.status(500).json({ ok: false })
  }
})

app.get('/api/state', async (req, res) => {
  const userId = String(req.query.userId || DEFAULT_USER_ID)
  try {
    const state = await getState(userId)
    return res.json(state)
  } catch {
    return res.status(500).json({ error: 'Failed to load state' })
  }
})

app.put('/api/state', async (req, res) => {
  const userId = DEFAULT_USER_ID
  const parsed = appStateSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid payload', details: parsed.error.flatten() })
  }

  const input = parsed.data

  try {
    await prisma.$transaction(async (tx) => {
      await tx.mealItem.deleteMany({ where: { meal: { userId } } })
      await tx.meal.deleteMany({ where: { userId } })
      await tx.workoutSet.deleteMany({ where: { workout: { userId } } })
      await tx.workout.deleteMany({ where: { userId } })
      await tx.bodyMeasurement.deleteMany({ where: { userId } })
      await tx.sleepLog.deleteMany({ where: { userId } })

      if (input.meals.length) {
        await tx.meal.createMany({
          data: input.meals.map((m) => ({
            id: m.id,
            userId,
            date: parseIsoDate(m.date),
            mealType: mapMealType(m.mealType),
          })),
        })

        const items = input.meals.flatMap((m) =>
          m.items.map((it, idx) => ({
            id: `${m.id}:${idx}:${it.foodId}`,
            mealId: m.id,
            foodId: it.foodId,
            amountG: it.amount,
          })),
        )
        if (items.length) {
          await tx.mealItem.createMany({ data: items })
        }
      }

      if (input.workouts.length) {
        await tx.workout.createMany({
          data: input.workouts.map((w) => ({
            id: w.id,
            userId,
            date: parseIsoDate(w.date),
            dayKey: mapDayKey(w.dayKey),
            bodyWeightKg: w.bodyWeight ?? null,
          })),
        })

        const sets = input.workouts.flatMap((w) =>
          (w.sets || []).map((s, idx) => ({
            id: `${w.id}:${idx}:${s.exerciseId}`,
            workoutId: w.id,
            exerciseId: s.exerciseId,
            weightKg: s.weight,
            reps: s.reps,
          })),
        )
        if (sets.length) {
          await tx.workoutSet.createMany({ data: sets })
        }
      }

      if (input.measurements.length) {
        await tx.bodyMeasurement.createMany({
          data: input.measurements.map((m) => ({
            id: m.id,
            userId,
            date: parseIsoDate(m.date),
            weightKg: m.weight_kg,
            bodyFatPct: m.body_fat ?? null,
          })),
        })
      }

      if (input.sleepLogs.length) {
        await tx.sleepLog.createMany({
          data: input.sleepLogs.map((s) => ({
            id: s.id,
            userId,
            date: parseIsoDate(s.date),
            hours: s.hours,
            quality: s.quality,
            energy: s.energy,
          })),
        })
      }
    })

    const state = await getState(userId)
    return res.json(state)
  } catch {
    return res.status(500).json({ error: 'Failed to save state' })
  }
})

async function start() {
  await ensureSeed()
  app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`)
  })
}

start().catch(async (e) => {
  console.error(e)
  await prisma.$disconnect()
  process.exit(1)
})

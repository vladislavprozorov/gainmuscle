export type TabKey = 'dashboard' | 'nutrition' | 'workout' | 'progress' | 'sleep'

export type MealTypeKey = 'breakfast' | 'lunch' | 'dinner' | 'snack'
export type WorkoutDayKey = 'push' | 'pull' | 'legs'

export type MealItem = {
  foodId: number
  amount: number
}

export type Meal = {
  id: string
  date: string
  mealType: MealTypeKey
  items: MealItem[]
}

export type WorkoutSet = {
  exerciseId: number
  weight: number
  reps: number
}

export type Workout = {
  id: string
  date: string
  dayKey: WorkoutDayKey
  bodyWeight?: number | null
  sets?: WorkoutSet[]
}

export type BodyMeasurement = {
  id: string
  date: string
  weight_kg: number
  body_fat?: number | null
}

export type SleepLog = {
  id: string
  date: string
  hours: number
  quality: number
  energy: number
}

export type AppState = {
  meals: Meal[]
  workouts: Workout[]
  measurements: BodyMeasurement[]
  sleepLogs: SleepLog[]
}

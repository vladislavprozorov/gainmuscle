export type WorkoutDayKey = 'push' | 'pull' | 'legs'

export type WorkoutDay = {
  key: WorkoutDayKey
  label: string
  emoji: string
  exercises: number[]
}

export const WORKOUT_DAYS: WorkoutDay[] = [
  { key: 'push', label: 'ТОЛЧОК', emoji: '💪', exercises: [1, 2, 3, 4, 5, 6] },
  { key: 'pull', label: 'ТЯГА', emoji: '🔙', exercises: [7, 8, 9, 10, 11, 12] },
  { key: 'legs', label: 'НОГИ', emoji: '🦵', exercises: [13, 14, 15, 16, 17, 18] },
]

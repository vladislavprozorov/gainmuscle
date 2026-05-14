import { useCallback, useEffect, useMemo, useState } from 'react'
import { loadAppState, saveAppState } from '../../shared/api/appState'
import type { AppState, BodyMeasurement, Meal, SleepLog, Workout } from './types'

const EMPTY: AppState = { meals: [], workouts: [], measurements: [], sleepLogs: [] }

export function useAppState() {
  const [loaded, setLoaded] = useState(false)
  const [state, setState] = useState<AppState>(EMPTY)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const next = await loadAppState()
      if (cancelled) return
      setState(next)
      setLoaded(true)
    })()

    return () => {
      cancelled = true
    }
  }, [])

  const persist = useCallback((next: AppState) => {
    void saveAppState(next)
  }, [])

  const saveMeals = useCallback((meals: Meal[]) => {
    setState((prev) => {
      const next = { ...prev, meals }
      persist(next)
      return next
    })
  }, [persist])

  const saveWorkouts = useCallback((workouts: Workout[]) => {
    setState((prev) => {
      const next = { ...prev, workouts }
      persist(next)
      return next
    })
  }, [persist])

  const saveMeasurements = useCallback((measurements: BodyMeasurement[]) => {
    setState((prev) => {
      const next = { ...prev, measurements }
      persist(next)
      return next
    })
  }, [persist])

  const saveSleepLogs = useCallback((sleepLogs: SleepLog[]) => {
    setState((prev) => {
      const next = { ...prev, sleepLogs }
      persist(next)
      return next
    })
  }, [persist])

  const api = useMemo(
    () => ({
      meals: state.meals,
      workouts: state.workouts,
      measurements: state.measurements,
      sleepLogs: state.sleepLogs,
      saveMeals,
      saveWorkouts,
      saveMeasurements,
      saveSleepLogs,
    }),
    [state, saveMeals, saveWorkouts, saveMeasurements, saveSleepLogs],
  )

  return { loaded, ...api }
}

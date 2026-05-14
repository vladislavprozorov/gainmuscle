import type { AppState } from '../../app/model/types'

const LS_KEYS = {
  meals: 'gym_meals',
  workouts: 'gym_workouts',
  measurements: 'gym_measurements',
  sleepLogs: 'gym_sleep',
} as const

function safeJsonParse<T>(raw: string | null): T | null {
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function loadFromLocalStorage(): AppState {
  const meals = safeJsonParse<AppState['meals']>(localStorage.getItem(LS_KEYS.meals)) ?? []
  const workouts = safeJsonParse<AppState['workouts']>(localStorage.getItem(LS_KEYS.workouts)) ?? []
  const measurements = safeJsonParse<AppState['measurements']>(localStorage.getItem(LS_KEYS.measurements)) ?? []
  const sleepLogs = safeJsonParse<AppState['sleepLogs']>(localStorage.getItem(LS_KEYS.sleepLogs)) ?? []

  return { meals, workouts, measurements, sleepLogs }
}

function saveToLocalStorage(state: AppState) {
  localStorage.setItem(LS_KEYS.meals, JSON.stringify(state.meals))
  localStorage.setItem(LS_KEYS.workouts, JSON.stringify(state.workouts))
  localStorage.setItem(LS_KEYS.measurements, JSON.stringify(state.measurements))
  localStorage.setItem(LS_KEYS.sleepLogs, JSON.stringify(state.sleepLogs))
}

async function fetchWithTimeout(input: RequestInfo | URL, init: RequestInit & { timeoutMs?: number } = {}) {
  const { timeoutMs = 2500, ...rest } = init
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(input, { ...rest, signal: controller.signal })
  } finally {
    clearTimeout(timeout)
  }
}

export async function loadAppState(): Promise<AppState> {
  try {
    const res = await fetchWithTimeout('/api/state', { timeoutMs: 2500 })
    if (!res.ok) throw new Error('bad_status')
    const data = (await res.json()) as AppState
    saveToLocalStorage(data)
    return data
  } catch {
    return loadFromLocalStorage()
  }
}

export async function saveAppState(state: AppState): Promise<void> {
  // Always keep local backup
  saveToLocalStorage(state)

  try {
    const res = await fetchWithTimeout('/api/state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
      timeoutMs: 2500,
    })
    if (!res.ok) throw new Error('bad_status')
  } catch {
    // swallow; local storage already updated
  }
}

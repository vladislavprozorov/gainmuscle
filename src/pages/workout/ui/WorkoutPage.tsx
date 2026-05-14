import { useEffect, useMemo, useRef, useState } from 'react'
import type { Workout, WorkoutDayKey, WorkoutSet } from '../../../app/model/types'
import { ACCENT } from '../../../shared/const/theme'
import { EXERCISES } from '../../../shared/const/exercises'
import { WORKOUT_DAYS } from '../../../shared/const/workoutDays'

export function WorkoutPage({
  workouts,
  saveWorkouts,
  today,
}: {
  workouts: Workout[]
  saveWorkouts: (v: Workout[]) => void
  today: string
}) {
  const todayWorkout = workouts.find((w) => w.date === today)
  const lastWorkout = [...workouts].reverse().find((w) => w.date < today)
  const dayKeys = WORKOUT_DAYS.map((d) => d.key)
  const nextIdx = lastWorkout ? (dayKeys.indexOf(lastWorkout.dayKey) + 1) % 3 : 0

  const [activeDayIdx, setActiveDayIdx] = useState(todayWorkout ? dayKeys.indexOf(todayWorkout.dayKey) : nextIdx)
  const [session, setSession] = useState<Workout | null>(todayWorkout || null)
  const [addingEx, setAddingEx] = useState<number | null>(null)
  const [setForm, setSetForm] = useState({ weight: '', reps: '' })
  const [restSec, setRestSec] = useState<number | null>(null)
  const [bodyWeight, setBodyWeight] = useState('')

  const timerRef = useRef<number | null>(null)

  const activeDay = WORKOUT_DAYS[activeDayIdx]

  const startWorkout = () => {
    const s: Workout = {
      id: String(Date.now()),
      date: today,
      dayKey: activeDay.key as WorkoutDayKey,
      sets: [],
      bodyWeight: parseFloat(bodyWeight) || null,
    }
    setSession(s)
    saveWorkouts([...workouts.filter((w) => w.date !== today), s])
  }

  const addSet = (exId: number) => {
    if (!session) return
    if (!setForm.weight || !setForm.reps) return

    const newSet: WorkoutSet = {
      exerciseId: exId,
      weight: parseFloat(setForm.weight),
      reps: parseInt(setForm.reps, 10),
    }

    const updated: Workout = { ...session, sets: [...(session.sets || []), newSet] }
    setSession(updated)
    saveWorkouts(workouts.map((w) => (w.date === today ? updated : w)))
    setAddingEx(null)
    setSetForm({ weight: '', reps: '' })

    if (timerRef.current) window.clearInterval(timerRef.current)
    setRestSec(90)
    timerRef.current = window.setInterval(() => {
      setRestSec((s) => {
        if (s === null) return null
        if (s <= 1) {
          if (timerRef.current) window.clearInterval(timerRef.current)
          timerRef.current = null
          return null
        }
        return s - 1
      })
    }, 1000)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [])

  const getSets = (id: number) => session?.sets?.filter((s) => s.exerciseId === id) || []

  const getLastBest = useMemo(() => {
    return (id: number) => {
      const prev = [...workouts]
        .reverse()
        .find((w) => w.date < today && w.sets?.some((s) => s.exerciseId === id))
      if (!prev?.sets) return null
      return prev.sets
        .filter((s) => s.exerciseId === id)
        .reduce<{ weight: number; reps: number } | null>((best, s) => (!best || s.weight > best.weight ? s : best), null)
    }
  }, [workouts, today])

  return (
    <div style={{ padding: '24px 16px' }}>
      <div style={{ fontSize: 22, fontWeight: 900, color: 'white', marginBottom: 20 }}>Тренировка</div>

      {restSec !== null && (
        <div
          style={{
            background: 'rgba(255,87,34,0.12)',
            border: `1px solid ${ACCENT}44`,
            borderRadius: 14,
            padding: '12px 18px',
            marginBottom: 16,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>⏱ Отдых</span>
          <span style={{ fontSize: 32, fontWeight: 900, color: restSec > 30 ? ACCENT : '#4CAF50' }}>
            {Math.floor(restSec / 60)}:{String(restSec % 60).padStart(2, '0')}
          </span>
          <button
            onClick={() => {
              if (timerRef.current) window.clearInterval(timerRef.current)
              timerRef.current = null
              setRestSec(null)
            }}
            style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            пропустить
          </button>
        </div>
      )}

      <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
        {WORKOUT_DAYS.map((d, i) => (
          <button
            key={d.key}
            onClick={() => !session && setActiveDayIdx(i)}
            style={{
              flex: 1,
              padding: '12px 4px',
              borderRadius: 14,
              border: `1px solid ${activeDayIdx === i ? ACCENT : 'rgba(255,255,255,0.1)'}`,
              background: activeDayIdx === i ? `${ACCENT}22` : 'rgba(255,255,255,0.04)',
              color: activeDayIdx === i ? ACCENT : 'rgba(255,255,255,0.4)',
              fontSize: 13,
              fontWeight: 700,
              cursor: session ? 'default' : 'pointer',
            }}
          >
            <div style={{ fontSize: 22, marginBottom: 2 }}>{d.emoji}</div>
            {d.label}
          </button>
        ))}
      </div>

      {!session ? (
        <div style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
            <input
              value={bodyWeight}
              onChange={(e) => setBodyWeight(e.target.value)}
              placeholder="Вес тела (кг)"
              style={{
                flex: 1,
                padding: '11px 14px',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.04)',
                color: 'white',
                fontSize: 15,
                outline: 'none',
              }}
            />
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>кг</span>
          </div>
          <button
            onClick={startWorkout}
            style={{
              width: '100%',
              padding: '15px',
              background: ACCENT,
              color: 'white',
              border: 'none',
              borderRadius: 14,
              fontSize: 17,
              fontWeight: 900,
              cursor: 'pointer',
              letterSpacing: 1,
            }}
          >
            🚀 НАЧАТЬ ТРЕНИРОВКУ
          </button>
        </div>
      ) : (
        <div
          style={{
            background: 'rgba(76,175,80,0.1)',
            border: '1px solid rgba(76,175,80,0.3)',
            borderRadius: 12,
            padding: '10px 14px',
            marginBottom: 14,
            fontSize: 13,
            color: '#4CAF50',
            fontWeight: 600,
          }}
        >
          ✓ Тренировка активна · {session.sets?.length || 0} подходов
        </div>
      )}

      {EXERCISES.filter((e) => activeDay.exercises.includes(e.id)).map((ex) => {
        const sets = getSets(ex.id)
        const lastBest = getLastBest(ex.id)
        const isAdding = addingEx === ex.id

        return (
          <div
            key={ex.id}
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 16,
              padding: 14,
              marginBottom: 12,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'white' }}>{ex.name}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>{ex.muscles}</div>
              </div>
              {lastBest && (
                <div style={{ fontSize: 11, color: ACCENT, textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ color: 'rgba(255,255,255,0.3)' }}>пред.</div>
                  <div style={{ fontWeight: 700 }}>
                    {lastBest.weight}кг×{lastBest.reps}
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: sets.length || isAdding ? 10 : 0 }}>
              {sets.map((s, i) => (
                <div
                  key={`${ex.id}:${i}`}
                  style={{
                    padding: '5px 12px',
                    borderRadius: 8,
                    background: 'rgba(76,175,80,0.18)',
                    border: '1px solid rgba(76,175,80,0.35)',
                    fontSize: 13,
                    color: '#4CAF50',
                    fontWeight: 600,
                  }}
                >
                  {s.weight}кг×{s.reps}
                </div>
              ))}
            </div>

            {session &&
              (isAdding ? (
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    value={setForm.weight}
                    onChange={(e) => setSetForm((f) => ({ ...f, weight: e.target.value }))}
                    placeholder="Вес, кг"
                    style={{
                      flex: 1,
                      padding: '9px 12px',
                      borderRadius: 10,
                      border: `1px solid ${ACCENT}`,
                      background: 'rgba(0,0,0,0.4)',
                      color: 'white',
                      fontSize: 16,
                      outline: 'none',
                      textAlign: 'center',
                    }}
                  />
                  <input
                    value={setForm.reps}
                    onChange={(e) => setSetForm((f) => ({ ...f, reps: e.target.value }))}
                    placeholder="Повт."
                    style={{
                      flex: 1,
                      padding: '9px 12px',
                      borderRadius: 10,
                      border: `1px solid ${ACCENT}`,
                      background: 'rgba(0,0,0,0.4)',
                      color: 'white',
                      fontSize: 16,
                      outline: 'none',
                      textAlign: 'center',
                    }}
                  />
                  <button
                    onClick={() => addSet(ex.id)}
                    style={{
                      padding: '9px 16px',
                      background: ACCENT,
                      color: 'white',
                      border: 'none',
                      borderRadius: 10,
                      fontWeight: 900,
                      fontSize: 18,
                      cursor: 'pointer',
                    }}
                  >
                    ✓
                  </button>
                  <button
                    onClick={() => setAddingEx(null)}
                    style={{
                      padding: '9px 12px',
                      background: 'rgba(255,255,255,0.07)',
                      color: 'rgba(255,255,255,0.4)',
                      border: 'none',
                      borderRadius: 10,
                      cursor: 'pointer',
                    }}
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setAddingEx(ex.id)
                    setSetForm({
                      weight: lastBest?.weight?.toString() || '',
                      reps: lastBest?.reps?.toString() || '',
                    })
                  }}
                  style={{
                    width: '100%',
                    padding: '9px',
                    background: 'rgba(255,255,255,0.04)',
                    color: 'rgba(255,255,255,0.4)',
                    border: '1px dashed rgba(255,255,255,0.15)',
                    borderRadius: 10,
                    fontSize: 13,
                    cursor: 'pointer',
                  }}
                >
                  + подход
                </button>
              ))}
          </div>
        )
      })}
    </div>
  )
}

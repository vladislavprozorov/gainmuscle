import type { TabKey, Workout, SleepLog } from '../../../app/model/types'
import { ACCENT } from '../../../shared/const/theme'
import { EXERCISES } from '../../../shared/const/exercises'
import { WORKOUT_DAYS } from '../../../shared/const/workoutDays'
import { MacroBar } from '../../../shared/ui/MacroBar'
import { Ring } from '../../../shared/ui/Ring'

export function DashboardPage({
  nutrition,
  profile,
  workouts,
  sleepLogs,
  setTab,
}: {
  nutrition: { cal: number; protein: number; carbs: number; fat: number }
  profile: { name: string; targetCal: number; targetProtein: number }
  workouts: Workout[]
  sleepLogs: SleepLog[]
  setTab: (t: TabKey) => void
}) {
  const today = new Date().toISOString().split('T')[0]
  const todayWorkout = workouts.find((w) => w.date === today)
  const lastWorkout = [...workouts].reverse().find((w) => w.date < today)
  const dayKeys = WORKOUT_DAYS.map((d) => d.key)
  const nextIdx = lastWorkout ? (dayKeys.indexOf(lastWorkout.dayKey) + 1) % 3 : 0
  const nextDay = WORKOUT_DAYS[nextIdx]
  const displayDay = todayWorkout ? WORKOUT_DAYS.find((d) => d.key === todayWorkout.dayKey) : nextDay
  const lastSleep = [...sleepLogs].reverse()[0]
  const sleepOk = lastSleep && lastSleep.hours >= 7

  return (
    <div style={{ padding: '24px 16px' }}>
      <div
        style={{
          fontSize: 12,
          color: 'rgba(255,255,255,0.35)',
          textTransform: 'uppercase',
          letterSpacing: 2,
          marginBottom: 4,
        }}
      >
        {new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })}
      </div>
      <div style={{ fontSize: 26, fontWeight: 900, color: 'white', letterSpacing: -0.5, marginBottom: 24 }}>
        Привет, {profile.name} 👋
      </div>

      <div
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 18,
          padding: '18px 16px',
          marginBottom: 14,
          display: 'flex',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <Ring pct={nutrition.cal / profile.targetCal} color={ACCENT} size={90} stroke={9}>
          <span style={{ fontSize: 17, fontWeight: 900, color: 'white' }}>{Math.round(nutrition.cal)}</span>
          <span
            style={{
              fontSize: 9,
              color: 'rgba(255,255,255,0.35)',
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}
          >
            ккал
          </span>
        </Ring>
        <div style={{ flex: 1 }}>
          <MacroBar label="Белок" value={nutrition.protein} max={profile.targetProtein} color="#4CAF50" />
          <MacroBar label="Углеводы" value={nutrition.carbs} max={550} color="#2196F3" />
          <MacroBar label="Жиры" value={nutrition.fat} max={110} color="#FF9800" />
          <button
            onClick={() => setTab('nutrition')}
            style={{
              fontSize: 12,
              color: ACCENT,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              fontWeight: 700,
              marginTop: 4,
            }}
          >
            + Добавить еду →
          </button>
        </div>
      </div>

      <div
        onClick={() => setTab('workout')}
        style={{
          background: `linear-gradient(135deg,${ACCENT}1a,${ACCENT}08)`,
          border: `1px solid ${ACCENT}44`,
          borderRadius: 18,
          padding: 18,
          marginBottom: 14,
          cursor: 'pointer',
        }}
      >
        <div style={{ fontSize: 11, color: ACCENT, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 6 }}>
          {todayWorkout ? 'Сегодня тренировался ✓' : 'Следующая тренировка'}
        </div>
        <div style={{ fontSize: 24, fontWeight: 900, color: 'white', marginBottom: 4 }}>
          {displayDay?.emoji} {displayDay?.label}
        </div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>
          {todayWorkout
            ? `${todayWorkout.sets?.length || 0} подходов`
            : `${EXERCISES.filter((e) => displayDay?.exercises.includes(e.id)).length} упражнений`}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
        <div
          onClick={() => setTab('sleep')}
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 14,
            padding: '14px 10px',
            textAlign: 'center',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              fontSize: 26,
              fontWeight: 900,
              color: lastSleep ? (sleepOk ? '#4CAF50' : ACCENT) : 'rgba(255,255,255,0.2)',
            }}
          >
            {lastSleep ? `${lastSleep.hours}ч` : '—'}
          </div>
          <div
            style={{
              fontSize: 10,
              color: 'rgba(255,255,255,0.35)',
              textTransform: 'uppercase',
              letterSpacing: 1,
              marginTop: 4,
            }}
          >
            Сон
          </div>
        </div>
        <div
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 14,
            padding: '14px 10px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 900, color: 'white' }}>{workouts.length}</div>
          <div
            style={{
              fontSize: 10,
              color: 'rgba(255,255,255,0.35)',
              textTransform: 'uppercase',
              letterSpacing: 1,
              marginTop: 4,
            }}
          >
            Трен-к
          </div>
        </div>
        <div
          onClick={() => setTab('progress')}
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 14,
            padding: '14px 10px',
            textAlign: 'center',
            cursor: 'pointer',
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 900, color: 'white' }}>📈</div>
          <div
            style={{
              fontSize: 10,
              color: 'rgba(255,255,255,0.35)',
              textTransform: 'uppercase',
              letterSpacing: 1,
              marginTop: 4,
            }}
          >
            Рекорды
          </div>
        </div>
      </div>
    </div>
  )
}

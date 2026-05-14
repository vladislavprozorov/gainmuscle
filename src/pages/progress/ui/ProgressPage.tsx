import { useMemo, useState } from 'react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { BodyMeasurement, Workout } from '../../../app/model/types'
import { ACCENT } from '../../../shared/const/theme'
import { EXERCISES } from '../../../shared/const/exercises'

export function ProgressPage({
  measurements,
  saveMeasurements,
  today,
  workouts,
}: {
  measurements: BodyMeasurement[]
  saveMeasurements: (v: BodyMeasurement[]) => void
  today: string
  workouts: Workout[]
}) {
  const [weight, setWeight] = useState('')
  const [bodyFat, setBodyFat] = useState('')

  const save = () => {
    if (!weight) return
    saveMeasurements([
      ...measurements,
      {
        id: String(Date.now()),
        date: today,
        weight_kg: parseFloat(weight),
        body_fat: bodyFat ? parseFloat(bodyFat) : null,
      },
    ])
    setWeight('')
    setBodyFat('')
  }

  const chartData = useMemo(() => {
    return measurements.slice(-10).map((m) => ({ date: m.date.slice(5), 'кг': m.weight_kg }))
  }, [measurements])

  const prList = useMemo(() => {
    const prs: Record<number, { weight: number; reps: number }> = {}

    workouts.forEach((w) => {
      ;(w.sets || []).forEach((s) => {
        const prev = prs[s.exerciseId]
        if (!prev || s.weight > prev.weight) prs[s.exerciseId] = { weight: s.weight, reps: s.reps }
      })
    })

    return Object.entries(prs)
      .map(([id, d]) => ({ ex: EXERCISES.find((e) => e.id === parseInt(id, 10)), ...d }))
      .filter((p): p is { ex: (typeof EXERCISES)[number]; weight: number; reps: number } => Boolean(p.ex))
      .sort((a, b) => b.weight - a.weight)
  }, [workouts])

  return (
    <div style={{ padding: '24px 16px' }}>
      <div style={{ fontSize: 22, fontWeight: 900, color: 'white', marginBottom: 20 }}>Прогресс</div>

      <div
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 18,
          padding: 18,
          marginBottom: 20,
        }}
      >
        <div
          style={{
            fontSize: 13,
            color: 'rgba(255,255,255,0.4)',
            textTransform: 'uppercase',
            letterSpacing: 1,
            marginBottom: 14,
          }}
        >
          Замер сегодня
        </div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginBottom: 6 }}>Вес (кг)</div>
            <input
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="75.5"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 11,
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.04)',
                color: 'white',
                fontSize: 17,
                outline: 'none',
                boxSizing: 'border-box',
                textAlign: 'center',
              }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginBottom: 6 }}>Жир (%)</div>
            <input
              value={bodyFat}
              onChange={(e) => setBodyFat(e.target.value)}
              placeholder="15"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 11,
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.04)',
                color: 'white',
                fontSize: 17,
                outline: 'none',
                boxSizing: 'border-box',
                textAlign: 'center',
              }}
            />
          </div>
        </div>
        <button
          onClick={save}
          style={{
            width: '100%',
            padding: '13px',
            background: ACCENT,
            color: 'white',
            border: 'none',
            borderRadius: 12,
            fontSize: 15,
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          Сохранить замер
        </button>
      </div>

      {chartData.length > 1 && (
        <div
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 18,
            padding: '18px 8px',
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontSize: 13,
              color: 'rgba(255,255,255,0.4)',
              textTransform: 'uppercase',
              letterSpacing: 1,
              marginBottom: 12,
              paddingLeft: 10,
            }}
          >
            График веса
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.3)' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.3)' }}
                axisLine={false}
                tickLine={false}
                domain={['auto', 'auto']}
                width={32}
              />
              <Tooltip contentStyle={{ background: '#111', border: `1px solid ${ACCENT}`, borderRadius: 8, fontSize: 13 }} />
              <Line type="monotone" dataKey="кг" stroke={ACCENT} strokeWidth={2.5} dot={{ fill: ACCENT, r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {prList.length > 0 && (
        <>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>
            Личные рекорды 🏆
          </div>
          {prList.map((pr, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 14px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 12,
                marginBottom: 8,
              }}
            >
              <div>
                <div style={{ fontSize: 15, color: 'white', fontWeight: 600 }}>{pr.ex.name}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>{pr.ex.muscles}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: ACCENT }}>{pr.weight} кг</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>× {pr.reps} повт.</div>
              </div>
            </div>
          ))}
        </>
      )}

      {prList.length === 0 && measurements.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: 'rgba(255,255,255,0.2)', fontSize: 15 }}>
          Начни тренироваться,<br />чтобы увидеть прогресс 💪
        </div>
      )}
    </div>
  )
}

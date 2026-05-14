import { useMemo, useState } from 'react'
import type { SleepLog } from '../../../app/model/types'
import { ACCENT } from '../../../shared/const/theme'

export function SleepPage({
  sleepLogs,
  saveSleepLogs,
  today,
}: {
  sleepLogs: SleepLog[]
  saveSleepLogs: (v: SleepLog[]) => void
  today: string
}) {
  const [hours, setHours] = useState('8')
  const [quality, setQuality] = useState(4)
  const [energy, setEnergy] = useState(4)
  const todayLog = sleepLogs.find((s) => s.date === today)

  const save = () => {
    const log: SleepLog = { id: String(Date.now()), date: today, hours: parseFloat(hours), quality, energy }
    saveSleepLogs([...sleepLogs.filter((s) => s.date !== today), log])
  }

  const recent = useMemo(() => sleepLogs.slice(-7), [sleepLogs])
  const avg = useMemo(() => {
    if (!recent.length) return null
    return (recent.reduce((a, b) => a + b.hours, 0) / recent.length).toFixed(1)
  }, [recent])

  const sc = (h: number) => (h >= 7.5 ? '#4CAF50' : h >= 6 ? '#FF9800' : '#F44336')

  return (
    <div style={{ padding: '24px 16px' }}>
      <div style={{ fontSize: 22, fontWeight: 900, color: 'white', marginBottom: 4 }}>Сон 😴</div>
      <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', marginBottom: 20 }}>Без сна нет роста мышц</div>

      {avg && (
        <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
          <div
            style={{
              flex: 1,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 16,
              padding: '16px 12px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 900, color: sc(parseFloat(avg)) }}>{avg}ч</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>
              Среднее · 7 дней
            </div>
          </div>
          <div
            style={{
              flex: 1,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 16,
              padding: '16px 12px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 900, color: parseFloat(avg) >= 7 ? '#4CAF50' : ACCENT }}>
              {parseFloat(avg) >= 7 ? '✓' : '!'}
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>
              {parseFloat(avg) >= 7 ? 'Хорошо' : 'Надо больше'}
            </div>
          </div>
        </div>
      )}

      <div
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 18,
          padding: 20,
          marginBottom: 20,
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.6)', marginBottom: 16 }}>
          {todayLog ? '✓ Уже записано — обновить?' : 'Записать сон'}
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Часов сна</span>
            <span style={{ fontSize: 20, fontWeight: 900, color: sc(parseFloat(hours)) }}>{hours}ч</span>
          </div>
          <input type="range" min="3" max="12" step="0.5" value={hours} onChange={(e) => setHours(e.target.value)} style={{ width: '100%', accentColor: ACCENT }} />
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginBottom: 8 }}>Качество сна</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setQuality(n)}
                style={{
                  flex: 1,
                  padding: 8,
                  borderRadius: 10,
                  border: `1px solid ${quality >= n ? `${ACCENT}66` : 'rgba(255,255,255,0.1)'}`,
                  background: quality >= n ? `${ACCENT}22` : 'transparent',
                  color: quality >= n ? ACCENT : 'rgba(255,255,255,0.2)',
                  fontSize: 18,
                  cursor: 'pointer',
                }}
              >
                ⭐
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>Энергия с утра</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>{energy}/5</span>
          </div>
          <input type="range" min="1" max="5" value={energy} onChange={(e) => setEnergy(parseInt(e.target.value, 10))} style={{ width: '100%', accentColor: '#4CAF50' }} />
        </div>

        <button
          onClick={save}
          style={{
            width: '100%',
            padding: '14px',
            background: ACCENT,
            color: 'white',
            border: 'none',
            borderRadius: 13,
            fontSize: 16,
            fontWeight: 900,
            cursor: 'pointer',
          }}
        >
          Сохранить
        </button>
      </div>

      {[...sleepLogs].reverse().slice(0, 7).map((log) => (
        <div
          key={log.id}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '11px 14px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 12,
            marginBottom: 8,
          }}
        >
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>{log.date.slice(5)}</span>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <span style={{ fontSize: 18, fontWeight: 900, color: sc(log.hours) }}>{log.hours}ч</span>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.25)' }}>{'⭐'.repeat(log.quality)}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

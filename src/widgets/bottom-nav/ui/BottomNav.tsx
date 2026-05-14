import type { TabKey } from '../../../app/model/types'

const ACCENT = '#FF5722'

export function BottomNav({ tab, setTab }: { tab: TabKey; setTab: (t: TabKey) => void }) {
  const tabs: Array<{ key: TabKey; emoji: string; label: string }> = [
    { key: 'dashboard', emoji: '🏠', label: 'Главная' },
    { key: 'nutrition', emoji: '🍽️', label: 'Питание' },
    { key: 'workout', emoji: '🏋️', label: 'Зал' },
    { key: 'progress', emoji: '📈', label: 'Прогресс' },
    { key: 'sleep', emoji: '😴', label: 'Сон' },
  ]

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 480,
        background: 'rgba(8,8,8,0.96)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        display: 'flex',
        zIndex: 100,
      }}
    >
      {tabs.map((t) => (
        <button
          key={t.key}
          onClick={() => setTab(t.key)}
          style={{
            flex: 1,
            padding: '10px 4px 14px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
            position: 'relative',
          }}
        >
          {tab === t.key && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 24,
                height: 2,
                background: ACCENT,
                borderRadius: 2,
              }}
            />
          )}
          <span style={{ fontSize: 22 }}>{t.emoji}</span>
          <span
            style={{
              fontSize: 10,
              color: tab === t.key ? ACCENT : 'rgba(255,255,255,0.3)',
              fontWeight: tab === t.key ? 700 : 400,
              letterSpacing: 0.5,
            }}
          >
            {t.label}
          </span>
        </button>
      ))}
    </div>
  )
}

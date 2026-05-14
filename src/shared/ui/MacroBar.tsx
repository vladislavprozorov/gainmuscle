export function MacroBar({
  label,
  value,
  max,
  color,
}: {
  label: string
  value: number
  max: number
  color: string
}) {
  return (
    <div style={{ marginBottom: 9 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 12 }}>
        <span
          style={{
            color: 'rgba(255,255,255,0.45)',
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}
        >
          {label}
        </span>
        <span style={{ color: 'white', fontWeight: 600 }}>
          {Math.round(value)}
          <span style={{ color: 'rgba(255,255,255,0.3)', fontWeight: 400 }}>/{max}</span>
        </span>
      </div>
      <div style={{ height: 5, background: 'rgba(255,255,255,0.07)', borderRadius: 3, overflow: 'hidden' }}>
        <div
          style={{
            height: '100%',
            width: `${Math.min((value / max) * 100, 100)}%`,
            background: color,
            borderRadius: 3,
            transition: 'width .4s ease',
          }}
        />
      </div>
    </div>
  )
}

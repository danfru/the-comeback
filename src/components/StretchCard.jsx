import { iconMap } from './icons/ExerciseIcons.jsx'

export default function StretchCard({ stretch, color, cardBg }) {
  const Icon = iconMap[stretch.icon] || iconMap['stretch']

  return (
    <div style={{
      background: cardBg,
      borderRadius: 10,
      border: '1px solid var(--light)',
      overflow: 'hidden',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* accent strip */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0,
        width: 3, background: color, borderRadius: '10px 0 0 10px',
      }} />

      <div style={{ padding: '14px 14px 14px 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* mini icon */}
          <div style={{
            width: 48, height: 48, borderRadius: 8, flexShrink: 0,
            background: `${color}18`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ width: 32, height: 32 }}>
              <Icon color={color} />
            </div>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
              <span style={{
                fontSize: 14, fontWeight: 700, color: 'var(--ink)',
                letterSpacing: '-0.01em', lineHeight: 1.2,
              }}>
                {stretch.name}
              </span>
              <span style={{
                fontSize: 11, fontWeight: 700,
                color: color, whiteSpace: 'nowrap', flexShrink: 0,
              }}>
                {stretch.duration}
              </span>
            </div>
          </div>
        </div>
        <p style={{
          fontSize: 12.5, color: 'var(--stone)',
          lineHeight: 1.5, margin: 0,
        }}>
          {stretch.howTo}
        </p>
      </div>
    </div>
  )
}

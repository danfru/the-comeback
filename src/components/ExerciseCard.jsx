import { iconMap } from './icons/ExerciseIcons.jsx'
import CheckboxRow from './CheckboxRow.jsx'

export default function ExerciseCard({ exercise, exIdx, dayNum, isChecked, onToggle, color, cardBg }) {
  const Icon = iconMap[exercise.icon] || iconMap['stretch']
  const setsNum = (() => {
    if (!exercise.sets || exercise.sets === '—') return 1
    const n = parseInt(exercise.sets)
    return isNaN(n) ? 1 : n
  })()

  return (
    <div style={{
      background: cardBg,
      borderRadius: 10,
      border: '1px solid var(--light)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* 3px left accent strip */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0,
        width: 3, background: color, borderRadius: '10px 0 0 10px',
      }} />

      <div style={{ display: 'flex', gap: 14, padding: '16px 16px 14px 20px' }}>
        {/* Icon box */}
        <div style={{
          width: 64, height: 64, borderRadius: 8, flexShrink: 0,
          background: `${color}18`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ width: 40, height: 40 }}>
            <Icon color={color} />
          </div>
        </div>

        {/* Center content */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
            <span style={{
              fontSize: 16, fontWeight: 700, color: 'var(--ink)',
              letterSpacing: '-0.01em', lineHeight: 1.2,
            }}>
              {exercise.name}
            </span>
            {/* Sets / Reps pills */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flexShrink: 0 }}>
              <span style={{
                fontSize: 11, fontWeight: 700,
                border: `1px solid ${color}`, borderRadius: 5,
                padding: '3px 8px', color: color,
                whiteSpace: 'nowrap',
              }}>
                {exercise.sets}
              </span>
              <span style={{
                fontSize: 11, fontWeight: 600,
                border: `1px solid ${color}`, borderRadius: 5,
                padding: '3px 8px', color: color,
                whiteSpace: 'nowrap',
              }}>
                {exercise.reps}
              </span>
            </div>
          </div>

          <CheckboxRow
            count={setsNum}
            dayNum={dayNum}
            exIdx={exIdx}
            isChecked={(setIdx) => isChecked(exIdx, setIdx)}
            onToggle={(setIdx) => onToggle(exIdx, setIdx)}
            color={color}
          />

          <p style={{
            fontSize: 13, color: 'var(--stone)',
            lineHeight: 1.55, margin: 0,
          }}>
            {exercise.howTo}
          </p>
        </div>
      </div>
    </div>
  )
}

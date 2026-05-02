import { useNavigate } from 'react-router-dom'
import { WEEK_COLORS } from '../data/workouts.js'

export default function DayChip({ day, week, isComplete, isCurrent }) {
  const navigate = useNavigate()
  const color = WEEK_COLORS[week] || '#1A1814'

  return (
    <button
      onClick={() => navigate(`/day/${day}`)}
      style={{
        width: 72, height: 72,
        borderRadius: 10,
        background: isComplete ? color : isCurrent ? 'var(--paper)' : 'var(--paper)',
        border: isCurrent ? `2px solid ${color}` : '1px solid var(--light)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        position: 'relative',
        cursor: 'pointer',
        flexShrink: 0,
        transition: 'transform 0.1s ease',
      }}
      onMouseDown={e => e.currentTarget.style.transform = 'scale(0.95)'}
      onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
      onTouchStart={e => e.currentTarget.style.transform = 'scale(0.95)'}
      onTouchEnd={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      {isComplete ? (
        <>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.85)', fontWeight: 600, marginTop: 2 }}>
            {day}
          </span>
        </>
      ) : (
        <>
          <span style={{
            fontSize: 22, fontWeight: 700,
            color: isCurrent ? color : 'var(--ink)',
            letterSpacing: '-0.02em', lineHeight: 1,
          }}>
            {day}
          </span>
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: color, marginTop: 4,
          }} />
        </>
      )}
    </button>
  )
}

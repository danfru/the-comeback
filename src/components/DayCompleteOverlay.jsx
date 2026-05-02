import { useEffect } from 'react'
import { triggerDayComplete } from '../utils/burst.js'

const LINES = [
  'DAY COMPLETE', 'CRUSHED IT', 'YOU SHOWED UP', 'DONE.',
  'THAT WAS REAL', "DIDN'T SKIP", 'EARNED.', 'NEXT LEVEL',
]

export default function DayCompleteOverlay({ day, color, weekName, onDismiss }) {
  const headline = LINES[day % LINES.length]

  useEffect(() => {
    triggerDayComplete(color)
    const t = setTimeout(onDismiss, 4200)
    return () => clearTimeout(t)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      onClick={onDismiss}
      style={{
        position: 'fixed', inset: 0, zIndex: 9990,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        background: 'rgba(26,24,20,0.72)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        animation: 'overlay-in 250ms ease-out forwards',
        cursor: 'pointer',
      }}
    >
      {/* Card */}
      <div
        style={{
          background: 'var(--cream)',
          borderRadius: 20,
          padding: '44px 48px',
          textAlign: 'center',
          maxWidth: 480,
          width: '90%',
          animation: 'text-pop 500ms cubic-bezier(0.34,1.56,0.64,1) forwards',
          position: 'relative',
          overflow: 'hidden',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Color strip at top */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 6,
          background: color,
        }} />

        {/* Day number */}
        <div style={{
          fontSize: 13, fontWeight: 700, letterSpacing: '0.1em',
          textTransform: 'uppercase', color: color, marginBottom: 8,
          animation: 'bounce-up 500ms cubic-bezier(0.34,1.56,0.64,1) 120ms both',
        }}>
          Day {day} — {weekName}
        </div>

        {/* Big headline */}
        <div style={{
          fontSize: 52, fontWeight: 800, letterSpacing: '-0.04em',
          color: 'var(--ink)', lineHeight: 0.95,
          animation: 'celebrate-shake 700ms ease-out 300ms both',
        }}>
          {headline}
        </div>

        {/* Checkmark */}
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          background: color, margin: '24px auto 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'bounce-up 600ms cubic-bezier(0.34,1.56,0.64,1) 200ms both',
        }}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <div style={{
          fontSize: 14, color: 'var(--stone)',
          animation: 'bounce-up 500ms ease-out 400ms both',
        }}>
          All sets complete. Come back tomorrow.
        </div>

        <button
          onClick={onDismiss}
          style={{
            marginTop: 24, padding: '10px 28px',
            background: color, color: '#fff',
            border: 'none', borderRadius: 8,
            fontSize: 13, fontWeight: 700,
            letterSpacing: '0.06em', textTransform: 'uppercase',
            cursor: 'pointer', minHeight: 44,
            animation: 'bounce-up 500ms ease-out 500ms both',
          }}
        >
          Close
        </button>
      </div>
    </div>
  )
}

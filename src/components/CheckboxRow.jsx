import { useState, useRef } from 'react'
import { triggerShockwave } from '../utils/burst.js'

export default function CheckboxRow({ count, dayNum, exIdx, isChecked, onToggle, color }) {
  const [animating, setAnimating] = useState(null)
  const btnRefs = useRef([])

  const handleToggle = (setIdx) => {
    const willCheck = !isChecked(setIdx)
    if (willCheck && btnRefs.current[setIdx]) {
      triggerShockwave(btnRefs.current[setIdx], color)
    }
    setAnimating(setIdx)
    setTimeout(() => setAnimating(null), 420)
    onToggle(setIdx)
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
      <span style={{
        fontSize: 10, fontWeight: 700,
        letterSpacing: '0.07em', textTransform: 'uppercase',
        color: 'var(--pebble)', marginRight: 2,
      }}>
        Sets Completed:
      </span>
      {Array.from({ length: count }, (_, i) => {
        const checked = isChecked(i)
        const isAnim = animating === i && checked
        return (
          <button
            key={i}
            ref={el => btnRefs.current[i] = el}
            onClick={() => handleToggle(i)}
            style={{
              width: 32, height: 32,
              borderRadius: 7,
              border: checked ? 'none' : `2px solid ${color}`,
              background: checked ? color : '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
              transition: 'background 0.15s ease, border-color 0.15s ease',
              animation: isAnim ? 'spring-in 380ms cubic-bezier(0.34,1.56,0.64,1)' : 'none',
              position: 'relative',
              zIndex: 1,
            }}
          >
            {checked && (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>
        )
      })}
    </div>
  )
}

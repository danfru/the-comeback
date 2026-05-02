import { useParams, useNavigate } from 'react-router-dom'
import { useRef, useEffect, useState } from 'react'
import { workouts, WEEK_COLORS } from '../data/workouts.js'
import { useWorkoutProgress } from '../hooks/useWorkoutProgress.js'
import ExerciseCard from '../components/ExerciseCard.jsx'
import StretchCard from '../components/StretchCard.jsx'
import DayCompleteOverlay from '../components/DayCompleteOverlay.jsx'

function SectionLabel({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0 12px' }}>
      <span style={{
        fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
        textTransform: 'uppercase', color: 'var(--stone)', flexShrink: 0,
      }}>
        {children}
      </span>
      <div style={{ flex: 1, height: 1, background: 'var(--light)' }} />
    </div>
  )
}

function WorkoutHeader({ workout, day, color, pct, checkedSets, totalSets, setsData }) {
  // Animate bar from 0 → real value on day load
  const [barPct, setBarPct] = useState(0)
  const prevDayRef = useRef(day)

  useEffect(() => {
    if (prevDayRef.current !== day) {
      prevDayRef.current = day
      setBarPct(0)
    }
    const t = setTimeout(() => setBarPct(pct), 60)
    return () => clearTimeout(t)
  }, [day, pct])

  const isDone = pct === 100

  return (
    <div style={{
      background: 'var(--paper)',
      borderBottom: '2px solid var(--light)',
      flexShrink: 0,
    }}>
      {/* Top accent strip */}
      <div style={{
        background: color,
        padding: '0 24px',
        height: 44,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{
          fontSize: 11, fontWeight: 700, letterSpacing: '0.09em',
          color: 'rgba(255,255,255,0.9)', textTransform: 'uppercase',
        }}>
          Week {workout.week} — {workout.weekName} · {workout.type}
        </span>
        <span style={{
          fontSize: 11, fontWeight: 700, letterSpacing: '0.07em',
          color: 'rgba(255,255,255,0.75)', textTransform: 'uppercase',
        }}>
          Day {day} of 30
        </span>
      </div>

      {/* Progress section */}
      <div style={{
        display: 'flex', alignItems: 'center',
        gap: 20, padding: '14px 24px 16px',
      }}>

        {/* Giant percentage */}
        <div style={{
          flexShrink: 0, minWidth: 110, display: 'flex',
          flexDirection: 'column', alignItems: 'flex-start',
        }}>
          <div
            key={`${day}-${pct}`}
            style={{
              fontSize: 64, fontWeight: 800,
              letterSpacing: '-0.05em', lineHeight: 0.9,
              color: isDone ? color : pct > 0 ? color : 'var(--light)',
              transition: 'color 0.4s ease',
              animation: pct > 0 ? 'pct-slam 350ms cubic-bezier(0.34,1.4,0.64,1) both' : 'none',
            }}
          >
            {pct}%
          </div>
          <div style={{
            fontSize: 11, fontWeight: 700, letterSpacing: '0.07em',
            textTransform: 'uppercase', color: 'var(--stone)', marginTop: 4,
          }}>
            {isDone ? '✓ Complete' : `${checkedSets} / ${totalSets} sets`}
          </div>
        </div>

        {/* Bar area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {/* Focus title */}
          <div style={{
            fontSize: 14, fontWeight: 700, color: 'var(--ink2)',
            letterSpacing: '-0.01em', lineHeight: 1.2,
          }}>
            {workout.focusTitle}
          </div>

          {/* THE SEGMENTED BAR */}
          <div style={{
            height: 20,
            background: 'var(--light)',
            borderRadius: 10,
            overflow: 'hidden',
            display: 'flex',
            gap: 2,
            padding: 2,
            boxSizing: 'border-box',
            animation: isDone
              ? `bar-pulse 1.2s ease-in-out 3`
              : 'none',
            '--pulse-color': color + '55',
          }}>
            {setsData.map((seg, i) => {
              const segWidth = (seg.total / totalSets) * 100
              const segFillPct = seg.total > 0 ? (seg.done / seg.total) * 100 : 0
              // Clamp fill to barPct contribution
              const cumulativeBefore = setsData.slice(0, i).reduce((a, b) => a + b.total, 0)
              const cumulativeAfter = cumulativeBefore + seg.total
              const barFillSets = (barPct / 100) * totalSets
              const segFill = Math.max(0, Math.min(seg.total, barFillSets - cumulativeBefore)) / seg.total * 100
              const isSegDone = seg.done === seg.total && seg.total > 0
              return (
                <div
                  key={i}
                  style={{
                    flex: `0 0 calc(${segWidth}% - 2px)`,
                    height: '100%',
                    borderRadius: 7,
                    background: 'var(--card-a)',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  {/* Fill */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    width: `${segFill}%`,
                    background: isSegDone
                      ? `linear-gradient(90deg, ${color}, ${color}CC)`
                      : `linear-gradient(90deg, ${color}BB, ${color}88)`,
                    borderRadius: 7,
                    transition: 'width 0.55s cubic-bezier(0.34,1.2,0.64,1)',
                    animation: isSegDone ? 'segment-flash 400ms ease-out' : 'none',
                  }} />
                  {/* Shine overlay */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 60%)',
                    pointerEvents: 'none', borderRadius: 7,
                  }} />
                </div>
              )
            })}
          </div>

          {/* Exercise name labels under segments */}
          <div style={{
            display: 'flex', gap: 2,
          }}>
            {setsData.map((seg, i) => {
              const ex = workout.exercises[i]
              const segWidth = (seg.total / totalSets) * 100
              const done = seg.done === seg.total && seg.total > 0
              return (
                <div
                  key={i}
                  style={{
                    flex: `0 0 calc(${segWidth}% - 2px)`,
                    overflow: 'hidden',
                  }}
                >
                  <div style={{
                    fontSize: 9, fontWeight: done ? 700 : 500,
                    color: done ? color : 'var(--pebble)',
                    textTransform: 'uppercase', letterSpacing: '0.03em',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    transition: 'color 0.3s ease',
                  }}>
                    {ex.name.split(' ')[0]}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function DayScreen() {
  const { dayNum } = useParams()
  const navigate = useNavigate()
  const day = parseInt(dayNum)
  const workout = workouts.find(w => w.day === day)
  const rightPanelRef = useRef(null)
  const touchStartX = useRef(null)
  const [showComplete, setShowComplete] = useState(false)
  const wasCompleteRef = useRef(null)

  const {
    isSetChecked,
    toggleSet,
    isDayComplete,
    getDayDate,
    setDayDate,
  } = useWorkoutProgress()

  useEffect(() => {
    if (rightPanelRef.current) rightPanelRef.current.scrollTop = 0
    wasCompleteRef.current = null
    setShowComplete(false)
  }, [day])

  if (!workout) {
    return (
      <div style={{ padding: 40, color: 'var(--stone)' }}>
        Day not found.{' '}
        <button onClick={() => navigate('/')} style={{ color: 'var(--week-1)', background: 'none', border: 'none', cursor: 'pointer' }}>
          Go home
        </button>
      </div>
    )
  }

  const color = WEEK_COLORS[workout.week] || '#1A1814'
  const dayDate = getDayDate(day)

  // Compute per-exercise set progress
  const setsData = workout.exercises.map((ex, exIdx) => {
    const total = Math.max(parseInt(ex.sets) || 1, 1)
    let done = 0
    for (let s = 0; s < total; s++) {
      if (isSetChecked(day, exIdx, s)) done++
    }
    return { total, done }
  })
  const totalSets = setsData.reduce((a, b) => a + b.total, 0)
  const checkedSets = setsData.reduce((a, b) => a + b.done, 0)
  const pct = totalSets > 0 ? Math.round((checkedSets / totalSets) * 100) : 0

  const complete = isDayComplete(day)

  // Detect workout just completed
  const handleToggle = (eIdx, sIdx) => {
    const wasDone = isDayComplete(day)
    toggleSet(day, eIdx, sIdx)
    if (!wasDone) {
      setTimeout(() => {
        if (isDayComplete(day)) {
          wasCompleteRef.current = true
          setShowComplete(true)
        }
      }, 30)
    }
  }

  const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(dx) < 60) return
    if (dx > 0 && day > 1) navigate(`/day/${day - 1}`)
    else if (dx < 0 && day < 30) navigate(`/day/${day + 1}`)
  }

  const cardColors = ['var(--card-a)', 'var(--card-b)']

  return (
    <div
      style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--cream)' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {showComplete && (
        <DayCompleteOverlay
          day={day}
          color={color}
          weekName={workout.weekName}
          onDismiss={() => setShowComplete(false)}
        />
      )}

      {/* ── FULL-WIDTH PROGRESS HEADER ── */}
      <WorkoutHeader
        workout={workout}
        day={day}
        color={color}
        pct={pct}
        checkedSets={checkedSets}
        totalSets={totalSets}
        setsData={setsData}
      />

      {/* ── TWO-COLUMN BODY ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* LEFT PANEL */}
        <div style={{
          width: '35%', minWidth: 250, maxWidth: 320,
          flexShrink: 0,
          background: 'var(--paper)',
          borderRight: '1px solid var(--light)',
          display: 'flex', flexDirection: 'column',
          overflow: 'hidden',
        }}>
          <div style={{ flex: 1, overflowY: 'auto', padding: '22px 20px' }}>
            {/* Day number */}
            <div style={{
              fontSize: 52, fontWeight: 800,
              color: complete ? color : 'var(--ink)',
              letterSpacing: '-0.04em', lineHeight: 1,
              transition: 'color 0.3s ease',
              marginBottom: 4,
            }}>
              Day {String(day).padStart(2, '0')}
            </div>

            {/* Date input */}
            <div style={{ marginTop: 14, marginBottom: 16 }}>
              <label style={{
                fontSize: 10, fontWeight: 700, letterSpacing: '0.07em',
                textTransform: 'uppercase', color: 'var(--stone)',
                display: 'block', marginBottom: 5,
              }}>
                Date
              </label>
              <input
                type="date"
                value={dayDate}
                onChange={e => setDayDate(day, e.target.value)}
                style={{
                  width: '100%', padding: '8px 10px',
                  background: 'var(--cream)', border: '1px solid var(--light)',
                  borderRadius: 6, fontSize: 13, color: 'var(--ink)',
                  outline: 'none', boxSizing: 'border-box',
                }}
              />
            </div>

            <div style={{ height: 1, background: 'var(--light)', margin: '2px 0 16px' }} />

            <p style={{ fontSize: 13.5, color: 'var(--stone)', lineHeight: 1.65, margin: '0 0 16px' }}>
              {workout.blurb}
            </p>

            <div style={{ background: `${color}12`, borderRadius: 8, padding: '10px 12px' }}>
              <div style={{
                fontSize: 10, fontWeight: 700, letterSpacing: '0.08em',
                textTransform: 'uppercase', color: color, marginBottom: 4,
              }}>
                Target Muscles:
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--ink2)', fontWeight: 500, lineHeight: 1.5 }}>
                {workout.targets}
              </div>
            </div>
          </div>

          {/* Bottom nav */}
          <div style={{
            borderTop: '1px solid var(--light)',
            padding: '12px 20px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'var(--paper)', flexShrink: 0,
          }}>
            <button
              onClick={() => day > 1 && navigate(`/day/${day - 1}`)}
              disabled={day <= 1}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                background: 'none', border: 'none',
                cursor: day > 1 ? 'pointer' : 'not-allowed',
                color: day > 1 ? 'var(--ink)' : 'var(--pebble)',
                fontSize: 13, fontWeight: 600, padding: '6px 8px',
                borderRadius: 6, minHeight: 44,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Prev
            </button>
            <span style={{ fontSize: 12, color: 'var(--stone)', fontWeight: 600 }}>
              Day {day} of 30
            </span>
            <button
              onClick={() => day < 30 && navigate(`/day/${day + 1}`)}
              disabled={day >= 30}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                background: 'none', border: 'none',
                cursor: day < 30 ? 'pointer' : 'not-allowed',
                color: day < 30 ? 'var(--ink)' : 'var(--pebble)',
                fontSize: 13, fontWeight: 600, padding: '6px 8px',
                borderRadius: 6, minHeight: 44,
              }}
            >
              Next
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div
          ref={rightPanelRef}
          style={{ flex: 1, overflowY: 'auto', padding: '20px 24px 32px' }}
        >
          <SectionLabel>Workout</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {workout.exercises.map((exercise, exIdx) => (
              <ExerciseCard
                key={exIdx}
                exercise={exercise}
                exIdx={exIdx}
                dayNum={day}
                isChecked={(eIdx, sIdx) => isSetChecked(day, eIdx, sIdx)}
                onToggle={handleToggle}
                color={color}
                cardBg={cardColors[exIdx % 2]}
              />
            ))}
          </div>

          <SectionLabel>Stretches &amp; Recovery</SectionLabel>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 10,
          }}>
            {workout.stretches.map((stretch, i) => (
              <StretchCard
                key={i}
                stretch={stretch}
                color={color}
                cardBg={cardColors[i % 2]}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

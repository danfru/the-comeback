import { workouts, WEEK_COLORS, WEEK_NAMES } from '../data/workouts.js'
import { useWorkoutProgress } from '../hooks/useWorkoutProgress.js'
import ProgressRing from '../components/ProgressRing.jsx'
import StatCard from '../components/StatCard.jsx'

const WEEKS = [
  { week: 1, days: [1, 2, 3, 4, 5, 6, 7] },
  { week: 2, days: [8, 9, 10, 11, 12, 13, 14] },
  { week: 3, days: [15, 16, 17, 18, 19, 20, 21] },
  { week: 4, days: [22, 23, 24, 25, 26, 27, 28] },
  { week: 5, days: [29, 30] },
]

export default function ProgressScreen() {
  const {
    isDayComplete,
    getCompletedDays,
    getTotalSetsLogged,
    getTotalExercisesCompleted,
    getCurrentStreak,
    resetProgress,
  } = useWorkoutProgress()

  const completedDays = getCompletedDays()
  const totalComplete = completedDays.length
  const pct = Math.round((totalComplete / 30) * 100)
  const streak = getCurrentStreak()
  const setsLogged = getTotalSetsLogged()
  const exercisesComplete = getTotalExercisesCompleted()

  const handleReset = () => {
    if (window.confirm('Reset all progress? This cannot be undone.')) {
      resetProgress()
    }
  }

  return (
    <div style={{
      height: '100%', overflowY: 'auto',
      background: 'var(--cream)',
      padding: '32px 32px 40px',
    }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        {/* Header */}
        <h1 style={{
          fontSize: 28, fontWeight: 800, color: 'var(--ink)',
          letterSpacing: '-0.03em', margin: '0 0 28px',
        }}>
          Progress
        </h1>

        {/* Big ring + stats */}
        <div style={{ display: 'flex', gap: 28, alignItems: 'center', flexWrap: 'wrap', marginBottom: 28 }}>
          <ProgressRing percent={pct} size={140} strokeWidth={8} color="var(--week-1)">
            <span style={{ fontSize: 28, fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.03em' }}>
              {pct}%
            </span>
            <span style={{ fontSize: 11, color: 'var(--stone)', fontWeight: 600 }}>complete</span>
          </ProgressRing>

          <div style={{ flex: 1, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <StatCard label="Days Done" value={totalComplete} accent="var(--week-1)" />
            <StatCard label="Streak" value={streak} accent="var(--week-2)" />
            <StatCard label="Exercises" value={exercisesComplete} accent="var(--week-3)" />
            <StatCard label="Sets Logged" value={setsLogged} accent="var(--week-4)" />
          </div>
        </div>

        {/* Week breakdown */}
        <div style={{
          background: 'var(--paper)',
          border: '1px solid var(--light)',
          borderRadius: 10, overflow: 'hidden',
          marginBottom: 28,
        }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--light)' }}>
            <span style={{
              fontSize: 11, fontWeight: 700, letterSpacing: '0.07em',
              textTransform: 'uppercase', color: 'var(--stone)',
            }}>
              Week Breakdown
            </span>
          </div>
          {WEEKS.map(({ week, days }) => {
            const color = WEEK_COLORS[week]
            const weekComplete = days.filter(d => isDayComplete(d)).length
            const weekPct = Math.round((weekComplete / days.length) * 100)
            const status = weekComplete === days.length
              ? 'Complete'
              : weekComplete > 0
                ? 'In Progress'
                : 'Not Started'

            return (
              <div key={week} style={{
                display: 'flex', alignItems: 'center',
                padding: '14px 20px',
                borderBottom: '1px solid var(--light)',
                gap: 16,
              }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: color, flexShrink: 0,
                }} />
                <div style={{ width: 100, flexShrink: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)' }}>Week {week}</div>
                  <div style={{ fontSize: 11, color: 'var(--stone)' }}>{WEEK_NAMES[week]}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ height: 5, background: 'var(--light)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', background: color,
                      width: `${weekPct}%`, borderRadius: 3,
                      transition: 'width 0.4s ease',
                    }} />
                  </div>
                </div>
                <div style={{ fontSize: 12, color: 'var(--stone)', width: 60, textAlign: 'right', flexShrink: 0 }}>
                  {weekComplete}/{days.length}
                </div>
                <span style={{
                  fontSize: 11, fontWeight: 700,
                  padding: '3px 8px', borderRadius: 5,
                  background: weekComplete === days.length ? `${color}20` : 'var(--card-a)',
                  color: weekComplete === days.length ? color : 'var(--stone)',
                  flexShrink: 0, minWidth: 80, textAlign: 'center',
                }}>
                  {status}
                </span>
              </div>
            )
          })}
        </div>

        {/* 30-day calendar grid */}
        <div style={{
          background: 'var(--paper)',
          border: '1px solid var(--light)',
          borderRadius: 10, overflow: 'hidden',
          marginBottom: 28,
        }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--light)' }}>
            <span style={{
              fontSize: 11, fontWeight: 700, letterSpacing: '0.07em',
              textTransform: 'uppercase', color: 'var(--stone)',
            }}>
              The Comeback — 30-Day Calendar
            </span>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(10, 1fr)',
            gap: 8, padding: 20,
          }}>
            {workouts.map(w => {
              const done = isDayComplete(w.day)
              const color = WEEK_COLORS[w.week]
              return (
                <div
                  key={w.day}
                  style={{
                    aspectRatio: '1',
                    borderRadius: 6,
                    background: done ? color : 'var(--card-a)',
                    border: `1px solid ${done ? color : 'var(--light)'}`,
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                    position: 'relative',
                  }}
                >
                  {done ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <span style={{
                      fontSize: 11, fontWeight: 700,
                      color: 'var(--pebble)',
                    }}>
                      {w.day}
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Reset */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={handleReset}
            style={{
              padding: '10px 24px',
              background: 'transparent',
              border: '1px solid var(--light)',
              borderRadius: 8,
              fontSize: 13, fontWeight: 600,
              color: 'var(--stone)', cursor: 'pointer',
              minHeight: 44,
            }}
            onMouseOver={e => {
              e.currentTarget.style.borderColor = '#C0392B'
              e.currentTarget.style.color = '#C0392B'
            }}
            onMouseOut={e => {
              e.currentTarget.style.borderColor = 'var(--light)'
              e.currentTarget.style.color = 'var(--stone)'
            }}
          >
            Reset Progress
          </button>
        </div>
      </div>
    </div>
  )
}

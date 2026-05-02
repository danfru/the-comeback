import { useNavigate } from 'react-router-dom'
import { workouts, WEEK_COLORS, WEEK_NAMES } from '../data/workouts.js'
import { useWorkoutProgress } from '../hooks/useWorkoutProgress.js'
import DayChip from '../components/DayChip.jsx'
import ProgressRing from '../components/ProgressRing.jsx'

const WEEKS = [
  { week: 1, days: [1, 2, 3, 4, 5, 6, 7] },
  { week: 2, days: [8, 9, 10, 11, 12, 13, 14] },
  { week: 3, days: [15, 16, 17, 18, 19, 20, 21] },
  { week: 4, days: [22, 23, 24, 25, 26, 27, 28] },
  { week: 5, days: [29, 30] },
]

function SectionLabel({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
      <span style={{
        fontSize: 11, fontWeight: 700, letterSpacing: '0.07em',
        textTransform: 'uppercase', color: 'var(--stone)', flexShrink: 0,
      }}>
        {children}
      </span>
      <div style={{ flex: 1, height: 1, background: 'var(--light)' }} />
    </div>
  )
}

export default function HomeScreen() {
  const navigate = useNavigate()
  const { isDayComplete, getCompletedDays, getCurrentDay, getStartDate, setStartDate } = useWorkoutProgress()
  const completedDays = getCompletedDays()
  const currentDay = getCurrentDay()
  const totalComplete = completedDays.length
  const pct = Math.round((totalComplete / 30) * 100)
  const startDate = getStartDate()

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      background: 'var(--cream)',
      overflow: 'hidden',
    }}>
      {/* Left Sidebar */}
      <div style={{
        width: 280, flexShrink: 0,
        background: 'var(--paper)',
        borderRight: '1px solid var(--light)',
        display: 'flex', flexDirection: 'column',
        padding: '32px 24px',
        overflowY: 'auto',
      }}>
        {/* App title */}
        <div style={{ marginBottom: 32 }}>
          <div style={{
            fontSize: 11, fontWeight: 700, color: 'var(--stone)',
            letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 4,
          }}>
            The
          </div>
          <div style={{
            fontSize: 38, fontWeight: 800, color: 'var(--ink)',
            letterSpacing: '-0.03em', lineHeight: 0.95,
            textTransform: 'uppercase',
          }}>
            Comeback
          </div>
          <div style={{ fontSize: 12, color: 'var(--pebble)', marginTop: 6 }}>
            6:00 AM · Home Gym Edition
          </div>
        </div>

        {/* Progress ring */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
          <ProgressRing percent={pct} size={72} strokeWidth={5} color="var(--week-1)">
            <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--ink)' }}>{pct}%</span>
          </ProgressRing>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.02em' }}>
              {totalComplete} <span style={{ fontSize: 13, fontWeight: 400, color: 'var(--stone)' }}>/ 30</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--stone)', marginTop: 2 }}>Days complete</div>
          </div>
        </div>

        {/* Start date */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 6 }}>
            Start Date
          </div>
          <input
            type="date"
            value={startDate || ''}
            onChange={e => setStartDate(e.target.value)}
            style={{
              width: '100%', padding: '8px 10px',
              background: 'var(--card-a)', border: '1px solid var(--light)',
              borderRadius: 6, fontSize: 13, color: 'var(--ink)',
              outline: 'none',
            }}
          />
        </div>

        {/* Week legend */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--stone)', marginBottom: 10 }}>
            Weeks
          </div>
          {WEEKS.map(({ week }) => (
            <div key={week} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <div style={{
                width: 10, height: 10, borderRadius: '50%',
                background: WEEK_COLORS[week], flexShrink: 0,
              }} />
              <span style={{ fontSize: 12, color: 'var(--ink2)', fontWeight: 600 }}>
                Week {week}
              </span>
              <span style={{ fontSize: 12, color: 'var(--stone)' }}>
                — {WEEK_NAMES[week]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '32px 32px 24px' }}>
        <div style={{ maxWidth: 820 }}>
          {/* Header */}
          <div style={{ marginBottom: 32 }}>
            <h1 style={{
              fontSize: 28, fontWeight: 800, color: 'var(--ink)',
              letterSpacing: '-0.03em', margin: 0,
            }}>
              30-Day Plan
            </h1>
            <p style={{ fontSize: 14, color: 'var(--stone)', margin: '6px 0 0' }}>
              30 days. No excuses. Select a day to begin.
            </p>
          </div>

          {WEEKS.map(({ week, days }) => {
            const color = WEEK_COLORS[week]
            const weekDays = days.map(d => workouts.find(w => w.day === d))
            const weekComplete = weekDays.filter(w => w && isDayComplete(w.day)).length
            return (
              <div key={week} style={{ marginBottom: 36 }}>
                {/* Week header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                  <div style={{ width: 4, height: 20, background: color, borderRadius: 2, flexShrink: 0 }} />
                  <div>
                    <span style={{
                      fontSize: 13, fontWeight: 800,
                      color: 'var(--ink)', letterSpacing: '-0.01em',
                      textTransform: 'uppercase',
                    }}>
                      Week {week}
                    </span>
                    <span style={{
                      fontSize: 13, color: 'var(--stone)', marginLeft: 8,
                    }}>
                      — {WEEK_NAMES[week]} · Days {days[0]}–{days[days.length - 1]}
                    </span>
                  </div>
                  <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--pebble)' }}>
                    {weekComplete}/{days.length}
                  </div>
                </div>

                {/* Day chips row */}
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {days.map(dayNum => (
                    <DayChip
                      key={dayNum}
                      day={dayNum}
                      week={week}
                      isComplete={isDayComplete(dayNum)}
                      isCurrent={dayNum === currentDay}
                    />
                  ))}
                </div>
              </div>
            )
          })}

          {/* Overall progress bar */}
          <div style={{
            marginTop: 8,
            background: 'var(--paper)',
            border: '1px solid var(--light)',
            borderRadius: 10, padding: '16px 20px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--stone)' }}>
                Overall Progress
              </span>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)' }}>
                {totalComplete} of 30 days complete
              </span>
            </div>
            <div style={{ height: 6, background: 'var(--light)', borderRadius: 3, overflow: 'hidden' }}>
              <div style={{
                height: '100%', background: 'var(--week-1)',
                width: `${pct}%`, borderRadius: 3,
                transition: 'width 0.4s ease',
              }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

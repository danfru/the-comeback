import { useNavigate, useLocation } from 'react-router-dom'
import { useWorkoutProgress } from '../hooks/useWorkoutProgress.js'

function HomeIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? 'var(--ink)' : 'var(--pebble)'} strokeWidth={active ? 2 : 1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
      <path d="M9 21V12h6v9" />
    </svg>
  )
}

function TodayIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? 'var(--ink)' : 'var(--pebble)'} strokeWidth={active ? 2 : 1.6} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15 15" />
    </svg>
  )
}

function ProgressIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? 'var(--ink)' : 'var(--pebble)'} strokeWidth={active ? 2 : 1.6} strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  )
}

export default function BottomTabBar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { getCurrentDay } = useWorkoutProgress()

  const path = location.pathname
  const isHome = path === '/'
  const isToday = path.startsWith('/day/')
  const isProgress = path === '/progress'

  const tabs = [
    { label: 'Home', icon: (a) => <HomeIcon active={a} />, active: isHome, action: () => navigate('/') },
    { label: 'Today', icon: (a) => <TodayIcon active={a} />, active: isToday, action: () => navigate(`/day/${getCurrentDay()}`) },
    { label: 'Progress', icon: (a) => <ProgressIcon active={a} />, active: isProgress, action: () => navigate('/progress') },
  ]

  return (
    <div className="tab-bar" style={{
      background: 'var(--cream)',
      borderTop: '1px solid var(--light)',
      display: 'flex',
      height: 60,
      flexShrink: 0,
    }}>
      {tabs.map(tab => (
        <button
          key={tab.label}
          onClick={tab.action}
          style={{
            flex: 1, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: 3, border: 'none', background: 'transparent',
            cursor: 'pointer', minHeight: 44,
          }}
        >
          {tab.icon(tab.active)}
          <span style={{
            fontSize: 10, fontWeight: tab.active ? 700 : 400,
            color: tab.active ? 'var(--ink)' : 'var(--pebble)',
            letterSpacing: '0.03em',
          }}>
            {tab.label}
          </span>
        </button>
      ))}
    </div>
  )
}

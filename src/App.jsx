import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomeScreen from './screens/HomeScreen.jsx'
import DayScreen from './screens/DayScreen.jsx'
import ProgressScreen from './screens/ProgressScreen.jsx'
import BottomTabBar from './components/BottomTabBar.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout" style={{ background: 'var(--cream)' }}>
        <div className="content-area">
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/day/:dayNum" element={<DayScreen />} />
            <Route path="/progress" element={<ProgressScreen />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <BottomTabBar />
      </div>
    </BrowserRouter>
  )
}

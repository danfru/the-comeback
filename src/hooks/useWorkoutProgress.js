import { useState, useCallback } from 'react'
import { workouts } from '../data/workouts.js'

function getKey(dayNum, exIdx, setIdx) {
  return `workout-progress-day${dayNum}-ex${exIdx}-set${setIdx}`
}

function getDateKey(dayNum) {
  return `workout-date-day${dayNum}`
}

function getStartDateKey() {
  return 'workout-start-date'
}

function readBool(key) {
  try { return localStorage.getItem(key) === 'true' } catch { return false }
}

function writeBool(key, val) {
  try { localStorage.setItem(key, val ? 'true' : 'false') } catch {}
}

export function useWorkoutProgress() {
  const [tick, setTick] = useState(0)
  const refresh = useCallback(() => setTick(t => t + 1), [])

  const toggleSet = useCallback((dayNum, exIdx, setIdx) => {
    const key = getKey(dayNum, exIdx, setIdx)
    const next = !readBool(key)
    writeBool(key, next)
    if (navigator.vibrate) navigator.vibrate(10)
    refresh()
  }, [refresh])

  const isSetChecked = useCallback((dayNum, exIdx, setIdx) => {
    return readBool(getKey(dayNum, exIdx, setIdx))
  }, [tick]) // eslint-disable-line react-hooks/exhaustive-deps

  const getExerciseSetsCount = useCallback((exercise) => {
    const s = exercise.sets
    if (!s || s === '—') return 1
    const n = parseInt(s)
    return isNaN(n) ? 1 : n
  }, [])

  const isDayComplete = useCallback((dayNum) => {
    const workout = workouts.find(w => w.day === dayNum)
    if (!workout) return false
    return workout.exercises.every((ex, exIdx) => {
      const count = getExerciseSetsCount(ex)
      return Array.from({ length: count }, (_, setIdx) =>
        readBool(getKey(dayNum, exIdx, setIdx))
      ).every(Boolean)
    })
  }, [tick, getExerciseSetsCount]) // eslint-disable-line react-hooks/exhaustive-deps

  const getCompletedDays = useCallback(() => {
    return workouts.filter(w => isDayComplete(w.day)).map(w => w.day)
  }, [isDayComplete])

  const getTotalSetsLogged = useCallback(() => {
    let total = 0
    workouts.forEach(workout => {
      workout.exercises.forEach((ex, exIdx) => {
        const count = getExerciseSetsCount(ex)
        for (let s = 0; s < count; s++) {
          if (readBool(getKey(workout.day, exIdx, s))) total++
        }
      })
    })
    return total
  }, [tick, getExerciseSetsCount]) // eslint-disable-line react-hooks/exhaustive-deps

  const getTotalExercisesCompleted = useCallback(() => {
    let total = 0
    workouts.forEach(workout => {
      workout.exercises.forEach((ex, exIdx) => {
        const count = getExerciseSetsCount(ex)
        const allDone = Array.from({ length: count }, (_, s) =>
          readBool(getKey(workout.day, exIdx, s))
        ).every(Boolean)
        if (allDone) total++
      })
    })
    return total
  }, [tick, getExerciseSetsCount]) // eslint-disable-line react-hooks/exhaustive-deps

  const getCurrentStreak = useCallback(() => {
    const completed = new Set(getCompletedDays())
    // Find current streak from last completed day backwards
    let streak = 0
    let day = 30
    while (day >= 1) {
      if (completed.has(day)) { streak++; day-- }
      else break
    }
    return streak
  }, [getCompletedDays])

  const getStartDate = useCallback(() => {
    try { return localStorage.getItem(getStartDateKey()) || null } catch { return null }
  }, [])

  const setStartDate = useCallback((dateStr) => {
    try { localStorage.setItem(getStartDateKey(), dateStr) } catch {}
    refresh()
  }, [refresh])

  const getDayDate = useCallback((dayNum) => {
    try { return localStorage.getItem(getDateKey(dayNum)) || '' } catch { return '' }
  }, [tick]) // eslint-disable-line react-hooks/exhaustive-deps

  const setDayDate = useCallback((dayNum, dateStr) => {
    try { localStorage.setItem(getDateKey(dayNum), dateStr) } catch {}
    refresh()
  }, [refresh])

  const getCurrentDay = useCallback(() => {
    const startDate = getStartDate()
    if (!startDate) return 1
    const start = new Date(startDate)
    const now = new Date()
    const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24))
    const day = diff + 1
    return Math.min(Math.max(day, 1), 30)
  }, [getStartDate])

  const resetProgress = useCallback(() => {
    try {
      const keys = Object.keys(localStorage).filter(k =>
        k.startsWith('workout-progress-') || k.startsWith('workout-date-') || k === getStartDateKey()
      )
      keys.forEach(k => localStorage.removeItem(k))
    } catch {}
    refresh()
  }, [refresh])

  return {
    toggleSet,
    isSetChecked,
    isDayComplete,
    getCompletedDays,
    getTotalSetsLogged,
    getTotalExercisesCompleted,
    getCurrentStreak,
    getStartDate,
    setStartDate,
    getDayDate,
    setDayDate,
    getCurrentDay,
    resetProgress,
    getExerciseSetsCount,
  }
}

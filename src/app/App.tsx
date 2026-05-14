import { useMemo, useState } from 'react'
import { useAppState } from './model/useAppState'
import type { TabKey } from './model/types'
import { FOODS } from '../shared/const/foods'
import { todayStr } from '../shared/lib/date/todayStr'
import { BottomNav } from '../widgets/bottom-nav/ui/BottomNav'
import { DashboardPage } from '../pages/dashboard/ui/DashboardPage'
import { NutritionPage } from '../pages/nutrition/ui/NutritionPage'
import { WorkoutPage } from '../pages/workout/ui/WorkoutPage'
import { ProgressPage } from '../pages/progress/ui/ProgressPage'
import { SleepPage } from '../pages/sleep/ui/SleepPage'

export default function App() {
  const [tab, setTab] = useState<TabKey>('dashboard')
  const { loaded, meals, workouts, measurements, sleepLogs, saveMeals, saveWorkouts, saveMeasurements, saveSleepLogs } =
    useAppState()

  const profile = { name: 'Бро', targetCal: 3200, targetProtein: 180 }
  const today = todayStr()

  const todayMeals = useMemo(() => meals.filter((m) => m.date === today), [meals, today])

  const todayNutrition = useMemo(() => {
    return todayMeals.reduce(
      (acc, meal) => {
        ;(meal.items || []).forEach((item) => {
          const food = FOODS.find((f) => f.id === item.foodId)
          if (!food) return
          const r = item.amount / 100
          acc.cal += food.cal * r
          acc.protein += food.p * r
          acc.carbs += food.c * r
          acc.fat += food.f * r
        })
        return acc
      },
      { cal: 0, protein: 0, carbs: 0, fat: 0 },
    )
  }, [todayMeals])

  if (!loaded) {
    return (
      <div
        style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0a0a0a',
          color: 'rgba(255,255,255,0.3)',
          fontSize: 15,
        }}
      >
        Загрузка...
      </div>
    )
  }

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      <div style={{ maxWidth: 480, margin: '0 auto', position: 'relative' }}>
        <div style={{ paddingBottom: 80 }}>
          {tab === 'dashboard' && (
            <DashboardPage
              nutrition={todayNutrition}
              profile={profile}
              workouts={workouts}
              sleepLogs={sleepLogs}
              setTab={setTab}
            />
          )}
          {tab === 'nutrition' && (
            <NutritionPage
              meals={todayMeals}
              allMeals={meals}
              saveMeals={saveMeals}
              today={today}
              nutrition={todayNutrition}
              profile={profile}
            />
          )}
          {tab === 'workout' && <WorkoutPage workouts={workouts} saveWorkouts={saveWorkouts} today={today} />}
          {tab === 'progress' && (
            <ProgressPage
              measurements={measurements}
              saveMeasurements={saveMeasurements}
              today={today}
              workouts={workouts}
            />
          )}
          {tab === 'sleep' && <SleepPage sleepLogs={sleepLogs} saveSleepLogs={saveSleepLogs} today={today} />}
        </div>

        <BottomNav tab={tab} setTab={setTab} />
      </div>
    </div>
  )
}

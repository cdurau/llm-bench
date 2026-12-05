import { useState } from 'react'
import { useAppData } from './useAppData'
import { BottomNav, type Tab } from './components/BottomNav'
import { TodayScreen } from './components/TodayScreen'
import { WeekScreen } from './components/WeekScreen'
import { SettingsScreen } from './components/SettingsScreen'

export default function App() {
  const data = useAppData()
  const [tab, setTab] = useState<Tab>('heute')

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <div className="mx-auto w-full max-w-md px-5 pb-28 pt-8 sm:pt-12">
        {data.loading ? (
          <p className="pt-16 text-center text-sm text-ink-soft" role="status">
            Wird geladen …
          </p>
        ) : tab === 'heute' ? (
          <TodayScreen data={data} />
        ) : tab === 'woche' ? (
          <WeekScreen data={data} />
        ) : (
          <SettingsScreen data={data} />
        )}
      </div>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  )
}
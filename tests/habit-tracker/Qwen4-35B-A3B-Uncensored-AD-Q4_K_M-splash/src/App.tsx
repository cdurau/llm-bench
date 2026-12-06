import { useState } from 'react'
import { BottomNav, type Tab } from './components/BottomNav'
import { PulseMark } from './components/Icons'
import { useRhythm } from './hooks/useRhythm'
import { SettingsScreen } from './screens/SettingsScreen'
import { TodayScreen } from './screens/TodayScreen'
import { WeekScreen } from './screens/WeekScreen'

export default function App() {
  const rhythm = useRhythm()
  const [tab, setTab] = useState<Tab>('heute')

  if (!rhythm.ready) {
    return (
      <div className="grid min-h-dvh place-items-center bg-canvas">
        <PulseMark className="size-12 text-accent" />
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-canvas">
      <div className="mx-auto w-full max-w-md px-4 pb-32">
        {tab === 'heute' && <TodayScreen rhythm={rhythm} />}
        {tab === 'woche' && <WeekScreen rhythm={rhythm} />}
        {tab === 'einstellungen' && <SettingsScreen rhythm={rhythm} />}
      </div>
      <BottomNav tab={tab} onChange={setTab} />
    </div>
  )
}
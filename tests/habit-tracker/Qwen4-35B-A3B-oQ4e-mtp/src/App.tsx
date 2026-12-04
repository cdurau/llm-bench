import { useState } from 'react'
import { StoreProvider } from './state/store'
import type { Tab } from './types'
import BottomNav from './components/BottomNav'
import TodayScreen from './components/TodayScreen'
import WeekScreen from './components/WeekScreen'
import SettingsScreen from './components/SettingsScreen'

function AppShell() {
  const [tab, setTab] = useState<Tab>('today')

  return (
    <div className="min-h-dvh">
      <main className="mx-auto w-full max-w-md px-5 pt-8 pb-28">
        {tab === 'today' && <TodayScreen />}
        {tab === 'week' && <WeekScreen />}
        {tab === 'settings' && <SettingsScreen />}
      </main>
      <BottomNav tab={tab} onChange={setTab} />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  )
}

import { useState } from 'react'
import { StoreProvider, useStore } from './store'
import type { Tab } from './types'
import { BottomNav } from './components/BottomNav'
import { TodayScreen } from './components/TodayScreen'
import { WeekScreen } from './components/WeekScreen'
import { SettingsScreen } from './components/SettingsScreen'

function Shell() {
  const { ready } = useStore()
  const [tab, setTab] = useState<Tab>('today')

  if (!ready) {
    return (
      <div className="grid min-h-dvh place-items-center text-sm text-muted">Lädt …</div>
    )
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col">
      <main className="flex-1 px-5 pb-28">
        {tab === 'today' ? <TodayScreen /> : null}
        {tab === 'week' ? <WeekScreen /> : null}
        {tab === 'settings' ? <SettingsScreen /> : null}
      </main>
      <BottomNav tab={tab} onChange={setTab} />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  )
}
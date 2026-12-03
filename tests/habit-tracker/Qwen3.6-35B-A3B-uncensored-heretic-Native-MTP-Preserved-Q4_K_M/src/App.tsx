import { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { DataProvider } from './context/DataContext'
import { TodayScreen } from './components/TodayScreen'
import { WeekScreen } from './components/WeekScreen'
import { SettingsScreen } from './components/SettingsScreen'
import { BottomNav } from './components/BottomNav'
import type { Tab } from './types'

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>('today')

  const renderContent = () => {
    switch (activeTab) {
      case 'today':
        return <TodayScreen />
      case 'week':
        return <WeekScreen />
      case 'settings':
        return <SettingsScreen />
      default:
        return <TodayScreen />
    }
  }

  return (
    <div style={{
      maxWidth: 430,
      margin: '0 auto',
      minHeight: '100vh',
      background: 'var(--bg-app, #fafaf9)',
      position: 'relative',
      boxSizing: 'border-box',
    }}>
      <main style={{ minHeight: '100vh' }}>{renderContent()}</main>
      <BottomNav activeTab={activeTab} onChange={setActiveTab} />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </ThemeProvider>
  )
}

export default App

import React, { useState } from 'react';

interface Habit {
  id: string;
  name: string;
  emoji: string;
  color: string;
  streak: number;
  longestStreak: number;
  completed: boolean;
}

interface MoodEntry {
  date: string;
  mood: number;
  note?: string;
}

function App() {
  const [habits, setHabits] = useState<Habit[]>([
    { id: '1', name: 'Drink Water', emoji: '💧', color: '#E3F2FD', streak: 2, longestStreak: 5, completed: false },
    { id: '2', name: 'Exercise', emoji: '🏃', color: '#FFF3E0', streak: 0, longestStreak: 3, completed: false },
    { id: '3', name: 'Read', emoji: '📚', color: '#FFE4E1', streak: 1, longestStreak: 8, completed: false },
  ]);

  const [moodEntries] = useState<MoodEntry[]>([
    { date: '2026-12-01', mood: 4 },
    { date: '2026-12-02', mood: 3 },
    { date: '2026-12-03', mood: 5 },
  ]);

  const [currentView, setCurrentView] = useState<'today' | 'week' | 'settings'>('today');
  const [showAddHabit, setShowAddHabit] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const toggleHabit = (id: string) => {
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        const newCompleted = !habit.completed;
        const newStreak = newCompleted ? habit.streak + 1 : Math.max(0, habit.streak - 1);
        const newLongestStreak = Math.max(habit.longestStreak, newStreak);
        return { ...habit, completed: newCompleted, streak: newStreak, longestStreak: newLongestStreak };
      }
      return habit;
    }));
  };

  const addHabit = () => {
    if (newHabitName.trim()) {
      const emojis = ['💧', '🏃', '📚', '🎯', '🧘', '📖', '🚶', '🍎', '😴', '☕'];
      const colors = ['#E3F2FD', '#FFF3E0', '#FFE4E1', '#E8F5E9', '#F3E5F5', '#FFF8E1', '#FFEBEE', '#E0F2F1', '#E0F7FA', '#FBE9E7'];
      const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      
      const newHabit: Habit = {
        id: Date.now().toString(),
        name: newHabitName,
        emoji: randomEmoji,
        color: randomColor,
        streak: 0,
        longestStreak: 0,
        completed: false,
      };
      setHabits([...habits, newHabit]);
      setNewHabitName('');
      setShowAddHabit(false);
    }
  };

  const completedHabits = habits.filter(h => h.completed).length;
  const totalHabits = habits.length;

  const renderTodayView = () => (
    <div className="today-screen">
      <div className="today-header">
        <h1>{formatDate(new Date())}</h1>
        <div className="progress">
          <span className="progress-text">{completedHabits} von {totalHabits}</span>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(completedHabits / totalHabits) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="habits-list">
        {habits.map((habit, index) => (
          <div 
            key={habit.id}
            className={`habit-item ${habit.completed ? 'completed' : ''}`}
            style={{ backgroundColor: habit.color, animationDelay: `${index * 0.1}s` }}
            onClick={() => toggleHabit(habit.id)}
          >
            <span className="habit-emoji">{habit.emoji}</span>
            <span className="habit-name">{habit.name}</span>
            <span className="habit-streak">{habit.streak > 0 && `🔥 ${habit.streak}`}</span>
          </div>
        ))}
      </div>

      <button 
        className="add-habit-btn"
        onClick={() => setShowAddHabit(!showAddHabit)}
      >+
      </button>

      {showAddHabit && (
        <div className="add-habit-form">
          <input
            type="text"
            value={newHabitName}
            onChange={(e) => setNewHabitName(e.target.value)}
            placeholder="Habit name"
            onKeyPress={(e) => e.key === 'Enter' && addHabit()}
          />
          <button onClick={addHabit}>Add</button>
          <button onClick={() => setShowAddHabit(false)}>Cancel</button>
        </div>
      )}
    </div>
  );

  const renderWeekView = () => (
    <div className="week-screen">
      <h2>Week Overview</h2>
      <div className="chart-container">
        <div className="chart-placeholder">
          <p>Chart showing habits completion and mood trends for the past 7 days</p>
        </div>
      </div>
      <div className="mood-section">
        <h3>Mood History</h3>
        <div className="mood-list">
          {moodEntries.map((entry, index) => (
            <div key={index} className="mood-entry">
              <span className="mood-date">{entry.date}</span>
              <span className="mood-emoji">{'😊'.repeat(entry.mood)}{'😐'.repeat(5-entry.mood)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSettingsView = () => (
    <div className="settings-screen">
      <h2>Settings</h2>
      <div className="settings-content">
        <div className="setting-item">
          <label>Dark Mode</label>
          <button>Toggle</button>
        </div>
        <div className="setting-item">
          <label>Export Data</label>
          <button>Export</button>
        </div>
        <div className="setting-item">
          <label>Import Data</label>
          <button>Import</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Rhythm</h1>
      </header>
      
      <main className="app-main">
        {currentView === 'today' && renderTodayView()}
        {currentView === 'week' && renderWeekView()}
        {currentView === 'settings' && renderSettingsView()}
      </main>
      
      <nav className="app-nav">
        <button 
          className={`nav-item ${currentView === 'today' ? 'active' : ''}`}
          onClick={() => setCurrentView('today')}
        >
          <span>Today</span>
        </button>
        <button 
          className={`nav-item ${currentView === 'week' ? 'active' : ''}`}
          onClick={() => setCurrentView('week')}
        >
          <span>Week</span>
        </button>
        <button 
          className={`nav-item ${currentView === 'settings' ? 'active' : ''}`}
          onClick={() => setCurrentView('settings')}
        >
          <span>Settings</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
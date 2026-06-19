import { FaMoon, FaBell, FaVolumeXmark, FaSun } from 'react-icons/fa6'
import { useQuiz } from '../context/QuizContext'
import { useTheme } from '../context/ThemeContext'

export default function Settings() {
  const { preferences, updatePreferences } = useTheme()
  const { clearHistory } = useQuiz()

  return (
    <div className="page-frame">
      <section className="section-block settings-grid">
        <div className="chart-card">
          <span className="eyebrow">Theme</span>
          <h1>Appearance and accessibility</h1>
          <div className="theme-mode-grid">
            <button type="button" className={`theme-mode-card ${preferences.themeMode === 'dark' ? 'active' : ''}`} onClick={() => updatePreferences({ themeMode: 'dark' })}>
              <FaMoon /> Dark Mode
            </button>
            <button type="button" className={`theme-mode-card ${preferences.themeMode === 'light' ? 'active' : ''}`} onClick={() => updatePreferences({ themeMode: 'light' })}>
              <FaSun /> Light Mode
            </button>
            <button type="button" className={`theme-mode-card ${preferences.themeMode === 'system' ? 'active' : ''}`} onClick={() => updatePreferences({ themeMode: 'system' })}>
              System Theme
            </button>
          </div>
          <label className="toggle-row">
            <span>High Contrast Mode</span>
            <button type="button" className={`switch ${preferences.highContrast ? 'on' : ''}`} onClick={() => updatePreferences({ highContrast: !preferences.highContrast })} />
          </label>
        </div>

        <div className="chart-card">
          <span className="eyebrow">Notifications</span>
          <h2>Local preferences</h2>
          <label className="toggle-row">
            <span><FaBell /> Notification Toggle</span>
            <button type="button" className={`switch ${preferences.notifications ? 'on' : ''}`} onClick={() => updatePreferences({ notifications: !preferences.notifications })} />
          </label>
          <label className="toggle-row">
            <span><FaVolumeXmark /> Mute Sounds</span>
            <button type="button" className={`switch ${preferences.muted ? 'on' : ''}`} onClick={() => updatePreferences({ muted: !preferences.muted })} />
          </label>
          <button type="button" className="danger-button" onClick={clearHistory}>Clear History</button>
        </div>
      </section>
    </div>
  )
}

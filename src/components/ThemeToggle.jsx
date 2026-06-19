import { FaMoon, FaSun } from 'react-icons/fa6'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { preferences, updatePreferences, resolvedTheme } = useTheme()
  const nextTheme = preferences.themeMode === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => updatePreferences({ themeMode: nextTheme })}
      aria-label={`Switch to ${nextTheme} mode`}
    >
      {resolvedTheme === 'dark' ? <FaSun /> : <FaMoon />}
      <span className="theme-toggle-label">{resolvedTheme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  )
}

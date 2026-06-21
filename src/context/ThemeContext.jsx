import { createContext, useContext, useEffect, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const defaultPreferences = {
  themeMode: 'system',
  highContrast: false,
  muted: false,
  notifications: true,
}

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [preferences, setPreferences] = useLocalStorage('quizmaster-pro-preferences', defaultPreferences)

  const resolvedTheme = useMemo(() => {
    if (preferences.themeMode === 'system') {
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }

    return preferences.themeMode
  }, [preferences.themeMode])

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = resolvedTheme
    root.dataset.contrast = preferences.highContrast ? 'high' : 'normal'
    root.classList.toggle('theme-high-contrast', preferences.highContrast)
  }, [preferences.highContrast, resolvedTheme])

  const updatePreferences = (patch) => {
    setPreferences((current) => ({ ...current, ...patch }))
  }

  return (
    <ThemeContext.Provider
      value={{
        preferences,
        resolvedTheme,
        setPreferences,
        updatePreferences,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }

  return context
}

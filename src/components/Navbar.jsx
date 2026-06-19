import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { FaBars, FaXmark, FaVolumeHigh, FaVolumeXmark, FaMoon, FaSun, FaGraduationCap } from 'react-icons/fa6'
import { useQuiz } from '../context/QuizContext'
import { useTheme } from '../context/ThemeContext'
import { playSound } from '../utils/soundEffects'

const navItems = [
  ['Home', '/'],
  ['Dashboard', '/dashboard'],
  ['Quizzes', '/categories'],
  ['Leaderboard', '/leaderboard'],
  ['Bookmarks', '/bookmarks'],
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { profile } = useQuiz()
  const { preferences, updatePreferences, resolvedTheme } = useTheme()

  const isMuted = preferences.muted

  const toggleMute = () => {
    const nextMuted = !isMuted
    updatePreferences({ muted: nextMuted })
    playSound('click', nextMuted)
  }

  const toggleTheme = () => {
    const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
    updatePreferences({ themeMode: nextTheme })
    playSound('click', isMuted)
  }

  return (
    <header className="site-header">
      <div className="brand-row">
        <Link to="/" className="brand" onClick={() => setIsOpen(false)}>
          <div className="brand-logo-container">
            <div className="brand-logo-glow">
              <FaGraduationCap style={{ fontSize: '1.45rem' }} />
            </div>
            <div className="brand-text">
              <strong>SkillQuest</strong>
              <small>Learn. Challenge. Excel.</small>
            </div>
          </div>
        </Link>

        <div className="header-actions">
          {/* Audio Mute/Unmute Toggler */}
          <button
            type="button"
            className="action-btn-square"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute sounds' : 'Mute sounds'}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <FaVolumeXmark /> : <FaVolumeHigh />}
          </button>

          {/* Theme Toggler */}
          <button
            type="button"
            className="action-btn-square"
            onClick={toggleTheme}
            aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {resolvedTheme === 'dark' ? <FaMoon /> : <FaSun />}
          </button>

          {/* User Profile avatar */}
          <div className="profile-pill" aria-label={`Signed in as ${profile.username}`}>
            <span className="profile-avatar">{profile.avatar}</span>
            <strong>{profile.username}</strong>
          </div>

          <button
            type="button"
            className="action-btn-square mobile-toggle"
            onClick={() => setIsOpen((value) => !value)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>

      <nav className={`site-nav ${isOpen ? 'open' : ''}`} aria-label="Primary">
        {navItems.map(([label, path]) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={() => {
              playSound('click', isMuted)
              setIsOpen(false)
            }}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

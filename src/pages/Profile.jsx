import { useMemo, useState } from 'react'
import { FaBrush, FaRotate, FaUserPen } from 'react-icons/fa6'
import { motion } from 'framer-motion'
import AchievementBadge from '../components/AchievementBadge'
import { useQuiz } from '../context/QuizContext'
import { useTheme } from '../context/ThemeContext'

export default function Profile() {
  const { profile, achievements, history, updateProfile, clearHistory } = useQuiz()
  const { updatePreferences } = useTheme()
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('latest')
  const [username, setUsername] = useState(profile.username)
  const [avatar, setAvatar] = useState(profile.avatar)

  const filteredHistory = useMemo(() => {
    const term = search.trim().toLowerCase()
    const items = history.filter((item) => {
      const matchesSearch = !term || item.categoryTitle.toLowerCase().includes(term) || String(item.percentage).includes(term)
      return matchesSearch
    })

    return items.sort((left, right) => {
      if (sortBy === 'score') return right.percentage - left.percentage
      if (sortBy === 'time') return left.timeTaken - right.timeTaken
      return new Date(right.date).getTime() - new Date(left.date).getTime()
    })
  }, [history, search, sortBy])

  const saveProfile = (event) => {
    event.preventDefault()
    updateProfile({ username, avatar })
  }

  return (
    <div className="page-frame profile-page">
      <section className="section-block profile-hero" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div className="profile-avatar" style={{ width: '80px', height: '80px', fontSize: '1.8rem', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--pink))', display: 'grid', placeItems: 'center', color: 'white', fontWeight: '700', flexShrink: 0 }}>
          {profile.avatar}
        </div>
        <div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span className="eyebrow">Profile</span>
            <span className="eyebrow" style={{ background: 'linear-gradient(135deg, var(--primary), var(--pink))', color: 'white', borderColor: 'transparent' }}>
              {profile.xp || 0} XP
            </span>
          </div>
          <h1 style={{ fontSize: '2rem', marginTop: '6px', marginBottom: '2px' }}>{profile.username}</h1>
          <p style={{ margin: 0, color: 'var(--muted)' }}>{profile.bio}</p>
        </div>
      </section>

      <section className="section-block split-block">
        <div className="chart-card">
          <div className="section-heading compact">
            <span className="eyebrow"><FaUserPen /> Edit Profile</span>
          </div>
          <form className="profile-form" onSubmit={saveProfile}>
            <label>
              Display Name
              <input value={username} onChange={(event) => setUsername(event.target.value)} />
            </label>
            <label>
              Avatar Initials
              <input value={avatar} maxLength={3} onChange={(event) => setAvatar(event.target.value.toUpperCase())} />
            </label>
            <button type="submit" className="primary-button">Save Profile</button>
          </form>
        </div>
        <div className="chart-card">
          <div className="section-heading compact">
            <span className="eyebrow"><FaBrush /> Theme Shortcut</span>
          </div>
          <div className="theme-quick-actions">
            <button type="button" className="secondary-button" onClick={() => updatePreferences({ themeMode: 'dark' })}>Dark</button>
            <button type="button" className="secondary-button" onClick={() => updatePreferences({ themeMode: 'light' })}>Light</button>
            <button type="button" className="secondary-button" onClick={() => updatePreferences({ themeMode: 'system' })}>System</button>
          </div>
          <button
            type="button"
            className="danger-button"
            onClick={() => {
              if (window.confirm('Are you sure you want to clear your entire quiz history and reset your progress? This cannot be undone.')) {
                clearHistory()
              }
            }}
          >
            <FaRotate /> Clear Quiz History
          </button>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading compact">
          <span className="eyebrow">Achievements</span>
          <h2>{achievements.length} badges collected</h2>
        </div>
        <div className="achievement-grid">
          {achievements.length ? achievements.map((achievementId) => (
            <AchievementBadge key={achievementId} achievementId={achievementId} unlocked />
          )) : <p className="muted-copy">Complete a quiz to begin unlocking badges.</p>}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading compact">
          <span className="eyebrow">Quiz History</span>
          <div className="history-controls">
            <input className="text-input small" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search category or score" />
            <select className="text-input small" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="latest">Latest</option>
              <option value="score">Highest Score</option>
              <option value="time">Fastest</option>
            </select>
          </div>
        </div>
        <div className="history-grid">
          {filteredHistory.map((item) => (
            <motion.article whileHover={{ y: -3 }} key={item.date} className="history-card">
              <strong>{item.categoryTitle}</strong>
              <span>{new Date(item.date).toLocaleDateString()}</span>
              <p>{item.percentage}% | {item.score}/{item.totalQuestions} | {item.timeTaken}s</p>
            </motion.article>
          ))}
        </div>
        {!filteredHistory.length && <p className="muted-copy">No history matches your search.</p>}
      </section>
    </div>
  )
}

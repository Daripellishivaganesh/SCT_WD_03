import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaTrophy, FaSliders, FaGear } from 'react-icons/fa6'
import { categories } from '../data/categoryMeta'
import { useQuiz } from '../context/QuizContext'
import { useTheme } from '../context/ThemeContext'
import { playSound } from '../utils/soundEffects'

export default function Categories() {
  const navigate = useNavigate()
  const { startQuiz, summary } = useQuiz()
  const { preferences } = useTheme()
  const isMuted = preferences.muted

  const [selectedDifficulty, setSelectedDifficulty] = useState('medium') // 'easy', 'medium', 'hard'
  const [selectedQuestions, setSelectedQuestions] = useState(10) // 5, 10, 15, 20
  const [selectedTime, setSelectedTime] = useState(30) // 15, 30, 60
  const [selectedType, setSelectedType] = useState('all') // 'all', 'mcq', 'fill'

  const handleLaunchQuiz = (categorySlug, customConfig = null) => {
    playSound('click', isMuted)
    const config = customConfig || {
      difficulty: selectedDifficulty,
      questionCount: selectedQuestions,
      timePerQuestion: selectedTime,
      typeFilter: selectedType
    }
    startQuiz(categorySlug, config)
    navigate(`/quiz/${categorySlug}`)
  }

  return (
    <div className="page-frame">
      <div className="section-heading" style={{ marginBottom: '8px' }}>
        <span className="eyebrow">Quizzes</span>
        <h1>Select Your Mission</h1>
        <p>Configure your criteria in the control panel and choose a domain to launch your quiz quest.</p>
      </div>

      {/* Modern Dashboard Split Layout */}
      <div className="categories-split-layout">
        
        {/* Left Sticky Sidebar Panel */}
        <aside className="categories-sidebar-panel">
          <div className="sidebar-header">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: '700', color: 'var(--heading)' }}>
              <FaSliders style={{ color: 'var(--primary)' }} /> Quiz Settings
            </span>
            <p className="muted-copy" style={{ fontSize: '0.82rem', marginTop: '2px', color: 'var(--muted)' }}>
              Tailor your assessment criteria
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginTop: '16px' }}>
            {/* Difficulty Tabs */}
            <div className="sidebar-filter-block">
              <span className="filter-label">Difficulty</span>
              <div className="filter-tabs" style={{ width: '100%', marginTop: '6px' }}>
                {['easy', 'medium', 'hard'].map((difficulty) => (
                  <button
                    key={difficulty}
                    type="button"
                    className={`filter-tab-btn ${selectedDifficulty === difficulty ? 'active' : ''}`}
                    style={{ flex: 1, textAlign: 'center' }}
                    onClick={() => {
                      playSound('click', isMuted)
                      setSelectedDifficulty(difficulty)
                    }}
                  >
                    {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Questions Tabs */}
            <div className="sidebar-filter-block">
              <span className="filter-label">Question Count</span>
              <div className="filter-tabs" style={{ width: '100%', marginTop: '6px' }}>
                {[5, 10, 15, 20].map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`filter-tab-btn ${selectedQuestions === num ? 'active' : ''}`}
                    style={{ flex: 1, textAlign: 'center' }}
                    onClick={() => {
                      playSound('click', isMuted)
                      setSelectedQuestions(num)
                    }}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            {/* Time limit per question */}
            <div className="sidebar-filter-block">
              <span className="filter-label">Time / Question</span>
              <div className="filter-tabs" style={{ width: '100%', marginTop: '6px' }}>
                {[15, 30, 60].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    className={`filter-tab-btn ${selectedTime === sec ? 'active' : ''}`}
                    style={{ flex: 1, textAlign: 'center' }}
                    onClick={() => {
                      playSound('click', isMuted)
                      setSelectedTime(sec)
                    }}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            </div>

            {/* Question Type Filter */}
            <div className="sidebar-filter-block">
              <span className="filter-label">Question Type</span>
              <div className="filter-tabs" style={{ width: '100%', marginTop: '6px' }}>
                {[
                  ['all', 'All'],
                  ['mcq', 'MCQ'],
                  ['fill', 'Fill']
                ].map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    className={`filter-tab-btn ${selectedType === val ? 'active' : ''}`}
                    style={{ flex: 1, textAlign: 'center' }}
                    onClick={() => {
                      playSound('click', isMuted)
                      setSelectedType(val)
                    }}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* Divider line */}
            <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.06)', margin: '4px 0' }} />

            {/* Daily Challenge Mini-Card */}
            <div className="daily-challenge-mini-card">
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '10px' }}>
                <div className="daily-icon-small">
                  <FaTrophy />
                </div>
                <div>
                  <span className="eyebrow" style={{ padding: '2px 8px', fontSize: '0.62rem', background: 'rgba(245, 158, 11, 0.1)', color: '#fbbf24', borderColor: 'transparent' }}>
                    Daily Challenge
                  </span>
                  <h3 style={{ fontSize: '1.05rem', color: 'var(--heading)', marginTop: '2px' }}>Olympics</h3>
                </div>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: '12px', lineHeight: '1.4' }}>
                Answer 10 random trivia questions for a bonus <strong>+50 XP</strong> reward.
              </p>
              <button
                type="button"
                className="primary-button"
                style={{ width: '100%', padding: '8px 16px', fontSize: '0.85rem' }}
                onClick={() => handleLaunchQuiz('geography', { difficulty: 'hard', questionCount: 10, timePerQuestion: 30 })}
              >
                Play Daily Challenge
              </button>
            </div>
          </div>
        </aside>

        {/* Right Main Panel: Categories Grid */}
        <main className="category-main-panel">
          <div className="category-grid">
            {categories.map((category) => {
              const Icon = category.icon
              const breakdown = summary?.categoryBreakdown?.find(b => b.slug === category.slug)
              const attempts = breakdown?.attempts || 0
              const avgScore = breakdown?.score || 0

              return (
                <motion.div
                  key={category.slug}
                  whileHover={{ y: -4, scale: 1.02 }}
                  onClick={() => handleLaunchQuiz(category.slug)}
                  className="category-card"
                  style={{ cursor: 'pointer' }}
                >
                  <div className="cat-card-header">
                    <div className="cat-icon-container">
                      <Icon />
                    </div>
                    <span className="cat-badge-tag">
                      {category.tag}
                    </span>
                  </div>
                  <h3>{category.title}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--muted)' }}>
                      {selectedQuestions} questions
                    </p>
                    {attempts > 0 && (
                      <span className="score-pill" style={{ fontSize: '0.7rem', padding: '2px 8px', background: 'rgba(16, 185, 129, 0.08)', color: 'var(--success)', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
                        Avg: {avgScore}%
                      </span>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </main>
      </div>
    </div>
  )
}

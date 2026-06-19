import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaStar, FaBolt, FaArrowRotateRight, FaChartPie, FaLightbulb } from 'react-icons/fa6'
import { useQuiz } from '../context/QuizContext'
import { useTheme } from '../context/ThemeContext'
import { getPerformanceLabel } from '../utils/scoreCalculator'
import { playSound } from '../utils/soundEffects'

export default function Results() {
  const { result, recentAchievements, resetActiveQuiz, startQuiz } = useQuiz()
  const { preferences } = useTheme()
  const isMuted = preferences.muted
  const navigate = useNavigate()

  useEffect(() => {
    if (!result) {
      navigate('/categories', { replace: true })
    } else {
      // Play ascending scale sound on quiz complete
      playSound('complete', isMuted)
    }
  }, [navigate, result, isMuted])

  if (!result) return null

  const rating = getPerformanceLabel(result.percentage)
  
  // Custom header tagline based on score
  let tagline = `You did a good job in ${result.categoryTitle}! You are operating at ${rating.toLowerCase()} level.`
  if (result.percentage === 100) {
    tagline = `Flawless! 🏆 Perfect run in ${result.categoryTitle}. You're operating at expert level.`
  } else if (result.percentage >= 80) {
    tagline = `Excellent! 🌟 Top-tier performance in ${result.categoryTitle}. You are operating at advanced level.`
  } else if (result.percentage <= 40) {
    tagline = `Keep practicing! 📚 A solid attempt in ${result.categoryTitle}. You are operating at beginner level.`
  }

  const restartQuiz = () => {
    playSound('click', isMuted)
    const categorySlug = result.categorySlug
    resetActiveQuiz()
    startQuiz(categorySlug, {
      questionCount: result.totalQuestions,
      difficulty: result.difficulty || 'medium',
      timePerQuestion: 30 // standard limit
    })
    navigate(`/quiz/${categorySlug}`)
  }

  // Calculate Breakdown metrics
  const correctCount = result.score
  
  const skippedCount = result.questions ? result.questions.filter(q => {
    const ans = result.responses?.[q.id]
    return !ans || (Array.isArray(ans) ? ans.length === 0 : String(ans).trim() === '')
  }).length : 0

  const wrongCount = Math.max(0, result.totalQuestions - correctCount - skippedCount)

  // SVG Radial Circle calculations
  const radius = 64
  const strokeWidth = 10
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - result.percentage / 100)

  return (
    <div className="page-frame results-page">
      {/* Centered Results Header */}
      <section className="results-header-centered">
        <span className="eyebrow"><FaStar /> Quiz Complete</span>
        <h1>Your Results</h1>
        <p style={{ marginTop: '8px', maxWidth: '700px', marginLeft: 'auto', marginRight: 'auto' }}>
          {tagline}
        </p>
      </section>

      {/* Confetti Animation Layer */}
      {result.percentage >= 70 && (
        <div className="confetti-layer" aria-hidden="true">
          {Array.from({ length: 24 }).map((_, index) => (
            <span key={index} className="confetti-piece" style={{ '--index': index }} />
          ))}
        </div>
      )}

      {/* Side-by-Side Scorecards */}
      <div className="results-split-layout">
        {/* Left Card: Radial Score Circle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="results-radial-card"
        >
          <div className="radial-progress-score">
            <svg className="radial-progress-svg" viewBox="0 0 160 160">
              <circle
                className="radial-bg-circle"
                cx="80"
                cy="80"
                r={radius}
              />
              <motion.circle
                className="radial-fill-circle"
                cx="80"
                cy="80"
                r={radius}
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: strokeDashoffset }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
            </svg>
            <div className="radial-text-inner">
              <span className="radial-percent">{result.percentage}%</span>
              <span className="radial-lbl">Final Score</span>
            </div>
          </div>

          {/* XP Earned badge */}
          <div className="xp-badge-glow">
            +{result.xpEarned || 0} XP
          </div>
        </motion.div>

        {/* Right Card: Stats Breakdown */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="results-details-card"
        >
          <div>
            <h2 className="breakdown-title">Breakdown</h2>
            <div className="breakdown-list">
              <div className="breakdown-item">
                <span>Correct</span>
                <span style={{ color: 'var(--success)' }}>{correctCount}</span>
              </div>
              <div className="breakdown-item">
                <span>Wrong</span>
                <span style={{ color: 'var(--danger)' }}>{wrongCount}</span>
              </div>
              <div className="breakdown-item">
                <span>Skipped</span>
                <span style={{ color: 'var(--warning)' }}>{skippedCount}</span>
              </div>
              <div className="breakdown-item">
                <span>Time Taken</span>
                <span>{result.timeTaken}s</span>
              </div>
              <div className="breakdown-item">
                <span>XP Earned</span>
                <span style={{ color: '#c0b3ff' }}>+{result.xpEarned || 0}</span>
              </div>
            </div>
          </div>

          <div className="action-row" style={{ marginTop: '16px' }}>
            <button type="button" className="primary-button" onClick={restartQuiz} style={{ flex: 1 }}>
              <FaArrowRotateRight /> Play Again
            </button>
            <Link to="/dashboard" className="secondary-button" onClick={() => playSound('click', isMuted)} style={{ flex: 1 }}>
              Dashboard
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Badges Earned Section */}
      {recentAchievements.length > 0 && (
        <section className="section-block">
          <div className="section-heading">
            <span className="eyebrow"><FaBolt /> Unlocked Badges</span>
            <h2>Achievements Earned</h2>
          </div>
          <div className="achievement-grid">
            {recentAchievements.map((achievementId) => (
              <div key={achievementId} className="achievement-badge unlocked">
                <strong>🏅 {achievementId.replace('-', ' ').toUpperCase()}</strong>
                <p>New milestone achieved during this quiz attempt!</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Review Section */}
      {result.questions && result.questions.length > 0 && (
        <section className="section-block review-section">
          <div className="section-heading">
            <span className="eyebrow"><FaChartPie /> Performance Review</span>
            <h2>Review</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {result.questions.map((q, idx) => {
              const uAnswer = result.responses?.[q.id]
              const hasAnswered = uAnswer && (Array.isArray(uAnswer) ? uAnswer.length > 0 : String(uAnswer).trim() !== '')
              
              const isCorrect = hasAnswered && (
                Array.isArray(q.answer)
                  ? Array.isArray(uAnswer) && [...uAnswer].sort().join('|') === [...q.answer].sort().join('|')
                  : String(uAnswer).trim().toLowerCase() === String(q.answer).trim().toLowerCase()
              )

              const displayUserAnswer = hasAnswered 
                ? (Array.isArray(uAnswer) ? uAnswer.join(', ') : String(uAnswer))
                : '[Skipped]'

              const displayCorrectAnswer = Array.isArray(q.answer) ? q.answer.join(', ') : String(q.answer)

              return (
                <div key={q.id} className="review-card-item">
                  <div className="review-header">
                    <strong>Q{idx + 1}.</strong> {q.prompt}
                  </div>

                  <div className="review-answers">
                    {/* User Answer */}
                    <div className={`ans-box ${!hasAnswered ? 'neutral' : isCorrect ? 'correct' : 'incorrect'}`}>
                      Your Answer: <strong>{displayUserAnswer}</strong>
                    </div>

                    {/* Correct Answer */}
                    <div className="ans-box correct">
                      Correct Answer: <strong>{displayCorrectAnswer}</strong>
                    </div>
                  </div>

                  {/* Explanation Tip */}
                  {q.explanation && (
                    <div className="review-tip">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: '700', fontSize: '0.85rem', marginBottom: '2px' }}>
                        <FaLightbulb /> Tip
                      </span>
                      <p style={{ margin: 0 }}>{q.explanation}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}

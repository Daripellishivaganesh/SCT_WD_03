import { FaChartLine, FaClock, FaTrophy, FaUserGraduate, FaCoins } from 'react-icons/fa6'
import { motion } from 'framer-motion'
import { useQuiz } from '../context/QuizContext'

export default function Dashboard() {
  const { summary, history, profile, clearHistory } = useQuiz()

  const stats = [
    ['Total Quizzes Attempted', summary.attempts, FaChartLine],
    ['Average Score', `${summary.averageScore}%`, FaUserGraduate],
    ['Best Score', `${summary.bestScore}%`, FaTrophy],
    ['Total XP Earned', `${profile.xp || 0} XP`, FaCoins],
  ]

  return (
    <div className="page-frame">
      <section className="section-block">
        <div className="section-heading" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span className="eyebrow">Dashboard</span>
            <h1>Performance overview</h1>
            <p>Every chart and summary is driven by your local attempt history.</p>
          </div>
          {history.length > 0 && (
            <button
              type="button"
              className="danger-button"
              style={{ padding: '10px 20px', fontSize: '0.9rem', marginTop: '12px' }}
              onClick={() => {
                if (window.confirm('Are you sure you want to clear your entire quiz history? This cannot be undone.')) {
                  clearHistory()
                }
              }}
            >
              Clear History
            </button>
          )}
        </div>
        <div className="stat-grid dashboard-grid">
          {stats.map(([label, value, Icon]) => (
            <motion.article key={label} whileHover={{ y: -4 }} className="stat-card">
              <Icon />
              <strong>{value}</strong>
              <span>{label}</span>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section-block split-block analytics-block">
        <div className="chart-card">
          <h2>Performance Chart</h2>
          <div className="bar-chart">
            {history.slice(0, 6).map((item, index) => (
              <div key={`${item.date}-${index}`} className="bar-row">
                <span>{item.categoryTitle}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${item.percentage}%` }} />
                </div>
                <strong>{item.percentage}%</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h2>Category Performance</h2>
          <div className="category-performance-list">
            {summary.categoryBreakdown.map((item) => (
              <div key={item.slug} className="category-performance-row">
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.attempts} attempts</span>
                </div>
                <div className="score-pill">{item.score}%</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRight, FaChartLine, FaLayerGroup, FaPlay, FaShieldHeart, FaTrophy, FaWandSparkles } from 'react-icons/fa6'
import { useQuiz } from '../context/QuizContext'

const features = [
  ['Dynamic Assessments', 'Customizable category packs with tailored question sets.', FaLayerGroup],
  ['Insightful Analytics', 'Real-time metrics tracking and performance insights.', FaChartLine],
  ['Milestone Badges', 'Collect prestigious achievement awards as you practice.', FaTrophy],
  ['Inclusive Design', 'Accessibility support, volume controls, and theme switches.', FaShieldHeart],
]

export default function Home() {
  const { summary } = useQuiz()

  const stats = [
    ['Quiz Attempts', summary.attempts || '0'],
    ['Average Score', `${summary.averageScore || 0}%`],
    ['Best Score', `${summary.bestScore || 0}%`],
    ['Badges Earned', summary.achievementsEarned || '0'],
  ]

  return (
    <div className="page-frame home-page">
      <section className="hero-grid">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="hero-copy">
          <span className="eyebrow"><FaWandSparkles /> SkillQuest</span>
          <h1>Unleash Your <span className="text-gradient">Potential</span> with <span className="text-gradient">Gamified Challenges</span>.</h1>
          <p>
            Master tech and science topics, unlock unique achievement milestones, bookmark challenging queries, and monitor your score progress in real-time.
          </p>
          <div className="action-row">
            <Link to="/categories" className="primary-button">
              <FaPlay /> Start Quiz
            </Link>
            <Link to="/dashboard" className="secondary-button">
              View Dashboard <FaArrowRight />
            </Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="hero-panel">
          <div className="floating-orb orb-a" />
          <div className="floating-orb orb-b" />
          <div className="hero-card">
            <span className="hero-card-label">Your progress</span>
            <strong>{summary.attempts || 0} quizzes</strong>
            <p>{summary.averageScore || 0}% average score from saved attempts.</p>
            <div className="mini-grid">
              {stats.map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <span className="eyebrow">Features</span>
          <h2>Everything you need to start and track quizzes.</h2>
        </div>
        <div className="feature-grid">
          {features.map(([title, description, Icon]) => (
            <motion.article key={title} whileHover={{ y: -6 }} className="feature-card">
              <Icon />
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.article>
          ))}
        </div>
      </section>

    </div>
  )
}

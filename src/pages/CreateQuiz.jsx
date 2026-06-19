import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaBolt, FaCircleInfo } from 'react-icons/fa6'
import { categories } from '../data/categoryMeta'
import { useQuiz } from '../context/QuizContext'
import { useTheme } from '../context/ThemeContext'
import { playSound } from '../utils/soundEffects'

export default function CreateQuiz() {
  const navigate = useNavigate()
  const { startQuiz } = useQuiz()
  const { preferences } = useTheme()
  const isMuted = preferences.muted

  const [categorySlug, setCategorySlug] = useState(categories[0].slug)
  const [questionCount, setQuestionCount] = useState(10)
  const [difficulty, setDifficulty] = useState('medium')
  const [timePerQuestion, setTimePerQuestion] = useState(30)

  const selectedCategory = categories.find((cat) => cat.slug === categorySlug) || categories[0]

  const handleStart = (event) => {
    event.preventDefault()
    playSound('click', isMuted)
    
    startQuiz(categorySlug, {
      questionCount,
      difficulty,
      timePerQuestion
    })
    
    navigate(`/quiz/${categorySlug}`)
  }

  // Calculate estimated total time
  const totalSeconds = questionCount * timePerQuestion
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  const formattedTime = minutes > 0 
    ? `${minutes} min${seconds > 0 ? ` ${seconds}s` : ''}`
    : `${seconds}s`

  return (
    <div className="page-frame">
      <section className="section-block">
        <div className="section-heading">
          <span className="eyebrow"><FaBolt /> Create Quiz</span>
          <h1>Custom Quiz Builder</h1>
          <p>Configure and launch a personalized practice session built from local banks.</p>
        </div>

        <div className="create-quiz-layout">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="chart-card">
            <form className="create-quiz-form" onSubmit={handleStart}>
              <label>
                Category
                <select className="text-input" value={categorySlug} onChange={(event) => {
                  playSound('click', isMuted)
                  setCategorySlug(event.target.value)
                }}>
                  {categories.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.title}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Difficulty
                <select className="text-input" value={difficulty} onChange={(event) => {
                  playSound('click', isMuted)
                  setDifficulty(event.target.value)
                }}>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </label>

              <label>
                Number of Questions
                <select className="text-input" value={questionCount} onChange={(event) => {
                  playSound('click', isMuted)
                  setQuestionCount(Number(event.target.value))
                }}>
                  <option value={5}>5 Questions</option>
                  <option value={10}>10 Questions</option>
                  <option value={15}>15 Questions</option>
                  <option value={20}>20 Questions</option>
                </select>
              </label>

              <label>
                Time Limit per Question
                <select className="text-input" value={timePerQuestion} onChange={(event) => {
                  playSound('click', isMuted)
                  setTimePerQuestion(Number(event.target.value))
                }}>
                  <option value={15}>15 Seconds</option>
                  <option value={30}>30 Seconds</option>
                  <option value={60}>60 Seconds</option>
                </select>
              </label>

              <button type="submit" className="primary-button" style={{ marginTop: '10px' }}>
                Start Custom Quiz
              </button>
            </form>
          </motion.div>

          {/* Custom Quiz Preview Card */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="chart-card create-quiz-preview">
            <span className="eyebrow" style={{ background: 'rgba(18, 182, 215, 0.1)', color: '#a5f3fc', borderColor: 'rgba(18, 182, 215, 0.25)' }}>
              Configuration Preview
            </span>
            <h2>{selectedCategory.title}</h2>
            <p className="muted-copy" style={{ fontSize: '0.92rem', minHeight: '40px' }}>
              Attempting a custom-configured run under Category: {selectedCategory.tag}.
            </p>
            
            <div className="preview-meta">
              <div>
                <span>Difficulty</span>
                <strong style={{ color: 'var(--primary)', textTransform: 'capitalize' }}>
                  {difficulty}
                </strong>
              </div>
              <div>
                <span>Est. Duration</span>
                <strong style={{ color: 'var(--accent)' }}>
                  {formattedTime}
                </strong>
              </div>
              <div>
                <span>Questions</span>
                <strong style={{ color: 'var(--pink)' }}>
                  {questionCount}
                </strong>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '12px', fontSize: '0.82rem', color: 'var(--muted)', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '10px', border: '1px solid var(--line)' }}>
              <FaCircleInfo style={{ fontSize: '1rem', color: 'var(--primary)' }} />
              <span>Questions will be pulled randomly from the matching difficulty pack.</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
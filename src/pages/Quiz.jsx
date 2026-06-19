import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FaArrowLeft, FaArrowRight, FaCheck, FaForward, FaHouse } from 'react-icons/fa6'
import QuestionCard from '../components/QuestionCard'
import ProgressBar from '../components/ProgressBar'
import Timer from '../components/Timer'
import { categoryLookup } from '../data/categoryMeta'
import { useKeyboard } from '../hooks/useKeyboard'
import { useTimer } from '../hooks/useTimer'
import { useQuiz } from '../context/QuizContext'
import { useTheme } from '../context/ThemeContext'
import { playSound } from '../utils/soundEffects'

export default function Quiz() {
  const { categorySlug } = useParams()
  const navigate = useNavigate()
  const {
    activeQuiz,
    result,
    startQuiz,
    answerCurrentQuestion,
    goToQuestion,
    submitQuiz,
  } = useQuiz()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showResultPopup, setShowResultPopup] = useState(false)

  const { preferences, resolvedTheme } = useTheme()
  const isMuted = preferences.muted

  useEffect(() => {
    if (!categoryLookup[categorySlug]) {
      navigate('/categories', { replace: true })
      return
    }

    if (!showResultPopup && (!activeQuiz || activeQuiz.categorySlug !== categorySlug)) {
      startQuiz(categorySlug)
    }
  }, [activeQuiz, categorySlug, navigate, startQuiz, showResultPopup])

  const question = activeQuiz?.questions?.[activeQuiz.currentIndex]
  const selectedAnswer = question ? activeQuiz.responses[question.id] ?? (question.type === 'multiple' ? [] : '') : null
  
  // Timer Hook
  const { secondsLeft } = useTimer(activeQuiz?.endsAt, Boolean(activeQuiz), () => {
    playSound('incorrect', isMuted)
    submitQuiz(true)
    setShowResultPopup(true)
  })

  // Play ticks when timer is low (less than 12 seconds remaining)
  useEffect(() => {
    if (activeQuiz && secondsLeft <= 12 && secondsLeft > 0) {
      playSound('tick', isMuted)
    }
  }, [secondsLeft, activeQuiz, isMuted])

  useKeyboard(
    {
      ArrowLeft: () => activeQuiz && activeQuiz.currentIndex > 0 && goToQuestion(activeQuiz.currentIndex - 1),
      ArrowRight: () => activeQuiz && activeQuiz.currentIndex < activeQuiz.questions.length - 1 && goToQuestion(activeQuiz.currentIndex + 1),
      Enter: () => activeQuiz && handleSubmit(),
    },
    Boolean(activeQuiz),
  )

  const progress = useMemo(() => {
    if (!activeQuiz) return 0
    return Math.round(((activeQuiz.currentIndex) / activeQuiz.questions.length) * 100)
  }, [activeQuiz])

  const handleAnswer = (answer) => {
    answerCurrentQuestion(answer)
  }

  const handleSubmit = () => {
    playSound('complete', isMuted)
    setIsSubmitting(true)
    setTimeout(() => {
      submitQuiz(false)
      setIsSubmitting(false)
      setShowResultPopup(true)
    }, 1600)
  }

  const handleNext = () => {
    playSound('click', isMuted)
    goToQuestion(activeQuiz.currentIndex + 1)
  }

  const handlePrev = () => {
    playSound('click', isMuted)
    goToQuestion(activeQuiz.currentIndex - 1)
  }

  const isLight = resolvedTheme === 'light'

  if (showResultPopup && result) {
    return (
      <div className="page-frame quiz-page" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '70vh' }}>
        {/* Confetti celebration blast */}
        <div style={{ position: 'absolute', pointerEvents: 'none', zIndex: 10 }}>
          {Array.from({ length: 45 }).map((_, idx) => {
            const angle = Math.random() * Math.PI * 2
            const distance = Math.random() * 260 + 100
            const color = idx % 4 === 0 ? '#7c5cff' : idx % 4 === 1 ? '#12b6d7' : idx % 4 === 2 ? '#ec4899' : '#eab308'
            const size = Math.random() * 10 + 6
            const delay = Math.random() * 1.5

            return (
              <motion.div
                key={idx}
                initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                animate={{
                  x: [0, Math.cos(angle) * distance],
                  y: [0, Math.sin(angle) * distance + 40],
                  scale: [0, 1.6, 1.2, 0],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: Math.random() * 0.5,
                  delay: delay,
                  ease: 'easeOut',
                }}
                style={{
                  position: 'absolute',
                  width: size,
                  height: size,
                  borderRadius: idx % 2 === 0 ? '50%' : '3px',
                  backgroundColor: color,
                  boxShadow: `0 0 10px ${color}`,
                }}
              />
            )
          })}
        </div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          style={{
            background: isLight ? '#ffffff' : 'var(--surface-strong)',
            border: `1.5px solid ${isLight ? 'rgba(124, 92, 255, 0.18)' : 'var(--line-strong)'}`,
            borderRadius: 'var(--radius-xl)',
            boxShadow: isLight 
              ? '0 25px 50px -12px rgba(124, 92, 255, 0.16), 0 0 40px rgba(124, 92, 255, 0.05)'
              : '0 25px 50px -12px rgba(0, 0, 0, 0.6), 0 0 40px rgba(124, 92, 255, 0.12)',
            padding: '44px 36px',
            maxWidth: '460px',
            width: '100%',
            textAlign: 'center',
            position: 'relative',
            zIndex: 20,
            color: isLight ? '#1e293b' : 'var(--text)',
          }}
        >
          {/* Celebrate Badge */}
          <motion.div
            animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
            transition={{ repeat: Infinity, repeatDelay: 2.5, duration: 0.8 }}
            style={{
              fontSize: '4.5rem',
              marginBottom: '16px',
              display: 'inline-block',
              lineHeight: 1,
            }}
          >
            🏆
          </motion.div>

          <h2 style={{
            fontSize: '2.2rem',
            fontWeight: '800',
            marginBottom: '8px',
            color: isLight ? '#0f172a' : 'var(--heading)',
            fontFamily: 'var(--display)',
            lineHeight: '1.2',
          }}>
            Quiz Completed!
          </h2>
          <p style={{
            color: isLight ? '#64748b' : 'var(--muted)',
            fontSize: '0.98rem',
            marginBottom: '32px',
          }}>
            Excellent performance in <strong>{result.categoryTitle}</strong>!
          </p>

          {/* Large percentage */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '32px',
          }}>
            <span style={{
              fontSize: '4.5rem',
              fontWeight: '900',
              background: 'linear-gradient(135deg, var(--primary), var(--pink))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1,
              fontFamily: 'var(--display)',
            }}>
              {result.percentage}%
            </span>
            <span style={{
              fontSize: '0.8rem',
              color: isLight ? '#4f46e5' : '#c0b3ff',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              fontWeight: '700',
              marginTop: '6px',
            }}>
              Accuracy Rating
            </span>
          </div>

          {/* Performance Grid Badge list */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '14px',
            marginBottom: '28px',
          }}>
            <div style={{
              background: isLight ? '#ecfdf5' : 'rgba(16, 185, 129, 0.05)',
              border: `1.5px solid ${isLight ? '#a7f3d0' : 'rgba(16, 185, 129, 0.15)'}`,
              padding: '14px 10px',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
            }}>
              <span style={{ fontSize: '0.78rem', color: isLight ? '#047857' : 'var(--muted)', display: 'block', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.02em', marginBottom: '2px' }}>Correct</span>
              <strong style={{ fontSize: '1.4rem', color: '#10b981' }}>{result.score}</strong>
            </div>
            <div style={{
              background: isLight ? '#fef2f2' : 'rgba(239, 68, 68, 0.05)',
              border: `1.5px solid ${isLight ? '#fca5a5' : 'rgba(239, 68, 68, 0.15)'}`,
              padding: '14px 10px',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
            }}>
              <span style={{ fontSize: '0.78rem', color: isLight ? '#b91c1c' : 'var(--muted)', display: 'block', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.02em', marginBottom: '2px' }}>Incorrect</span>
              <strong style={{ fontSize: '1.4rem', color: '#ef4444' }}>
                {result.totalQuestions - result.score}
              </strong>
            </div>
          </div>

          {/* XP Rewards */}
          <div style={{
            background: isLight ? '#f8fafc' : 'rgba(255, 255, 255, 0.02)',
            border: `1.5px dashed ${isLight ? 'rgba(148, 163, 184, 0.3)' : 'var(--line-strong)'}`,
            padding: '16px 20px',
            borderRadius: 'var(--radius-md)',
            marginBottom: '36px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <span style={{ fontSize: '0.92rem', fontWeight: '600', color: isLight ? '#334155' : 'var(--text)' }}>XP points earned</span>
            <span style={{
              padding: '6px 14px',
              borderRadius: '99px',
              background: 'linear-gradient(135deg, var(--primary), var(--pink))',
              color: 'white',
              fontWeight: '700',
              fontSize: '0.88rem',
              boxShadow: '0 4px 12px rgba(124, 92, 255, 0.25)',
            }}>
              +{result.xpEarned || 0} XP
            </span>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              type="button"
              className="primary-button"
              style={{ width: '100%', padding: '14px 24px', fontSize: '0.98rem' }}
              onClick={() => {
                playSound('click', isMuted)
                setShowResultPopup(false)
                navigate('/results')
              }}
            >
              View Detailed Review
            </button>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                type="button"
                className="secondary-button"
                style={{ flex: 1, padding: '12px 18px', fontSize: '0.9rem' }}
                onClick={() => {
                  playSound('click', isMuted)
                  setShowResultPopup(false)
                  const categorySlug = result.categorySlug
                  startQuiz(categorySlug, {
                    questionCount: result.totalQuestions,
                    difficulty: result.difficulty || 'medium',
                    timePerQuestion: 30
                  })
                }}
              >
                Play Again
              </button>
              <button
                type="button"
                className="secondary-button"
                style={{ flex: 1, padding: '12px 18px', fontSize: '0.9rem' }}
                onClick={() => {
                  playSound('click', isMuted)
                  setShowResultPopup(false)
                  navigate('/categories')
                }}
              >
                Exit to Quizzes
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  if (!activeQuiz || !question) {
    return (
      <div className="page-frame">
        <section className="section-block hero-loading">
          <span className="eyebrow">Preparing quiz</span>
          <h1>Loading your category pack...</h1>
          <p>The quiz session is restored from local storage and will be ready in a moment.</p>
        </section>
      </div>
    )
  }

  const isLastQuestion = activeQuiz.currentIndex === activeQuiz.questions.length - 1

  return (
    <div className="page-frame quiz-page">
      <section className="quiz-header-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link to="/categories" className="action-btn-square" title="Quit Quiz" onClick={() => playSound('click', isMuted)}>
            <FaHouse />
          </Link>
          <div>
            <span className="eyebrow" style={{ display: 'inline-block', marginBottom: '2px', background: 'rgba(124, 92, 255, 0.1)', color: '#c0b3ff' }}>
              {activeQuiz.difficulty.toUpperCase()}
            </span>
            <h1 style={{ fontSize: '1.45rem', fontWeight: '700' }}>{activeQuiz.categoryTitle}</h1>
            <p style={{ fontSize: '0.85rem' }}>Question {activeQuiz.currentIndex + 1} of {activeQuiz.questions.length}</p>
          </div>
        </div>
        <div className="quiz-header-meta">
          <Timer secondsLeft={secondsLeft} totalSeconds={activeQuiz.timeLimit} />
        </div>
      </section>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ flex: 1 }}>
          <ProgressBar value={progress} />
        </div>
        <span style={{ fontSize: '0.82rem', color: 'var(--muted)', fontWeight: '600', minWidth: '32px' }}>
          {progress}%
        </span>
      </div>

      <AnimatePresence mode="wait">
        <QuestionCard
          key={question.id}
          question={question}
          selectedAnswer={selectedAnswer}
          onAnswer={handleAnswer}
          feedback={null} // Quiz grading is shown at the end on Results page, not immediately
        />
      </AnimatePresence>

      <div className="quiz-controls">
        <button
          type="button"
          className="secondary-button"
          onClick={handlePrev}
          disabled={activeQuiz.currentIndex === 0}
        >
          <FaArrowLeft /> Previous
        </button>
        
        <button
          type="button"
          className="secondary-button"
          onClick={handleNext}
          disabled={isLastQuestion}
        >
          <FaForward /> Skip
        </button>

        {isLastQuestion ? (
          <button type="button" className="primary-button" onClick={handleSubmit}>
            Submit Quiz <FaCheck />
          </button>
        ) : (
          <button type="button" className="primary-button" onClick={handleNext}>
            Next <FaArrowRight />
          </button>
        )}
      </div>

      {/* Quiz Blast Overlay Animation */}
      {isSubmitting && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(9, 10, 18, 0.92)',
          backdropFilter: 'blur(16px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}>
          {/* Flash light effect */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              inset: 0,
              background: '#ffffff',
            }}
          />
          {/* Burst Particles */}
          <div style={{ position: 'relative', width: '2px', height: '2px' }}>
            {Array.from({ length: 45 }).map((_, idx) => {
              const angle = Math.random() * Math.PI * 2
              const distance = Math.random() * 260 + 120
              const color = idx % 3 === 0 ? '#7c5cff' : idx % 3 === 1 ? '#12b6d7' : '#ec4899'
              const size = Math.random() * 12 + 6

              return (
                <motion.div
                  key={idx}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * distance,
                    y: Math.sin(angle) * distance,
                    scale: [0, 1.8, 0.6, 0],
                    opacity: [1, 1, 0.6, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    ease: 'easeOut',
                  }}
                  style={{
                    position: 'absolute',
                    width: size,
                    height: size,
                    borderRadius: '50%',
                    backgroundColor: color,
                    boxShadow: `0 0 12px ${color}`,
                  }}
                />
              )
            })}
          </div>
          {/* Pulsing score analyzing header */}
          <motion.div
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: [0.75, 1.05, 1], opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            style={{
              position: 'absolute',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{ fontSize: '3rem', filter: 'drop-shadow(0 0 8px #7c5cff)' }}>⚡</span>
            <h2 style={{ fontSize: '1.85rem', fontWeight: '800', color: 'white' }}>
              Calculating Performance...
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>
              Analyzing quest responses and XP rewards
            </p>
          </motion.div>
        </div>
      )}
    </div>
  )
}

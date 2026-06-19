import { motion } from 'framer-motion'
import { FaBookmark } from 'react-icons/fa6'
import { useQuiz } from '../context/QuizContext'
import { useTheme } from '../context/ThemeContext'
import { playSound } from '../utils/soundEffects'

export default function QuestionCard({ question, selectedAnswer, onAnswer, feedback }) {
  const { activeQuiz, addBookmark, removeBookmark, isBookmarked } = useQuiz()
  const { preferences } = useTheme()
  const isMuted = preferences.muted

  const isMultiple = question.type === 'multiple'
  const isFill = question.type === 'fill'
  
  const bookmarked = isBookmarked(question.id)

  const toggleMultiple = (option) => {
    playSound('click', isMuted)
    const current = Array.isArray(selectedAnswer) ? selectedAnswer : []
    const next = current.includes(option) ? current.filter((item) => item !== option) : [...current, option]
    onAnswer(next)
  }

  const handleSelectSingle = (option) => {
    playSound('click', isMuted)
    onAnswer(option)
  }

  const handleBookmarkToggle = (event) => {
    event.stopPropagation()
    playSound('click', isMuted)
    if (bookmarked) {
      removeBookmark(question.id)
    } else {
      addBookmark(question, activeQuiz?.categorySlug || 'general', activeQuiz?.categoryTitle || 'General')
    }
  }

  return (
    <motion.section
      key={question.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="question-card"
    >
      <div className="question-head">
        <div className="question-chips">
          <span className="question-chip">{question.type.replace('truefalse', 'True / False').replace('single', 'Single Choice').replace('multiple', 'Multiple Choice')}</span>
          <span className="question-chip">{question.difficulty}</span>
        </div>
        
        {/* Bookmark Button */}
        <button
          type="button"
          className={`bookmark-toggle-btn ${bookmarked ? 'bookmarked' : ''}`}
          onClick={handleBookmarkToggle}
          title={bookmarked ? 'Remove Bookmark' : 'Bookmark Question'}
          aria-label="Bookmark question"
        >
          <FaBookmark />
        </button>
      </div>

      <h2>{question.prompt}</h2>

      {isFill ? (
        <input
          className="text-input"
          value={selectedAnswer || ''}
          onChange={(event) => onAnswer(event.target.value)}
          placeholder="Type your answer"
          aria-label="Fill in the blank answer"
        />
      ) : (
        <div className="option-list">
          {question.options.map((option, idx) => {
            const letter = String.fromCharCode(65 + idx) // A, B, C, D...
            const active = isMultiple
              ? Array.isArray(selectedAnswer) && selectedAnswer.includes(option)
              : selectedAnswer === option

            return (
              <button
                key={option}
                type="button"
                className={`option-item-button ${active ? 'active' : ''}`}
                onClick={() => (isMultiple ? toggleMultiple(option) : handleSelectSingle(option))}
              >
                <span className="letter-badge">{letter}</span>
                <span>{option}</span>
              </button>
            )
          })}
        </div>
      )}

      {feedback ? (
        <div className={`answer-feedback ${feedback.isCorrect ? 'correct' : 'incorrect'}`}>
          {feedback.isCorrect ? 'Correct answer.' : `Incorrect. Correct answer: ${feedback.correctAnswer}`}
        </div>
      ) : null}

      {/* Show description/explanation if feedback is available */}
      {feedback && question.explanation && (
        <p className="question-explainer">{question.explanation}</p>
      )}
    </motion.section>
  )
}

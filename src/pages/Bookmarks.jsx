import { motion } from 'framer-motion'
import { FaTrash, FaLightbulb, FaBookmark } from 'react-icons/fa6'
import { useQuiz } from '../context/QuizContext'
import { useTheme } from '../context/ThemeContext'
import { playSound } from '../utils/soundEffects'

export default function Bookmarks() {
  const { bookmarks, removeBookmark } = useQuiz()
  const { preferences } = useTheme()
  const isMuted = preferences.muted

  const handleRemove = (id) => {
    removeBookmark(id)
    playSound('click', isMuted)
  }

  return (
    <div className="page-frame">
      <section className="section-block">
        <div className="section-heading">
          <span className="eyebrow"><FaBookmark /> Review Bookmarks</span>
          <h1>Your Saved Questions</h1>
          <p>Review questions you've bookmarked during quiz sessions to reinforce your understanding.</p>
        </div>

        {bookmarks.length === 0 ? (
          <div className="hero-loading" style={{ minHeight: '200px' }}>
            <span className="eyebrow">Empty</span>
            <h2>No bookmarked questions yet</h2>
            <p className="muted-copy" style={{ marginTop: '8px' }}>
              Bookmark interesting or tricky questions during a quiz to view them here.
            </p>
          </div>
        ) : (
          <div className="bookmarks-page-layout">
            {bookmarks.map((bookmark, index) => (
              <motion.div
                key={bookmark.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bookmark-details-card"
              >
                <div className="bookmark-card-top">
                  <div className="question-chips">
                    <span className="question-chip" style={{ background: 'rgba(124, 92, 255, 0.1)', color: '#c0b3ff' }}>
                      {bookmark.categoryTitle}
                    </span>
                    <span className="question-chip">
                      {bookmark.difficulty}
                    </span>
                    <span className="question-chip">
                      {bookmark.type.replace('truefalse', 'True/False')}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="bookmark-remove-btn"
                    onClick={() => handleRemove(bookmark.id)}
                    aria-label="Remove bookmark"
                  >
                    <FaTrash /> Remove
                  </button>
                </div>

                <h2 style={{ fontSize: '1.25rem', marginTop: '8px', marginBottom: '16px', fontWeight: '600' }}>
                  {bookmark.prompt}
                </h2>

                {bookmark.type !== 'fill' && bookmark.options && (
                  <div className="option-list" style={{ marginBottom: '16px' }}>
                    {bookmark.options.map((option, idx) => {
                      const letter = String.fromCharCode(65 + idx)
                      const isCorrect = Array.isArray(bookmark.answer)
                        ? bookmark.answer.includes(option)
                        : bookmark.answer === option

                      return (
                        <div
                          key={option}
                          className="option-item-button active"
                          style={{
                            cursor: 'default',
                            background: isCorrect ? 'rgba(16, 185, 129, 0.06)' : 'rgba(255, 255, 255, 0.01)',
                            borderColor: isCorrect ? 'rgba(16, 185, 129, 0.3)' : 'rgba(255, 255, 255, 0.05)',
                          }}
                        >
                          <span
                            className="letter-badge"
                            style={{
                              background: isCorrect ? 'var(--success)' : 'rgba(255, 255, 255, 0.04)',
                              color: isCorrect ? '#ffffff' : 'var(--muted)',
                              borderColor: 'transparent',
                            }}
                          >
                            {letter}
                          </span>
                          <span style={{ color: isCorrect ? '#ffffff' : 'var(--text)' }}>
                            {option} {isCorrect && '✓'}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                )}

                {bookmark.type === 'fill' && (
                  <div style={{ marginBottom: '16px' }}>
                    <div className="ans-box correct" style={{ display: 'inline-block' }}>
                      Correct Answer: <strong>{bookmark.answer}</strong>
                    </div>
                  </div>
                )}

                {bookmark.explanation && (
                  <div className="question-explainer" style={{ marginTop: '8px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '700', marginBottom: '4px' }}>
                      <FaLightbulb /> Explanation
                    </span>
                    <p style={{ margin: 0 }}>{bookmark.explanation}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRotateRight, FaHouse, FaShareNodes } from 'react-icons/fa6'

export default function ResultCard({ result, rating, onRestart }) {
  const shareResult = async () => {
    const text = `I scored ${result.percentage}% on ${result.categoryTitle} in Quiz Master.`
    if (navigator.share) {
      await navigator.share({ title: 'Quiz Master Result', text })
      return
    }
    await navigator.clipboard.writeText(text)
  }

  return (
    <motion.article initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="result-card">
      <div className="result-score">
        <span>{result.percentage}%</span>
        <small>{rating}</small>
      </div>
      <div className="result-grid">
        <div><strong>{result.score}</strong><span>Correct</span></div>
        <div><strong>{result.incorrectAnswers.length}</strong><span>Incorrect</span></div>
        <div><strong>{result.timeTaken}s</strong><span>Time Taken</span></div>
        <div><strong>{result.categoryTitle}</strong><span>Category</span></div>
      </div>
      <div className="action-row">
        <button type="button" className="primary-button" onClick={shareResult}>
          <FaShareNodes /> Share Result
        </button>
        <button type="button" className="secondary-button" onClick={onRestart}>
          <FaArrowRotateRight /> Restart Quiz
        </button>
        <Link to="/" className="secondary-button">
          <FaHouse /> Go Home
        </Link>
      </div>
    </motion.article>
  )
}

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function QuizCard({ category }) {
  const Icon = category.icon

  return (
    <motion.article whileHover={{ y: -6 }} className="quiz-card category-card" style={{ '--card-gradient': category.gradient }}>
      <div className="category-visual">
        <Icon />
      </div>
      <div className="card-body">
        <div className="card-topline">
          <span>{category.difficulty}</span>
          <span>{category.questions} Questions</span>
        </div>
        <h3>{category.title}</h3>
        <p>{category.subtitle}</p>
        <div className="card-meta">
          <span>Est. {category.time}</span>
        </div>
        <Link className="primary-button full-width" to={`/quiz/${category.slug}`}>
          Start Quiz
        </Link>
      </div>
    </motion.article>
  )
}

import { motion } from 'framer-motion'

function getCategorySymbol(category) {
  const cat = String(category).toLowerCase()
  if (cat.includes('react')) return '⚛️'
  if (cat.includes('javascript') || cat.includes('programming') || cat.includes('code')) return '💻'
  if (cat.includes('intelligence') || cat.includes('ai')) return '🤖'
  if (cat.includes('development') || cat.includes('web')) return '🌐'
  if (cat.includes('cyber') || cat.includes('security') || cat.includes('sec')) return '🔐'
  if (cat.includes('physics')) return '⚛️'
  if (cat.includes('chemistry')) return '🧪'
  if (cat.includes('biology')) return '🧬'
  if (cat.includes('space') || cat.includes('astronomy')) return '🪐'
  if (cat.includes('movie')) return '🎬'
  if (cat.includes('show') || cat.includes('tv')) return '📺'
  if (cat.includes('anime')) return '🍙'
  if (cat.includes('game') || cat.includes('gaming')) return '🎮'
  if (cat.includes('history')) return '🏛️'
  if (cat.includes('geography')) return '🗺️'
  if (cat.includes('science')) return '🧪'
  if (cat.includes('gk') || cat.includes('general') || cat.includes('knowledge')) return '📚'
  if (cat.includes('olympic')) return '🏆'
  return '📝'
}

export default function LeaderboardTable({ entries }) {
  return (
    <div className="leaderboard-cards-list">
      {entries.map((entry, index) => {
        const rank = index + 1
        let rankClass = 'rank-other'
        if (rank === 1) rankClass = 'rank-1'
        else if (rank === 2) rankClass = 'rank-2'
        else if (rank === 3) rankClass = 'rank-3'

        const formattedDate = entry.date 
          ? new Date(entry.date).toLocaleDateString()
          : new Date().toLocaleDateString()

        const difficultyLabel = entry.difficulty || 'medium'

        return (
          <motion.div
            key={entry.id || `${entry.category}-${index}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className="leaderboard-row-card"
          >
            <div className="leaderboard-row-left">
              {/* Rank Circle */}
              <div className={`rank-circle-badge ${rankClass}`}>
                {rank}
              </div>

              {/* Category Details */}
              <div className="leaderboard-category-details">
                <strong>
                  <span>{getCategorySymbol(entry.category)}</span> {entry.category}
                </strong>
                <span>
                  {formattedDate} • {difficultyLabel}
                </span>
              </div>
            </div>

            <div className="leaderboard-row-right">
              {/* Time taken */}
              <div className="lead-time">
                {entry.timeTaken}s
              </div>

              {/* Score percentage */}
              <div className="lead-score">
                {entry.percentage}%
              </div>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

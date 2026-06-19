import { FaBolt, FaCrown, FaShieldHeart, FaStar, FaWandSparkles } from 'react-icons/fa6'
import { motion } from 'framer-motion'
import { ACHIEVEMENTS } from '../utils/achievementEngine'

const iconMap = {
  spark: FaWandSparkles,
  star: FaStar,
  crown: FaCrown,
  bolt: FaBolt,
  shield: FaShieldHeart,
}

export default function AchievementBadge({ achievementId, unlocked = false }) {
  const badge = ACHIEVEMENTS.find((item) => item.id === achievementId)
  if (!badge) return null

  const Icon = iconMap[badge.icon] || FaStar

  return (
    <motion.div whileHover={{ y: -4 }} className={`achievement-badge ${unlocked ? 'unlocked' : ''}`}>
      <Icon />
      <div>
        <strong>{badge.title}</strong>
        <p>{badge.description}</p>
      </div>
    </motion.div>
  )
}

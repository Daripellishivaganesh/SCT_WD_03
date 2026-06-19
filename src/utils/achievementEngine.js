export const ACHIEVEMENTS = [
  {
    id: 'first-quiz',
    title: 'First Quiz',
    description: 'Complete your first attempt.',
    icon: 'spark',
  },
  {
    id: 'perfect-score',
    title: '100% Score',
    description: 'Finish a quiz without missing anything.',
    icon: 'star',
  },
  {
    id: 'quiz-champion',
    title: 'Quiz Champion',
    description: 'Earn 5 high-scoring attempts.',
    icon: 'crown',
  },
  {
    id: 'speed-runner',
    title: 'Speed Runner',
    description: 'Finish a quiz quickly with strong accuracy.',
    icon: 'bolt',
  },
  {
    id: 'knowledge-master',
    title: 'Knowledge Master',
    description: 'Maintain elite performance across quizzes.',
    icon: 'shield',
  },
]

export function calculateAchievements(history, result) {
  const badges = new Set(history.flatMap((item) => item.achievements || []))
  const newBadges = []

  const attemptCount = history.length + 1
  if (!badges.has('first-quiz') && attemptCount >= 1) {
    newBadges.push('first-quiz')
  }

  if (!badges.has('perfect-score') && result.percentage === 100) {
    newBadges.push('perfect-score')
  }

  const strongAttempts = [...history, result].filter((item) => item.percentage >= 80)
  if (!badges.has('quiz-champion') && strongAttempts.length >= 5) {
    newBadges.push('quiz-champion')
  }

  if (!badges.has('speed-runner') && result.percentage >= 80 && result.timeTaken <= 90) {
    newBadges.push('speed-runner')
  }

  const eliteAverage = [...history, result].reduce((sum, item) => sum + item.percentage, 0) / attemptCount
  if (!badges.has('knowledge-master') && eliteAverage >= 85) {
    newBadges.push('knowledge-master')
  }

  return [...badges, ...newBadges]
}

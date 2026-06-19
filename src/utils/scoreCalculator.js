import { normalizeAnswer } from './questionRandomizer'

export function evaluateResponses(questions, responses, startedAt, endedAt) {
  const correctAnswers = []
  const incorrectAnswers = []

  for (const question of questions) {
    const expected = normalizeAnswer(question.answer)
    const actual = normalizeAnswer(responses[question.id])
    const isCorrect = actual.length > 0 && expected === actual

    if (isCorrect) {
      correctAnswers.push(question)
    } else {
      incorrectAnswers.push(question)
    }
  }

  const totalQuestions = questions.length || 1
  const score = correctAnswers.length
  const percentage = Math.round((score / totalQuestions) * 100)
  const timeTaken = Math.max(0, Math.round((endedAt - startedAt) / 1000))

  return {
    score,
    totalQuestions,
    percentage,
    correctAnswers,
    incorrectAnswers,
    timeTaken,
  }
}

export function getPerformanceLabel(percentage) {
  if (percentage <= 40) return 'Beginner'
  if (percentage <= 60) return 'Intermediate'
  if (percentage <= 80) return 'Advanced'
  return 'Expert'
}

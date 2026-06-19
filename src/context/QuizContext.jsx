import { createContext, useContext, useMemo, useState } from 'react'
import { categories, categoryLookup } from '../data/categoryMeta'
import { getQuestionsForCategory } from '../data/questionBanks'
import { calculateAchievements } from '../utils/achievementEngine'
import { pickQuizQuestions } from '../utils/questionRandomizer'
import { evaluateResponses } from '../utils/scoreCalculator'
import { useLocalStorage } from '../hooks/useLocalStorage'

const defaultProgress = {
  profile: {
    username: 'Quiz Master',
    avatar: 'QM',
    bio: 'Learning in public, scoring in style.',
    xp: 0,
  },
  history: [],
  leaderboard: [],
  achievements: [],
  result: null,
  activeQuiz: null,
  bookmarks: [],
}

const QuizContext = createContext(null)

function createLeaderboardEntry(result, username) {
  return {
    id: `${result.categorySlug}-${result.date}`,
    username,
    category: result.categoryTitle,
    score: result.score,
    percentage: result.percentage,
    timeTaken: result.timeTaken,
    date: result.date,
  }
}

export function QuizProvider({ children }) {
  const [progress, setProgress] = useLocalStorage('quizmaster-pro-progress', defaultProgress)
  const [recentAchievements, setRecentAchievements] = useState([])

  const activeQuiz = progress.activeQuiz
  const bookmarks = useMemo(() => progress.bookmarks || [], [progress.bookmarks])

  const startQuiz = (categorySlug, config = {}) => {
    const category = categoryLookup[categorySlug]
    if (!category) return

    const questionCount = config.questionCount || 10
    const difficulty = config.difficulty || 'medium' // 'easy', 'medium', 'hard'
    const timePerQuestion = config.timePerQuestion || 30 // in seconds
    const typeFilter = config.typeFilter || 'all' // 'all', 'mcq', 'fill'

    const allQuestions = getQuestionsForCategory(category.sourceKey)

    // Filter questions by difficulty (case-insensitive)
    let filteredQuestions = allQuestions.filter(
      (q) => String(q.difficulty).toLowerCase() === String(difficulty).toLowerCase()
    )

    // Filter by type
    if (typeFilter === 'mcq') {
      filteredQuestions = filteredQuestions.filter((q) => q.type !== 'fill')
    } else if (typeFilter === 'fill') {
      filteredQuestions = filteredQuestions.filter((q) => q.type === 'fill')
    }

    // Fall back to ignoring difficulty if too few match the requested criteria
    if (filteredQuestions.length < 2) {
      filteredQuestions = allQuestions
      if (typeFilter === 'mcq') {
        filteredQuestions = filteredQuestions.filter((q) => q.type !== 'fill')
      } else if (typeFilter === 'fill') {
        filteredQuestions = filteredQuestions.filter((q) => q.type === 'fill')
      }
    }

    const questions = pickQuizQuestions(filteredQuestions, questionCount)
    const startedAt = Date.now()
    const timeLimit = questions.length * timePerQuestion

    setProgress((current) => ({
      ...current,
      result: null,
      activeQuiz: {
        categorySlug,
        categoryTitle: category.title,
        questions,
        currentIndex: 0,
        responses: {},
        startedAt,
        endsAt: startedAt + timeLimit * 1000,
        timeLimit,
        timePerQuestion,
        difficulty,
        typeFilter,
      },
    }))
  }

  const updateActiveQuiz = (patch) => {
    setProgress((current) => {
      if (!current.activeQuiz) return current
      return {
        ...current,
        activeQuiz: {
          ...current.activeQuiz,
          ...patch,
        },
      }
    })
  }

  const answerCurrentQuestion = (answer) => {
    setProgress((current) => {
      if (!current.activeQuiz) return current
      const question = current.activeQuiz.questions[current.activeQuiz.currentIndex]
      return {
        ...current,
        activeQuiz: {
          ...current.activeQuiz,
          responses: {
            ...current.activeQuiz.responses,
            [question.id]: answer,
          },
        },
      }
    })
  }

  const goToQuestion = (nextIndex) => {
    updateActiveQuiz({ currentIndex: nextIndex })
  }

  const resetActiveQuiz = () => {
    setProgress((current) => ({
      ...current,
      activeQuiz: null,
      result: null,
    }))
  }

  const submitQuiz = (expired = false) => {
    setProgress((current) => {
      const quiz = current.activeQuiz
      if (!quiz) return current

      const endedAt = Date.now()
      const result = evaluateResponses(quiz.questions, quiz.responses, quiz.startedAt, endedAt)
      const category = categoryLookup[quiz.categorySlug] || categories[0]
      
      // Calculate XP Earned
      const correctPoints = result.score * 10
      const perfectBonus = result.percentage === 100 ? 50 : 0
      
      // Time bonus for high-scoring runs (percentage >= 70%)
      const remainingSeconds = Math.max(0, quiz.timeLimit - result.timeTaken)
      const timeBonus = result.percentage >= 70 ? Math.min(30, Math.round(remainingSeconds / 3)) : 0
      const xpEarned = correctPoints + perfectBonus + timeBonus

      const scoredResult = {
        ...result,
        expired,
        xpEarned,
        date: new Date().toISOString(),
        categorySlug: quiz.categorySlug,
        categoryTitle: category.title,
        percentage: result.percentage,
        difficulty: quiz.difficulty || 'medium',
        questions: quiz.questions,
        responses: quiz.responses,
      }

      const nextAchievements = calculateAchievements(current.history, scoredResult)
      const unlocked = nextAchievements.filter((item) => !(current.achievements || []).includes(item))
      setRecentAchievements(unlocked)

      const nextHistory = [scoredResult, ...(current.history || [])].slice(0, 50)
      const nextLeaderboard = [
        createLeaderboardEntry(scoredResult, current.profile.username),
        ...(current.leaderboard || []),
      ]
        .sort((left, right) => right.percentage - left.percentage || left.timeTaken - right.timeTaken)
        .slice(0, 20)

      const profileXp = current.profile.xp || 0

      return {
        ...current,
        history: nextHistory,
        leaderboard: nextLeaderboard,
        achievements: nextAchievements,
        result: scoredResult,
        activeQuiz: null,
        profile: {
          ...current.profile,
          xp: profileXp + xpEarned,
        }
      }
    })
  }

  const updateProfile = (patch) => {
    setProgress((current) => ({
      ...current,
      profile: {
        ...current.profile,
        ...patch,
      },
    }))
  }

  const clearHistory = () => {
    setProgress((current) => ({
      ...current,
      history: [],
      leaderboard: [],
      achievements: [],
      result: null,
      activeQuiz: null,
      bookmarks: [],
      profile: {
        ...current.profile,
        xp: 0
      }
    }))
  }

  const addBookmark = (question, categorySlug, categoryTitle) => {
    setProgress((current) => {
      const currentBookmarks = current.bookmarks || []
      if (currentBookmarks.some((b) => b.id === question.id)) return current
      return {
        ...current,
        bookmarks: [
          ...currentBookmarks,
          {
            ...question,
            categorySlug,
            categoryTitle,
            bookmarkedAt: Date.now()
          }
        ]
      }
    })
  }

  const removeBookmark = (questionId) => {
    setProgress((current) => ({
      ...current,
      bookmarks: (current.bookmarks || []).filter((b) => b.id !== questionId)
    }))
  }

  const isBookmarked = (questionId) => {
    return (progress.bookmarks || []).some((b) => b.id === questionId)
  }

  const restoreRecentResult = () => {
    return progress.result
  }

  const summary = useMemo(() => {
    const attempts = (progress.history || []).length
    const totalScore = (progress.history || []).reduce((sum, item) => sum + item.percentage, 0)
    const bestScore = attempts ? Math.max(...(progress.history || []).map((item) => item.percentage)) : 0
    const totalTimeSpent = (progress.history || []).reduce((sum, item) => sum + item.timeTaken, 0)
    const averageScore = attempts ? Math.round(totalScore / attempts) : 0

    const categoryBreakdown = categories.map((category) => {
      const attemptsForCategory = (progress.history || []).filter((item) => item.categorySlug === category.slug)
      const categoryScore = attemptsForCategory.length
        ? Math.round(
            attemptsForCategory.reduce((sum, item) => sum + item.percentage, 0) / attemptsForCategory.length,
          )
        : 0

      return {
        slug: category.slug,
        title: category.title,
        score: categoryScore,
        attempts: attemptsForCategory.length,
      }
    })

    return {
      attempts,
      averageScore,
      bestScore,
      totalTimeSpent,
      achievementsEarned: (progress.achievements || []).length,
      categoryBreakdown,
    }
  }, [progress.achievements, progress.history])

  return (
    <QuizContext.Provider
      value={{
        profile: progress.profile,
        history: progress.history || [],
        leaderboard: progress.leaderboard || [],
        achievements: progress.achievements || [],
        bookmarks,
        recentAchievements,
        result: progress.result,
        activeQuiz,
        summary,
        startQuiz,
        answerCurrentQuestion,
        goToQuestion,
        submitQuiz,
        resetActiveQuiz,
        updateProfile,
        clearHistory,
        addBookmark,
        removeBookmark,
        isBookmarked,
        restoreRecentResult,
      }}
    >
      {children}
    </QuizContext.Provider>
  )
}

export function useQuiz() {
  const context = useContext(QuizContext)
  if (!context) {
    throw new Error('useQuiz must be used within QuizProvider')
  }

  return context
}


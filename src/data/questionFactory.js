export function buildQuestionSet(category, templates, total = 50) {
  return Array.from({ length: total }, (_, index) => {
    const template = templates[index % templates.length]
    const sequence = index + 1
    const round = Math.floor(index / templates.length) + 1
    const context = { sequence, round, category }

    return {
      id: `${category}-${sequence}`,
      category,
      type: template.type,
      difficulty: typeof template.difficulty === 'function' ? template.difficulty(context) : template.difficulty,
      prompt: typeof template.prompt === 'function' ? template.prompt(context) : template.prompt,
      options: typeof template.options === 'function' ? template.options(context) : template.options,
      answer: typeof template.answer === 'function' ? template.answer(context) : template.answer,
      explanation:
        typeof template.explanation === 'function' ? template.explanation(context) : template.explanation,
      timeHint: template.timeHint ?? 45,
    }
  })
}

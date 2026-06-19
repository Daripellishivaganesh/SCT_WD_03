export function shuffleQuestions(list) {
  const items = [...list]

  for (let index = items.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[items[index], items[randomIndex]] = [items[randomIndex], items[index]]
  }

  return items
}

export function pickQuizQuestions(list, total = 10) {
  return shuffleQuestions(list).slice(0, total)
}

export function normalizeAnswer(value) {
  if (Array.isArray(value)) {
    return [...value].map((item) => String(item).trim().toLowerCase()).sort().join('|')
  }

  return String(value ?? '').trim().toLowerCase()
}

import localQuestions from '../data/questions.json'
import { shuffleArray } from '../utils/shuffle'
import { decodeUrl3986 } from '../utils/decodeHtml'

const API_BASE =
  'https://opentdb.com/api.php?type=multiple&encode=url3986'

function normalizeApiResults(results) {
  return results.map((r, idx) => {
    const decodedQuestion = decodeUrl3986(r.question)
    const correct = decodeUrl3986(r.correct_answer)
    const incorrects = r.incorrect_answers.map(decodeUrl3986)
    const options = shuffleArray([correct, ...incorrects])
    const correctIndex = options.indexOf(correct)
    return {
      id: `api-${idx}-${Math.random().toString(36).slice(2)}`,
      question: decodedQuestion,
      options,
      correctIndex,
      difficulty: r.difficulty || 'easy'
    }
  })
}

export async function fetchQuestions({
  amount = 10,
  difficulty = 'easy'
} = {}) {
  // Try API first with a timeout
  try {
    const controller = new AbortController()
    const t = setTimeout(() => controller.abort(), 8000)

    const url = `${API_BASE}&amount=${amount}&difficulty=${difficulty}`
    const res = await fetch(url, { signal: controller.signal })
    clearTimeout(t)

    if (!res.ok) throw new Error('Network response was not ok')

    const data = await res.json()
    if (!data || !Array.isArray(data.results) || data.results.length < 5) {
      // Insufficient API data; fallback to local
      return localQuestions.slice(0, Math.min(amount, localQuestions.length))
    }
    return normalizeApiResults(data.results).slice(0, amount)
  } catch {
    // Offline or error → fallback to local
    return localQuestions.slice(0, Math.min(amount, localQuestions.length))
  }
}

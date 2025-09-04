import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchQuestions } from '../services/triviaApi'
import QuestionCard from '../components/QuestionCard'
import ProgressBar from '../components/progressBar' // <<< FIX: Corrected casing
import Timer from '../components/Timer'
import ScoreBadge from '../components/ScoreBadge'

const TOTAL = 10 // can be 5–10

export default function QuizPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState(Array(TOTAL).fill(null)) // indices or null
  const [locked, setLocked] = useState(false) // prevent rapid clicks during transition
  const [difficulty, setDifficulty] = useState('easy')
  const [timerKey, setTimerKey] = useState(0) // reset timer per question

  useEffect(() => {
    let isMounted = true
    ;(async () => {
      try {
        setLoading(true)
        const qs = await fetchQuestions({ amount: TOTAL, difficulty })
        if (isMounted) setQuestions(qs)
      } catch (e) {
        if (isMounted) setError('Failed to load questions')
      } finally {
        if (isMounted) setLoading(false)
      }
    })()
    return () => {
      isMounted = false
    }
  }, [difficulty])

  const correctCount = useMemo(() => {
    return answers.reduce((acc, ans, i) => {
      const q = questions[i]
      return acc + (q && ans === q.correctIndex ? 1 : 0)
    }, 0)
  }, [answers, questions])

  function handleSelect(idx) {
    if (locked) return
    setAnswers((prev) => {
      const next = prev.slice()
      next[current] = idx
      return next
    })
  }

  function nextQuestion() {
    if (locked) return
    if (answers[current] == null) return // require selection before next
    setLocked(true)
    setTimeout(() => {
      setCurrent((c) => Math.min(c + 1, questions.length - 1))
      setLocked(false)
      setTimerKey((k) => k + 1)
    }, 150)
  }

  function prevQuestion() {
    if (locked) return
    setLocked(true)
    setTimeout(() => {
      setCurrent((c) => Math.max(0, c - 1))
      setLocked(false)
      setTimerKey((k) => k + 1)
    }, 150)
  }

  function onExpire() {
    if (answers[current] == null) {
      setLocked(true)
      setTimeout(() => {
        setCurrent((c) => Math.min(c + 1, questions.length - 1))
        setLocked(false)
        setTimerKey((k) => k + 1)
      }, 100)
    }
  }

  function finishQuiz() {
    const payload = {
      questions,
      answers,
      score: correctCount,
      total: questions.length,
      difficulty
    }
    navigate('/results', { state: payload, replace: true })
  }

  function restartQuiz() {
    setAnswers(Array(TOTAL).fill(null))
    setCurrent(0)
    setTimerKey((k) => k + 1)
    setError(null)
    setLoading(true)
    setDifficulty((d) => d) // no-op, keep difficulty
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="animate-pulse text-slate-600">Loading questions…</p>
      </div>
    )
  }

  if (error || questions.length < 5) {
    return (
      <div className="space-y-4 rounded-lg border border-rose-200 bg-rose-50 p-6 text-rose-800">
        <p className="font-medium">
          There was a problem loading quiz data (offline or not enough data).
        </p>
        <button
          onClick={restartQuiz}
          className="focus-ring inline-flex items-center rounded bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
        >
          Try Again
        </button>
      </div>
    )
  }

  const q = questions[current]
  const isLast = current === questions.length - 1
  const canPrev = current > 0
  const canNext = answers[current] != null && !isLast

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <ProgressBar current={current} total={questions.length} />
        <ScoreBadge correct={correctCount} total={questions.length} />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-600">Difficulty</label>
          <select
            className="focus-ring rounded border border-slate-300 bg-white px-2 py-1 text-sm"
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value)
              setAnswers(Array(TOTAL).fill(null))
              setCurrent(0)
              setTimerKey((k) => k + 1)
            }}
            aria-label="Select difficulty"
          >
            <option value="easy">easy</option>
            <option value="medium">medium</option>
            <option value="hard">hard</option>
          </select>
        </div>
        <Timer seconds={30} onExpire={onExpire} keySeed={timerKey} />
      </div>

      <QuestionCard
        question={q.question}
        options={q.options}
        selectedIndex={answers[current]}
        onSelect={handleSelect}
        disabled={locked}
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            onClick={prevQuestion}
            disabled={!canPrev || locked}
            className="focus-ring inline-flex items-center rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
        </div>

        <div className="flex gap-2">
          {!isLast && (
            <button
              onClick={nextQuestion}
              disabled={!canNext || locked}
              className="focus-ring inline-flex items-center rounded bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Next question"
            >
              Next
            </button>
          )}
          {isLast && (
            <button
              onClick={finishQuiz}
              disabled={answers[current] == null || locked}
              className="focus-ring inline-flex items-center rounded bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Finish quiz"
            >
              Finish
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

import { useLocation, useNavigate } from 'react-router-dom'

export default function ResultPage() {
  const { state } = useLocation()
  const navigate = useNavigate()

  if (!state) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-slate-600">No results available.</p>
        <button
          onClick={() => navigate('/quiz')}
          className="focus-ring mt-4 inline-flex items-center rounded bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Back to Quiz
        </button>
      </div>
    )
  }

  const { score, total, difficulty } = state
  const percentage = Math.round((score / total) * 100)

  return (
    <div className="space-y-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-800">Quiz Results</h2>

      <p className="text-slate-700">
        You answered <span className="font-semibold">{score}</span> out of{' '}
        <span className="font-semibold">{total}</span> questions correctly.
      </p>

      <p className="text-slate-700">Difficulty: {difficulty}</p>
      <p className="text-slate-700">Score: {percentage}%</p>

      <div className="flex gap-2">
        <button
          onClick={() => navigate('/quiz')}
          className="focus-ring inline-flex items-center rounded bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Back to Quiz
        </button>
        <button
          onClick={() => navigate('/quiz')}
          className="focus-ring inline-flex items-center rounded bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Play Again
        </button>
      </div>
    </div>
  )
}

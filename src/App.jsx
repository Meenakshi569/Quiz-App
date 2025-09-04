import { Routes, Route, Navigate, Link } from 'react-router-dom'
import QuizPage from './pages/QuizPage.jsx'
import ResultPage from './pages/ResultPage.jsx'

export default function App() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <header className="mb-6 flex items-center justify-between">
        <Link to="/quiz" className="text-xl font-semibold text-indigo-600 hover:underline">
          React Quiz
        </Link>
        <nav className="text-sm">
          <Link to="/quiz" className="text-slate-600 hover:text-slate-900">
            Quiz
          </Link>
          <span className="mx-2 text-slate-400">•</span>
          <Link to="/results" className="text-slate-600 hover:text-slate-900">
            Results
          </Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/quiz" replace />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/results" element={<ResultPage />} />
          <Route path="*" element={<Navigate to="/quiz" replace />} />
        </Routes>
      </main>

      <footer className="mt-10 text-center text-xs text-slate-500">
        Built with React, Router v6, and Tailwind CSS
      </footer>
    </div>
  )
}

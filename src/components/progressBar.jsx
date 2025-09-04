export default function ProgressBar({ current, total }) {
  const pct = Math.round(((current + 1) / total) * 100)
  return (
    <div aria-label="Progress" className="mb-4">
      <div className="mb-1 flex items-center justify-between text-xs text-slate-600">
        <span>
          Question {current + 1} of {total}
        </span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 w-full rounded bg-slate-200">
        <div
          className="h-2 rounded bg-indigo-500 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

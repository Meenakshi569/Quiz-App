export default function ScoreBadge({ correct, total }) {
  return (
    <div className="rounded bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
      Score: {correct}/{total}
    </div>
  )
}

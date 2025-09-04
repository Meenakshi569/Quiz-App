import { useEffect, useState } from 'react'

export default function Timer({ seconds = 30, onExpire, isPaused = false, keySeed = 0 }) {
  const [timeLeft, setTimeLeft] = useState(seconds + keySeed * 0)

  useEffect(() => {
    if (isPaused) return
    if (timeLeft <= 0) {
      onExpire?.()
      return
    }
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearInterval(id)
  }, [timeLeft, isPaused, onExpire])

  useEffect(() => {
    setTimeLeft(seconds)
  }, [seconds, keySeed])

  return (
    <div
      aria-live="polite"
      className="mb-4 inline-flex items-center gap-2 rounded border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700"
    >
      <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-rose-500" />
      <span>{timeLeft}s</span>
    </div>
  )
}

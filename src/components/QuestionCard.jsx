export default function QuestionCard({
  question,
  options,
  selectedIndex,
  onSelect,
  disabled = false
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">{question}</h2>

      <div role="radiogroup" aria-label="Answer choices" className="space-y-2">
        {options.map((opt, idx) => {
          const isSelected = selectedIndex === idx
          return (
            <label
              key={idx}
              className={`flex cursor-pointer items-center justify-between rounded border p-3 transition
                ${isSelected ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 bg-white'}
                ${disabled ? 'cursor-not-allowed opacity-60' : 'hover:border-slate-300'}
              `}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="answer"
                  className="h-4 w-4 accent-indigo-600 focus-ring"
                  checked={isSelected}
                  onChange={() => !disabled && onSelect?.(idx)}
                  disabled={disabled}
                  aria-checked={isSelected}
                  aria-label={`Option ${idx + 1}`}
                />
                <span className="text-sm">{opt}</span>
              </div>
              {isSelected && (
                <span className="text-xs text-indigo-600">Selected</span>
              )}
            </label>
          )
        })}
      </div>
    </div>
  )
}

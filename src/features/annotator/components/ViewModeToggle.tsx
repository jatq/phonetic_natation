import type { ResultViewMode } from '../model'

interface ViewModeToggleProps {
  value: ResultViewMode
  onChange: (value: ResultViewMode) => void
}

const options: Array<{ value: ResultViewMode; label: string }> = [
  { value: 'inline', label: '行内标注' },
  { value: 'cards', label: 'Token 卡片' },
]

export function ViewModeToggle({ value, onChange }: ViewModeToggleProps) {
  return (
    <div className="segmented-control" aria-label="结果视图切换">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`segmented-button${value === option.value ? ' is-active' : ''}`}
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          <span>{option.label}</span>
        </button>
      ))}
    </div>
  )
}

import type { AnnotationMode } from '../model'

interface LanguageModePickerProps {
  value: AnnotationMode
  onChange: (value: AnnotationMode) => void
}

const options: Array<{ value: AnnotationMode; label: string; hint: string }> = [
  {
    value: 'mandarin',
    label: '普通话拼音',
    hint: '普通话带声调呈现，英文自动保持 IPA',
  },
  {
    value: 'cantonese',
    label: '粤语拼音',
    hint: '中文切换为粤拼，英文继续沿用 IPA',
  },
]

export function LanguageModePicker({
  value,
  onChange,
}: LanguageModePickerProps) {
  return (
    <div className="control-group" role="radiogroup" aria-label="中文注音模式">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`chip-button${value === option.value ? ' is-active' : ''}`}
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          <span className="chip-label">{option.label}</span>
          <small className="chip-hint">{option.hint}</small>
        </button>
      ))}
    </div>
  )
}

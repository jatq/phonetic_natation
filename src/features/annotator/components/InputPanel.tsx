interface InputPanelProps {
  value: string
  onChange: (value: string) => void
  onFillExample: () => void
}

export function InputPanel({ value, onChange, onFillExample }: InputPanelProps) {
  return (
    <section className="panel input-panel" aria-label="文本输入区域">
      <div className="panel-header">
        <div>
          <span className="section-label">文本输入</span>
          <h2>文本工作台</h2>
          <p>支持中英混排；中文按当前模式标注，英文自动输出 IPA。</p>
        </div>
        <button type="button" className="secondary-button" onClick={onFillExample}>
          填充示例文本
        </button>
      </div>

      <label className="input-label" htmlFor="source-text">
        待标注文本
      </label>
      <textarea
        id="source-text"
        className="source-textarea"
        placeholder="例如：你好 world，欢迎来到语言实验台。"
        rows={8}
        spellCheck={false}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />

      <div className="panel-footnote">
        <span>输入后即时生成标注，适合快速阅读、校对发音或辅助学习。</span>
        <span>结果区支持行内注音与词元卡片两种查看方式。</span>
      </div>
    </section>
  )
}

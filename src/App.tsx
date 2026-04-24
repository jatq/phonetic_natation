import { useEffect, useState } from 'react'
import { annotateText } from './features/annotator/annotateText'
import { InputPanel } from './features/annotator/components/InputPanel'
import { LanguageModePicker } from './features/annotator/components/LanguageModePicker'
import { ResultPanel } from './features/annotator/components/ResultPanel'
import { ViewModeToggle } from './features/annotator/components/ViewModeToggle'
import type { AnnotationMode, ResultViewMode } from './features/annotator/model'
import type { AnnotatedToken } from './lib/phonetics/types'
import './styles.css'

const SAMPLE_TEXT = '你好 world，欢迎体验注音服务。'

interface AppProps {
  annotate?: typeof annotateText
}

function App({ annotate = annotateText }: AppProps) {
  const [input, setInput] = useState('')
  const [mode, setMode] = useState<AnnotationMode>('mandarin')
  const [viewMode, setViewMode] = useState<ResultViewMode>('inline')
  const [tokens, setTokens] = useState<AnnotatedToken[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    let isCancelled = false

    if (!input.trim()) {
      setTokens([])
      setIsLoading(false)
      setErrorMessage(null)
      return () => {
        isCancelled = true
      }
    }

    async function runAnnotation() {
      setIsLoading(true)
      setErrorMessage(null)

      try {
        const nextTokens = await annotate(input, mode)

        if (!isCancelled) {
          setTokens(nextTokens)
          setIsLoading(false)
        }
      } catch {
        if (!isCancelled) {
          setTokens([])
          setIsLoading(false)
          setErrorMessage('暂时无法生成注音结果，请重试。')
        }
      }
    }

    void runAnnotation()

    return () => {
      isCancelled = true
    }
  }, [annotate, input, mode])

  return (
    <main className="app-shell">
      <div className="ambient-orb ambient-orb-left" aria-hidden="true" />
      <div className="ambient-orb ambient-orb-right" aria-hidden="true" />

      <section className="hero-panel">
        <div className="hero-grid">
          <div className="hero-copy-column">
            <div className="hero-topline">
              <span className="eyebrow">Phonetic Editing Lab</span>
              <span className="hero-kicker">普通话 / 粤语 / IPA</span>
            </div>

            <h1>注音服务网页</h1>
            <p className="hero-copy">
              把中文与英文文本转成更适合阅读、校对与学习的发音排版。
            </p>
            <p className="hero-subcopy">
              输入任意中英混排文本，即时查看普通话拼音、粤语拼音与英文
              IPA，并在阅读视图与逐词视图之间自由切换。
            </p>

            <div className="hero-tags" aria-label="产品能力标签">
              <span className="hero-tag">混合文本</span>
              <span className="hero-tag">双中文模式</span>
              <span className="hero-tag">词元卡片</span>
              <span className="hero-tag">行内注音</span>
            </div>
          </div>

          <aside className="hero-sidecard" aria-label="能力预览">
            <div className="hero-sidecard-label">语言实验台</div>
            <div className="hero-sidecard-preview">
              <div className="preview-line">
                <span className="preview-pronunciation">nei5 hou2</span>
                <span className="preview-text">你好</span>
              </div>
              <div className="preview-line">
                <span className="preview-pronunciation">həloʊ</span>
                <span className="preview-text">hello</span>
              </div>
              <div className="preview-line">
                <span className="preview-pronunciation">jyun4 ji5</span>
                <span className="preview-text">原语感</span>
              </div>
            </div>
            <ul className="hero-sidecard-points">
              <li>保留原文结构与阅读节奏</li>
              <li>实时切换注音模式与结果视图</li>
              <li>缺失词典时也不中断整段输出</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="panel controls-panel" aria-label="模式控制区域">
        <div className="panel-header panel-header-compact">
          <div>
            <span className="section-label">模式控制</span>
            <h2>模式与视图</h2>
            <p>切换中文发音方案，并决定你想怎样阅读这份注音结果。</p>
          </div>
        </div>
        <div className="controls-layout">
          <div className="control-block">
            <h3 className="control-title">中文注音</h3>
            <p className="control-copy">在普通话拼音和粤语拼音之间切换。</p>
            <LanguageModePicker value={mode} onChange={setMode} />
          </div>
          <div className="control-block">
            <h3 className="control-title">结果视图</h3>
            <p className="control-copy">
              用连续阅读方式查看，或逐个词元检查细节。
            </p>
            <ViewModeToggle value={viewMode} onChange={setViewMode} />
          </div>
        </div>
      </section>

      <div className="workspace-grid">
        <InputPanel
          value={input}
          onChange={setInput}
          onFillExample={() => setInput(SAMPLE_TEXT)}
        />
        <ResultPanel
          errorMessage={errorMessage}
          isLoading={isLoading}
          tokens={tokens}
          viewMode={viewMode}
        />
      </div>
    </main>
  )
}

export default App

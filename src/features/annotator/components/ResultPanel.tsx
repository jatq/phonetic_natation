import type { AnnotatedToken } from '../../../lib/phonetics/types'
import type { ResultViewMode } from '../model'
import { InlineAnnotationView } from './InlineAnnotationView'
import { TokenCardView } from './TokenCardView'

interface ResultPanelProps {
  tokens: AnnotatedToken[]
  viewMode: ResultViewMode
  isLoading: boolean
  errorMessage?: string | null
}

export function ResultPanel({
  tokens,
  viewMode,
  isLoading,
  errorMessage,
}: ResultPanelProps) {
  const resolvedTokenCount = tokens.filter((token) => token.kind !== 'space').length

  return (
    <section className="panel result-panel" aria-label="标注结果区域">
      <div className="panel-header">
        <div>
          <span className="section-label">结果输出</span>
          <h2>标注结果</h2>
          <p>把文本转换成更适合阅读与检查的发音图层。</p>
        </div>
        {tokens.length > 0 ? (
          <div className="result-summary">
            <span className="result-summary-value">{resolvedTokenCount}</span>
            <span className="result-summary-label">个可见词元</span>
          </div>
        ) : null}
      </div>

      {isLoading ? (
        <div className="status-shell">
          <span className="status-label">Analyzing</span>
          <h3>正在生成注音结果...</h3>
          <p>正在整理文本结构、发音层级和展示视图。</p>
        </div>
      ) : null}

      {!isLoading && errorMessage ? (
        <div className="status-shell error-state">
          <span className="status-label">Error</span>
          <h3>这次生成没有完成</h3>
          <p>{errorMessage}</p>
        </div>
      ) : null}

      {!isLoading && !errorMessage && tokens.length === 0 ? (
        <div className="status-shell">
          <span className="status-label">Ready</span>
          <h3>等待文本进入工作台</h3>
          <p>输入文本后，结果会以行内注音或词元卡片的方式呈现。</p>
        </div>
      ) : null}

      {!isLoading && !errorMessage && tokens.length > 0 ? (
        <>
          <div className="result-view-header">
            <h3 className="result-view-title">
              {viewMode === 'inline' ? '行内标注' : 'Token 卡片'}
            </h3>
            <p className="result-view-copy">
              {viewMode === 'inline'
                ? '适合连续阅读整段文本，同时保持原文节奏。'
                : '适合逐个词元检查来源、语言与发音细节。'}
            </p>
          </div>
          {viewMode === 'inline' ? (
            <InlineAnnotationView tokens={tokens} />
          ) : (
            <TokenCardView tokens={tokens} />
          )}
        </>
      ) : null}
    </section>
  )
}

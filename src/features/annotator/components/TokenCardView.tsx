import type { AnnotatedToken } from '../../../lib/phonetics/types'

interface TokenCardViewProps {
  tokens: AnnotatedToken[]
}

const languageLabels = {
  zh: '中文',
  en: '英文',
  other: '其他',
} as const

const sourceLabels = {
  mandarin: '普通话',
  cantonese: '粤拼',
  english: 'IPA',
  fallback: '回退',
} as const

export function TokenCardView({ tokens }: TokenCardViewProps) {
  const visibleTokens = tokens.filter((token) => token.kind !== 'space')

  return (
    <div className="token-card-grid" aria-label="Token 卡片">
      {visibleTokens.map((token, index) => (
        <article
          key={`${token.text}-${index}`}
          className={`token-card${token.status === 'missing' ? ' is-missing' : ''}`}
        >
          <div className="token-card-meta">
            <span className="language-badge">{languageLabels[token.language]}</span>
            <span className="source-badge">{sourceLabels[token.source]}</span>
          </div>
          <div className="token-card-text">{token.text}</div>
          <div className="token-card-pronunciation">
            {token.pronunciation ?? '未找到发音'}
          </div>
          <div className="token-card-caption">
            {token.status === 'missing'
              ? '词典暂未命中，保留原词继续输出'
              : '来自当前语言模式的主发音结果'}
          </div>
        </article>
      ))}
    </div>
  )
}

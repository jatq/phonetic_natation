import type { AnnotatedToken } from '../../../lib/phonetics/types'

interface InlineAnnotationViewProps {
  tokens: AnnotatedToken[]
}

function getInlinePronunciation(token: AnnotatedToken): string {
  if (token.pronunciation) {
    return token.pronunciation
  }

  if (token.kind === 'han' || token.kind === 'latin') {
    return '未找到'
  }

  return ''
}

export function InlineAnnotationView({ tokens }: InlineAnnotationViewProps) {
  return (
    <div className="inline-annotation-view" aria-label="行内标注">
      {tokens.map((token, index) => {
        if (token.kind === 'space') {
          return (
            <span key={`${token.text}-${index}`} className="inline-space">
              {token.text}
            </span>
          )
        }

        const pronunciation = getInlinePronunciation(token)
        const tokenClassName = [
          'inline-token',
          token.status === 'missing' ? 'is-missing' : '',
          token.kind === 'punctuation' || token.kind === 'number' ? 'is-mark' : '',
        ]
          .filter(Boolean)
          .join(' ')

        return (
          <span
            key={`${token.text}-${index}`}
            className={tokenClassName}
          >
            <span className="inline-pronunciation">{pronunciation}</span>
            <span className="inline-text">{token.text}</span>
          </span>
        )
      })}
    </div>
  )
}

import { render, screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import type { AnnotatedToken } from '../../../lib/phonetics/types'
import { ResultPanel } from './ResultPanel'

const sampleTokens: AnnotatedToken[] = [
  {
    text: '你',
    kind: 'han',
    language: 'zh',
    pronunciation: 'nǐ',
    status: 'ready',
    source: 'mandarin',
  },
  {
    text: 'hello',
    kind: 'latin',
    language: 'en',
    pronunciation: null,
    status: 'missing',
    source: 'fallback',
  },
]

describe('ResultPanel', () => {
  test('shows an empty state before any input is annotated', () => {
    render(<ResultPanel isLoading={false} tokens={[]} viewMode="inline" />)

    expect(
      screen.getByText('输入文本后，结果会以行内注音或词元卡片的方式呈现。'),
    ).toBeInTheDocument()
  })

  test('renders inline annotations when inline mode is selected', () => {
    render(
      <ResultPanel isLoading={false} tokens={sampleTokens} viewMode="inline" />,
    )

    expect(screen.getByText('行内标注')).toBeInTheDocument()
    expect(screen.getByText('nǐ')).toBeInTheDocument()
  })

  test('renders token cards and missing notices in card mode', () => {
    render(
      <ResultPanel isLoading={false} tokens={sampleTokens} viewMode="cards" />,
    )

    expect(screen.getByText('Token 卡片')).toBeInTheDocument()
    expect(screen.getByText('未找到发音')).toBeInTheDocument()
  })
})

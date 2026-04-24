import { describe, expect, test } from 'vitest'
import { createMissingAnnotation } from './fallback'
import { segmentText } from './segmentText'

describe('segmentText', () => {
  test('groups contiguous Chinese text into one segment', () => {
    expect(segmentText('你好世界')).toEqual([
      { text: '你好世界', kind: 'han', language: 'zh' },
    ])
  })

  test('splits English text into words and spaces', () => {
    expect(segmentText('hello world')).toEqual([
      { text: 'hello', kind: 'latin', language: 'en' },
      { text: ' ', kind: 'space', language: 'other' },
      { text: 'world', kind: 'latin', language: 'en' },
    ])
  })

  test('keeps punctuation and numbers in mixed text', () => {
    expect(segmentText('你好 world！42')).toEqual([
      { text: '你好', kind: 'han', language: 'zh' },
      { text: ' ', kind: 'space', language: 'other' },
      { text: 'world', kind: 'latin', language: 'en' },
      { text: '！', kind: 'punctuation', language: 'other' },
      { text: '42', kind: 'number', language: 'other' },
    ])
  })

  test('keeps apostrophes and hyphens inside English words', () => {
    expect(segmentText("can't e-mail")).toEqual([
      { text: "can't", kind: 'latin', language: 'en' },
      { text: ' ', kind: 'space', language: 'other' },
      { text: 'e-mail', kind: 'latin', language: 'en' },
    ])
  })
})

describe('createMissingAnnotation', () => {
  test('returns a normalized missing annotation shape', () => {
    expect(
      createMissingAnnotation({
        text: 'foobar',
        kind: 'latin',
        language: 'en',
      }),
    ).toEqual({
      text: 'foobar',
      kind: 'latin',
      language: 'en',
      pronunciation: null,
      status: 'missing',
      source: 'fallback',
    })
  })
})

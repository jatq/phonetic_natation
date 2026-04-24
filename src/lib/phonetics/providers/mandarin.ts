import { pinyin } from 'pinyin-pro'
import { createMissingAnnotation } from '../fallback'
import type { AnnotatedToken, TextSegment } from '../types'

export async function annotateMandarinSegment(
  segment: TextSegment,
): Promise<AnnotatedToken[]> {
  const syllables = pinyin(segment.text, { type: 'array' })
  const characters = Array.from(segment.text)

  return characters.map((character, index) => {
    const pronunciation = syllables[index]

    if (!pronunciation) {
      return createMissingAnnotation({
        text: character,
        kind: 'han',
        language: 'zh',
      })
    }

    return {
      text: character,
      kind: 'han',
      language: 'zh',
      pronunciation,
      status: 'ready',
      source: 'mandarin',
    }
  })
}

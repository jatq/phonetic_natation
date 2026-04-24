import { getJyutpingList } from 'to-jyutping'
import { createMissingAnnotation } from '../fallback'
import type { AnnotatedToken, TextSegment } from '../types'

export async function annotateCantoneseSegment(
  segment: TextSegment,
): Promise<AnnotatedToken[]> {
  return getJyutpingList(segment.text).map(([character, pronunciation]) => {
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
      source: 'cantonese',
    } satisfies AnnotatedToken
  })
}

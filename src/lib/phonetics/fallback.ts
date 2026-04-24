import type { AnnotatedToken, TextSegment } from './types'

export function createMissingAnnotation(segment: TextSegment): AnnotatedToken {
  return {
    ...segment,
    pronunciation: null,
    status: 'missing',
    source: 'fallback',
  }
}

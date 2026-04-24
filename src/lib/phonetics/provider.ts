import { createMissingAnnotation } from './fallback'
import { annotateCantoneseSegment } from './providers/cantonese'
import { annotateEnglishSegment } from './providers/english'
import { annotateMandarinSegment } from './providers/mandarin'
import type { AnnotatedToken, TextSegment } from './types'

export type PronunciationMode = 'mandarin' | 'cantonese'

export interface PronunciationProvider {
  annotate(segment: TextSegment): Promise<AnnotatedToken[]>
}

export interface ProviderRegistry {
  mandarin: PronunciationProvider
  cantonese: PronunciationProvider
  english: PronunciationProvider
}

const defaultProviders: ProviderRegistry = {
  mandarin: { annotate: annotateMandarinSegment },
  cantonese: { annotate: annotateCantoneseSegment },
  english: { annotate: annotateEnglishSegment },
}

export function createProviderRegistry(
  overrides: Partial<ProviderRegistry> = {},
): ProviderRegistry {
  return {
    ...defaultProviders,
    ...overrides,
  }
}

export async function annotateSegments(
  segments: TextSegment[],
  mode: PronunciationMode,
  registry: ProviderRegistry = defaultProviders,
): Promise<AnnotatedToken[]> {
  const annotated = await Promise.all(
    segments.map(async (segment) => {
      if (segment.kind === 'han') {
        return registry[mode].annotate(segment)
      }

      if (segment.kind === 'latin') {
        return registry.english.annotate(segment)
      }

      return [createMissingAnnotation(segment)]
    }),
  )

  return annotated.flat()
}

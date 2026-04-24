import { arpabetToIpa } from '../arpabetToIpa'
import { createMissingAnnotation } from '../fallback'
import type { AnnotatedToken, TextSegment } from '../types'

let dictionaryPromise: Promise<Record<string, string[][]>> | null = null

async function getDictionary() {
  if (!dictionaryPromise) {
    dictionaryPromise = import('@lunarisapp/cmudict').then(
      (module) => module.default.dict(),
    )
  }

  return dictionaryPromise
}

export async function annotateEnglishSegment(
  segment: TextSegment,
): Promise<AnnotatedToken[]> {
  const dictionary = await getDictionary()
  const pronunciations = dictionary[segment.text.toLowerCase()]

  if (!pronunciations?.length) {
    return [createMissingAnnotation(segment)]
  }

  return [
    {
      ...segment,
      pronunciation: arpabetToIpa(pronunciations[0]),
      status: 'ready',
      source: 'english',
    } satisfies AnnotatedToken,
  ]
}

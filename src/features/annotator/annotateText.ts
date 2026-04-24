import {
  annotateSegments,
  createProviderRegistry,
  type PronunciationMode,
  type ProviderRegistry,
} from '../../lib/phonetics/provider'
import { segmentText } from '../../lib/phonetics/segmentText'
import type { AnnotatedToken } from '../../lib/phonetics/types'

export async function annotateText(
  input: string,
  mode: PronunciationMode,
  registry: ProviderRegistry = createProviderRegistry(),
): Promise<AnnotatedToken[]> {
  return annotateSegments(segmentText(input), mode, registry)
}

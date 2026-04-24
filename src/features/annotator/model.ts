import type { PronunciationMode } from '../../lib/phonetics/provider'
import type { AnnotatedToken } from '../../lib/phonetics/types'

export type AnnotationMode = PronunciationMode

export type ResultViewMode = 'inline' | 'cards'

export interface AnnotationResult {
  tokens: AnnotatedToken[]
}

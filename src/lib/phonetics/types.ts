export type SegmentKind =
  | 'han'
  | 'latin'
  | 'number'
  | 'space'
  | 'punctuation'

export type SegmentLanguage = 'zh' | 'en' | 'other'

export type AnnotationStatus = 'ready' | 'missing'

export type AnnotationSource =
  | 'mandarin'
  | 'cantonese'
  | 'english'
  | 'fallback'

export interface TextSegment {
  text: string
  kind: SegmentKind
  language: SegmentLanguage
}

export interface AnnotatedToken extends TextSegment {
  pronunciation: string | null
  status: AnnotationStatus
  source: AnnotationSource
  candidates?: string[]
}

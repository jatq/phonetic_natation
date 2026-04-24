import type { SegmentKind, SegmentLanguage, TextSegment } from './types'

const HAN_REGEX = /\p{Script=Han}/u
const LATIN_REGEX = /\p{Script=Latin}/u
const NUMBER_REGEX = /\p{Number}/u
const SPACE_REGEX = /\s/u

function isLatinCharacter(character: string | undefined): boolean {
  return Boolean(character && LATIN_REGEX.test(character))
}

function isLatinJoiner(
  character: string,
  previousCharacter: string | undefined,
  nextCharacter: string | undefined,
): boolean {
  if (character !== "'" && character !== '-') {
    return false
  }

  return isLatinCharacter(previousCharacter) && isLatinCharacter(nextCharacter)
}

function getSegmentKind(
  character: string,
  previousCharacter?: string,
  nextCharacter?: string,
): SegmentKind {
  if (HAN_REGEX.test(character)) {
    return 'han'
  }

  if (
    LATIN_REGEX.test(character) ||
    isLatinJoiner(character, previousCharacter, nextCharacter)
  ) {
    return 'latin'
  }

  if (NUMBER_REGEX.test(character)) {
    return 'number'
  }

  if (SPACE_REGEX.test(character)) {
    return 'space'
  }

  return 'punctuation'
}

function getLanguage(kind: SegmentKind): SegmentLanguage {
  if (kind === 'han') {
    return 'zh'
  }

  if (kind === 'latin') {
    return 'en'
  }

  return 'other'
}

export function segmentText(input: string): TextSegment[] {
  if (!input) {
    return []
  }

  const characters = Array.from(input)
  const segments: TextSegment[] = []
  let currentText = ''
  let currentKind: SegmentKind | null = null

  for (const [index, character] of characters.entries()) {
    const nextKind = getSegmentKind(
      character,
      characters[index - 1],
      characters[index + 1],
    )

    if (currentKind === nextKind) {
      currentText += character
      continue
    }

    if (currentKind !== null) {
      segments.push({
        text: currentText,
        kind: currentKind,
        language: getLanguage(currentKind),
      })
    }

    currentKind = nextKind
    currentText = character
  }

  if (currentKind !== null) {
    segments.push({
      text: currentText,
      kind: currentKind,
      language: getLanguage(currentKind),
    })
  }

  return segments
}

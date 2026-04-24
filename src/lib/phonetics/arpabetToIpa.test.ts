import { describe, expect, test } from 'vitest'
import { arpabetToIpa } from './arpabetToIpa'

describe('arpabetToIpa', () => {
  test('converts a simple CMU pronunciation sequence into IPA', () => {
    expect(arpabetToIpa(['HH', 'AH0', 'L', 'OW1'])).toBe('həloʊ')
  })

  test('drops ARPABET stress digits while preserving vowel quality', () => {
    expect(arpabetToIpa(['W', 'ER1', 'L', 'D'])).toBe('wɝld')
  })

  test('keeps stressed AH vowels distinct from unstressed schwa', () => {
    expect(arpabetToIpa(['B', 'AH1', 'T'])).toBe('bʌt')
    expect(arpabetToIpa(['B', 'AH0', 'T'])).toBe('bət')
  })
})

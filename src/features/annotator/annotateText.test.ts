import { describe, expect, test } from 'vitest'
import { createProviderRegistry } from '../../lib/phonetics/provider'
import { annotateText } from './annotateText'

describe('annotateText', () => {
  test('annotates Mandarin pinyin for Chinese input', async () => {
    await expect(annotateText('你好', 'mandarin')).resolves.toEqual([
      {
        text: '你',
        kind: 'han',
        language: 'zh',
        pronunciation: 'nǐ',
        status: 'ready',
        source: 'mandarin',
      },
      {
        text: '好',
        kind: 'han',
        language: 'zh',
        pronunciation: 'hǎo',
        status: 'ready',
        source: 'mandarin',
      },
    ])
  })

  test('annotates Jyutping for Chinese input in Cantonese mode', async () => {
    await expect(annotateText('你好', 'cantonese')).resolves.toEqual([
      {
        text: '你',
        kind: 'han',
        language: 'zh',
        pronunciation: 'nei5',
        status: 'ready',
        source: 'cantonese',
      },
      {
        text: '好',
        kind: 'han',
        language: 'zh',
        pronunciation: 'hou2',
        status: 'ready',
        source: 'cantonese',
      },
    ])
  })

  test('annotates English words as IPA while keeping spaces', async () => {
    await expect(annotateText('hello world', 'mandarin')).resolves.toEqual([
      {
        text: 'hello',
        kind: 'latin',
        language: 'en',
        pronunciation: 'həloʊ',
        status: 'ready',
        source: 'english',
      },
      {
        text: ' ',
        kind: 'space',
        language: 'other',
        pronunciation: null,
        status: 'missing',
        source: 'fallback',
      },
      {
        text: 'world',
        kind: 'latin',
        language: 'en',
        pronunciation: 'wɝld',
        status: 'ready',
        source: 'english',
      },
    ])
  })

  test('falls back gracefully when no pronunciation entry exists', async () => {
    await expect(annotateText('xyzzy', 'mandarin')).resolves.toEqual([
      {
        text: 'xyzzy',
        kind: 'latin',
        language: 'en',
        pronunciation: null,
        status: 'missing',
        source: 'fallback',
      },
    ])
  })

  test('keeps contractions and hyphenated English words intact for dictionary lookup', async () => {
    await expect(annotateText("can't e-mail", 'mandarin')).resolves.toEqual([
      {
        text: "can't",
        kind: 'latin',
        language: 'en',
        pronunciation: 'kænt',
        status: 'ready',
        source: 'english',
      },
      {
        text: ' ',
        kind: 'space',
        language: 'other',
        pronunciation: null,
        status: 'missing',
        source: 'fallback',
      },
      {
        text: 'e-mail',
        kind: 'latin',
        language: 'en',
        pronunciation: 'imeɪl',
        status: 'ready',
        source: 'english',
      },
    ])
  })

  test('accepts provider overrides for future service integrations', async () => {
    const registry = createProviderRegistry({
      english: {
        annotate: async (segment) => [
          {
            ...segment,
            pronunciation: 'demo-service',
            status: 'ready',
            source: 'english',
          },
        ],
      },
    })

    await expect(annotateText('hello', 'mandarin', registry)).resolves.toEqual([
      {
        text: 'hello',
        kind: 'latin',
        language: 'en',
        pronunciation: 'demo-service',
        status: 'ready',
        source: 'english',
      },
    ])
  })
})

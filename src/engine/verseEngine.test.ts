import { describe, expect, it } from 'vitest'
import { VERSES } from '../data/verses'
import { pickVerse, shouldShowVerse } from './verseEngine'

describe('shouldShowVerse', () => {
  it('aparece solo con conteo par > 0, con siguiente estación, acción continue y sin aumento', () => {
    expect(
      shouldShowVerse({
        completedCount: 2,
        hasNext: true,
        lastDelta: -1,
        action: 'continue',
      }),
    ).toBe(true)

    expect(
      shouldShowVerse({
        completedCount: 4,
        hasNext: true,
        lastDelta: 0,
        action: 'continue',
      }),
    ).toBe(true)

    expect(
      shouldShowVerse({
        completedCount: 6,
        hasNext: true,
        lastDelta: null,
        action: 'continue',
      }),
    ).toBe(true)
  })

  it('no aparece con conteo 0 o impar', () => {
    expect(
      shouldShowVerse({ completedCount: 0, hasNext: true, lastDelta: -1, action: 'continue' }),
    ).toBe(false)
    expect(
      shouldShowVerse({ completedCount: 1, hasNext: true, lastDelta: -1, action: 'continue' }),
    ).toBe(false)
    expect(
      shouldShowVerse({ completedCount: 3, hasNext: true, lastDelta: 0, action: 'continue' }),
    ).toBe(false)
  })

  it('no aparece si action es stop', () => {
    expect(
      shouldShowVerse({ completedCount: 2, hasNext: true, lastDelta: -1, action: 'stop' }),
    ).toBe(false)
  })

  it('no aparece si no hay siguiente estación', () => {
    expect(
      shouldShowVerse({ completedCount: 2, hasNext: false, lastDelta: -1, action: 'continue' }),
    ).toBe(false)
  })

  it('no aparece si la ansiedad subió (lastDelta > 0)', () => {
    expect(
      shouldShowVerse({ completedCount: 2, hasNext: true, lastDelta: 1, action: 'continue' }),
    ).toBe(false)
  })
})

describe('pickVerse', () => {
  it('no repite ningún versículo hasta agotar las 20 entradas y luego reinicia la bolsa', () => {
    let seen: string[] = []
    const pickedIds: string[] = []

    for (let i = 0; i < VERSES.length; i += 1) {
      const result = pickVerse(seen, () => 0)
      pickedIds.push(result.verse.id)
      seen = result.nextSeenIds
    }

    expect(new Set(pickedIds).size).toBe(VERSES.length)
    expect(seen).toHaveLength(VERSES.length)

    // Al agotar las 20, se reinicia la bolsa
    const afterReset = pickVerse(seen, () => 0)
    expect(afterReset.nextSeenIds).toHaveLength(1)
    expect(afterReset.verse.id).toBe(VERSES[0].id)
  })
})
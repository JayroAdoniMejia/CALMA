import { VERSES, type Verse } from '../data/verses'

export interface ShouldShowVerseParams {
  completedCount: number
  hasNext: boolean
  lastDelta: number | null
  action: 'continue' | 'stop'
}

export function shouldShowVerse({
  completedCount,
  hasNext,
  lastDelta,
  action,
}: ShouldShowVerseParams): boolean {
  if (action !== 'continue') return false
  if (!hasNext) return false
  if (lastDelta !== null && lastDelta > 0) return false
  if (completedCount <= 0) return false
  return completedCount % 2 === 0
}

export interface PickVerseResult {
  verse: Verse
  nextSeenIds: string[]
}

export function pickVerse(
  seenIds: string[],
  rng: () => number = Math.random,
): PickVerseResult {
  const seenSet = new Set(seenIds)
  let pool = VERSES.filter((v) => !seenSet.has(v.id))
  let baseSeenIds = seenIds

  if (pool.length === 0) {
    pool = VERSES
    baseSeenIds = []
  }

  const raw = rng()
  const clamped = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999999) : 0
  const index = Math.floor(clamped * pool.length)
  const verse = pool[index]

  return {
    verse,
    nextSeenIds: [...baseSeenIds, verse.id],
  }
}
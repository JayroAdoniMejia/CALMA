import type {
    AnxietyMeasurement,
    AnxietyScore,
    TrendCategory,
  } from '../types/anxiety'
  
  export interface SessionSummaryMetrics {
    initialScore: AnxietyScore | null
    latestScore: AnxietyScore | null
    netChangeFromInitial: number | null
    completedCount: number
    skippedCount: number
    techniquesUsed: string[]
    durationSeconds: number
  }
  
  export function calculateDelta(
    previousScore: AnxietyScore,
    newScore: AnxietyScore,
  ): number {
    return newScore - previousScore
  }
  
  export function classifyTrend(
    previousScore: AnxietyScore,
    newScore: AnxietyScore,
  ): TrendCategory {
    const diff = previousScore - newScore
  
    if (diff >= 2) return 'decreased-2-or-more'
    if (diff === 1) return 'decreased-1'
    if (newScore > previousScore) return 'increased'
    return 'unchanged'
  }
  
  export function computeSessionSummary(params: {
    initialScore: AnxietyScore | null
    currentScore: AnxietyScore | null
    measurements: AnxietyMeasurement[]
    completedStepIds: string[]
    skippedStepIds: string[]
    techniqueLabels: string[]
    startedAt: string | null
    finishedAt: string | null
  }): SessionSummaryMetrics {
    const latestFromMeasurements =
      params.measurements.length > 0
        ? params.measurements[params.measurements.length - 1].score
        : params.currentScore
  
    const latestScore = latestFromMeasurements ?? params.initialScore
    const netChangeFromInitial =
      params.initialScore !== null && latestScore !== null
        ? latestScore - params.initialScore
        : null
  
    const startMs = params.startedAt ? Date.parse(params.startedAt) : NaN
    const endMs = params.finishedAt ? Date.parse(params.finishedAt) : Date.now()
    const durationSeconds =
      Number.isFinite(startMs) && Number.isFinite(endMs) && endMs >= startMs
        ? Math.max(1, Math.round((endMs - startMs) / 1000))
        : 0
  
    return {
      initialScore: params.initialScore,
      latestScore,
      netChangeFromInitial,
      completedCount: params.completedStepIds.length,
      skippedCount: params.skippedStepIds.length,
      techniquesUsed: Array.from(new Set(params.techniqueLabels)),
      durationSeconds,
    }
  }
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { getProtocolById } from '../data/protocols'
import {
  advanceToNextStep,
  applyAlternativeTechnique,
  completeCurrentStepAndRequestReassessment,
  createInitialSessionState,
  finishSessionEarly,
  jumpToStep,
  recordPostStepMeasurement,
  skipCurrentStep,
  startProtocolSession,
  type ProtocolSessionOptions,
} from '../engine/protocolEngine'
import { computeSessionSummary } from '../engine/progressCalculator'
import { pickVerse, shouldShowVerse } from '../engine/verseEngine'
import type { Verse } from '../data/verses'
import type { AnxietyScore, CalmSessionState, ExerciseKey } from '../types/anxiety'

const NEXT_STEP_LABEL = 'Encuentra tu siguiente paso'

function resolveExerciseLabel(
  exerciseKey: ExerciseKey | undefined,
  fallbackLabel: string,
): string {
  if (exerciseKey === 'cognitive-restructuring') {
    return NEXT_STEP_LABEL
  }
  return fallbackLabel
}

function parseTimestampMs(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    return value
  }
  if (typeof value === 'string') {
    const parsed = Date.parse(value)
    if (Number.isFinite(parsed) && parsed > 0) {
      return parsed
    }
  }
  if (value instanceof Date) {
    const ms = value.getTime()
    if (Number.isFinite(ms) && ms > 0) {
      return ms
    }
  }
  return null
}

function getOptionalElapsedSeconds(metrics: unknown): number | null {
  if (!metrics || typeof metrics !== 'object') return null
  const record = metrics as Record<string, unknown>
  if (typeof record.elapsedSeconds === 'number' && Number.isFinite(record.elapsedSeconds)) {
    return record.elapsedSeconds
  }
  if (typeof record.durationSeconds === 'number' && Number.isFinite(record.durationSeconds)) {
    return record.durationSeconds
  }
  return null
}

function getLastDelta(session: CalmSessionState): number | null {
  if (session.measurements.length < 2) {
    if (session.lastDecision?.trend === 'increased') return 1
    return null
  }
  const prev = session.measurements[session.measurements.length - 2].score
  const curr = session.measurements[session.measurements.length - 1].score
  return curr - prev
}

function shuffleSteps<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    const temp = copy[i]
    copy[i] = copy[j]
    copy[j] = temp
  }
  return copy
}

function shuffleWithoutImmediateRepeat<T extends { id: string }>(
  items: readonly T[],
  previousOrderIds: readonly string[],
): T[] {
  if (items.length <= 1) return [...items]
  const prevKey = previousOrderIds.join('|')
  let candidate = shuffleSteps(items)
  let attempts = 0

  while (attempts < 5 && candidate.map((s) => s.id).join('|') === prevKey) {
    candidate = shuffleSteps(items)
    attempts += 1
  }

  return candidate
}

export function useCalmProtocol() {
  const [session, setSession] = useState<CalmSessionState>(() =>
    createInitialSessionState(),
  )

  // Respaldo exclusivo en memoria de sesión (sin localStorage ni red)
  const sessionStartMsRef = useRef<number | null>(null)
  const lastOrderRef = useRef<string[]>([])
  const [optionalExercisesEnabled, setOptionalExercisesEnabled] = useState<boolean>(false)
  const [completedExercisesLog, setCompletedExercisesLog] = useState<string[]>([])
  const [stepTitlesById, setStepTitlesById] = useState<Record<string, string>>({})
  const [nowTickMs, setNowTickMs] = useState<number>(() => Date.now())

  // Estado en memoria para «Un versículo para ti» (sin localStorage ni red)
  const [seenVerseIds, setSeenVerseIds] = useState<string[]>([])
  const [activeVerse, setActiveVerse] = useState<Verse | null>(null)

  useEffect(() => {
    const parsedStart = parseTimestampMs(session.startedAt)
    if (parsedStart !== null && sessionStartMsRef.current === null) {
      sessionStartMsRef.current = parsedStart
    }
  }, [session.startedAt])

  useEffect(() => {
    const hasStarted = sessionStartMsRef.current !== null || session.startedAt !== null
    const isFinished = session.finishedAt !== null
    if (!hasStarted || isFinished) return

    const timer = window.setInterval(() => {
      setNowTickMs(Date.now())
    }, 1000)

    return () => window.clearInterval(timer)
  }, [session.startedAt, session.finishedAt])

  const activeProtocol = useMemo(
    () => (session.activeProtocolId ? getProtocolById(session.activeProtocolId) : null),
    [session.activeProtocolId],
  )

  const currentStep = useMemo(
    () => session.steps[session.currentStepIndex] ?? null,
    [session.steps, session.currentStepIndex],
  )

  const mergedTechniqueLabels = useMemo(() => {
    const fromSessionSteps = session.steps
      .filter((s) => session.completedStepIds.includes(s.id))
      .map((s) => resolveExerciseLabel(s.exerciseKey, s.shortLabel))

    const fromMap = session.completedStepIds
      .map((id) => stepTitlesById[id])
      .filter((label): label is string => Boolean(label))

    return Array.from(
      new Set([...completedExercisesLog, ...fromMap, ...fromSessionSteps].filter(Boolean)),
    )
  }, [session.steps, session.completedStepIds, completedExercisesLog, stepTitlesById])

  const summary = useMemo(() => {
    const startMs = parseTimestampMs(session.startedAt) ?? sessionStartMsRef.current
    const finishMs = parseTimestampMs(session.finishedAt)
    const computedElapsedSec =
      startMs !== null
        ? Math.max(0, Math.floor(((finishMs ?? nowTickMs) - startMs) / 1000))
        : 0

    const baseSummary = computeSessionSummary({
      initialScore: session.initialScore,
      currentScore: session.currentScore,
      measurements: session.measurements,
      completedStepIds: session.completedStepIds,
      skippedStepIds: session.skippedStepIds,
      techniqueLabels: mergedTechniqueLabels,
      startedAt: session.startedAt,
      finishedAt: session.finishedAt,
    })

    const metricsElapsed = getOptionalElapsedSeconds(baseSummary)
    const resolvedElapsedSec =
      metricsElapsed !== null && metricsElapsed > 0
        ? metricsElapsed
        : computedElapsedSec

    return {
      ...baseSummary,
      elapsedSeconds: resolvedElapsedSec,
      startedAtMs: startMs,
      completedExercises: mergedTechniqueLabels,
      completedStepIds: session.completedStepIds,
      stepTitlesById,
      optionalExercisesEnabled,
    }
  }, [
    session.initialScore,
    session.currentScore,
    session.measurements,
    session.completedStepIds,
    session.skippedStepIds,
    session.startedAt,
    session.finishedAt,
    mergedTechniqueLabels,
    stepTitlesById,
    nowTickMs,
    optionalExercisesEnabled,
  ])

  const startWithScore = useCallback(
    (score: AnxietyScore, options?: ProtocolSessionOptions) => {
      const allowOptional = options?.allowOptionalWhenZero ?? optionalExercisesEnabled
      const startedNow = Date.now()
      sessionStartMsRef.current = startedNow
      setNowTickMs(startedNow)
      setCompletedExercisesLog([])
      setStepTitlesById({})
      setSeenVerseIds([])
      setActiveVerse(null)

      const initialSession = startProtocolSession(
        score,
        new Date(startedNow).toISOString(),
        {
          allowOptionalWhenZero: allowOptional,
        },
      )

      const shuffledSteps =
        initialSession.steps.length > 1
          ? shuffleWithoutImmediateRepeat(initialSession.steps, lastOrderRef.current)
          : initialSession.steps

      if (shuffledSteps.length > 1) {
        lastOrderRef.current = shuffledSteps.map((s) => s.id)
      }

      const shuffledSession: CalmSessionState =
        shuffledSteps.length > 1
          ? {
              ...initialSession,
              steps: shuffledSteps,
              currentStepIndex: 0,
            }
          : initialSession

      setSession(shuffledSession)
    },
    [optionalExercisesEnabled],
  )

  const enableOptionalExercises = useCallback(() => {
    setOptionalExercisesEnabled(true)
    setSession((prev) => {
      if (prev.initialScore === 0 && prev.steps.length === 0) {
        const startIso = prev.startedAt ?? new Date().toISOString()
        const optionalSession = startProtocolSession(0, startIso, {
          allowOptionalWhenZero: true,
        })
        if (optionalSession.steps.length > 1) {
          const shuffledSteps = shuffleWithoutImmediateRepeat(
            optionalSession.steps,
            lastOrderRef.current,
          )
          lastOrderRef.current = shuffledSteps.map((s) => s.id)
          return {
            ...optionalSession,
            steps: shuffledSteps,
            currentStepIndex: 0,
          }
        }
        return optionalSession
      }
      return prev
    })
  }, [])

  const openReassessment = useCallback(() => {
    setActiveVerse(null)
    setSession((prev) => {
      const active = prev.steps[prev.currentStepIndex]
      if (active) {
        const label = resolveExerciseLabel(active.exerciseKey, active.shortLabel)
        setCompletedExercisesLog((log) => (log.includes(label) ? log : [...log, label]))
        setStepTitlesById((map) => ({ ...map, [active.id]: label }))
      }
      return completeCurrentStepAndRequestReassessment(prev)
    })
  }, [])

  const submitReassessment = useCallback(
    (newScore: AnxietyScore, options?: ProtocolSessionOptions) => {
      const allowOptional = options?.allowOptionalWhenZero ?? optionalExercisesEnabled
      setSession((prev) =>
        recordPostStepMeasurement(prev, newScore, new Date().toISOString(), {
          allowOptionalWhenZero: allowOptional,
        }),
      )
    },
    [optionalExercisesEnabled],
  )

  const chooseAlternative = useCallback((exerciseKey: ExerciseKey) => {
    setActiveVerse(null)
    setSession((prev) => applyAlternativeTechnique(prev, exerciseKey))
  }, [])

  const goNextStep = useCallback(() => {
    setNowTickMs(Date.now())
    const hasNext = session.currentStepIndex + 1 < session.steps.length
    const completedCount = session.completedStepIds.length
    const lastDelta = getLastDelta(session)

    if (
      shouldShowVerse({
        completedCount,
        hasNext,
        lastDelta,
        action: 'continue',
      })
    ) {
      const { verse, nextSeenIds } = pickVerse(seenVerseIds)
      setSeenVerseIds(nextSeenIds)
      setActiveVerse(verse)
      return
    }

    setActiveVerse(null)
    setSession((prev) => {
      const next = advanceToNextStep(prev)
      if (next === prev && prev.phase === 'post-step-reassessment') {
        return finishSessionEarly(prev)
      }
      return next
    })
  }, [session, seenVerseIds])

  const continueFromVerse = useCallback(() => {
    setNowTickMs(Date.now())
    setActiveVerse(null)
    setSession((prev) => {
      const next = advanceToNextStep(prev)
      if (next === prev && prev.phase === 'post-step-reassessment') {
        return finishSessionEarly(prev)
      }
      return next
    })
  }, [])

  const skipStep = useCallback(() => {
    setActiveVerse(null)
    setSession((prev) => skipCurrentStep(prev))
  }, [])

  const selectStation = useCallback((index: number) => {
    setActiveVerse(null)
    setSession((prev) => jumpToStep(prev, index))
  }, [])

  const finishEarly = useCallback(() => {
    setNowTickMs(Date.now())
    setActiveVerse(null)
    setSession((prev) => finishSessionEarly(prev))
  }, [])

  const resetSession = useCallback(() => {
    sessionStartMsRef.current = null
    setOptionalExercisesEnabled(false)
    setCompletedExercisesLog([])
    setStepTitlesById({})
    setSeenVerseIds([])
    setActiveVerse(null)
    setNowTickMs(Date.now())
    setSession(createInitialSessionState())
  }, [])

  return {
    session,
    activeProtocol,
    currentStep,
    summary,
    optionalExercisesEnabled,
    activeVerse,
    seenVerseIds,
    startWithScore,
    enableOptionalExercises,
    openReassessment,
    submitReassessment,
    chooseAlternative,
    goNextStep,
    continueFromVerse,
    skipStep,
    selectStation,
    finishEarly,
    resetSession,
  }
}
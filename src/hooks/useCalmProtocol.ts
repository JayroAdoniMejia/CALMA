import { useCallback, useMemo, useState } from 'react'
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
} from '../engine/protocolEngine'
import { computeSessionSummary } from '../engine/progressCalculator'
import type { AnxietyScore, CalmSessionState, ExerciseKey } from '../types/anxiety'

export function useCalmProtocol() {
  const [session, setSession] = useState<CalmSessionState>(() =>
    createInitialSessionState(),
  )

  const activeProtocol = useMemo(
    () => (session.activeProtocolId ? getProtocolById(session.activeProtocolId) : null),
    [session.activeProtocolId],
  )

  const currentStep = useMemo(
    () => session.steps[session.currentStepIndex] ?? null,
    [session.steps, session.currentStepIndex],
  )

  const summary = useMemo(
    () =>
      computeSessionSummary({
        initialScore: session.initialScore,
        currentScore: session.currentScore,
        measurements: session.measurements,
        completedStepIds: session.completedStepIds,
        skippedStepIds: session.skippedStepIds,
        techniqueLabels: session.steps
          .filter((s) => session.completedStepIds.includes(s.id))
          .map((s) => s.shortLabel),
        startedAt: session.startedAt,
        finishedAt: session.finishedAt,
      }),
    [session],
  )

  const startWithScore = useCallback((score: AnxietyScore) => {
    setSession(startProtocolSession(score))
  }, [])

  const openReassessment = useCallback(() => {
    setSession((prev) => completeCurrentStepAndRequestReassessment(prev))
  }, [])

  const submitReassessment = useCallback((newScore: AnxietyScore) => {
    setSession((prev) => recordPostStepMeasurement(prev, newScore))
  }, [])

  const chooseAlternative = useCallback((exerciseKey: ExerciseKey) => {
    setSession((prev) => applyAlternativeTechnique(prev, exerciseKey))
  }, [])

  const goNextStep = useCallback(() => {
    setSession((prev) => advanceToNextStep(prev))
  }, [])

  const skipStep = useCallback(() => {
    setSession((prev) => skipCurrentStep(prev))
  }, [])

  const selectStation = useCallback((index: number) => {
    setSession((prev) => jumpToStep(prev, index))
  }, [])

  const finishEarly = useCallback(() => {
    setSession((prev) => finishSessionEarly(prev))
  }, [])

  const resetSession = useCallback(() => {
    setSession(createInitialSessionState())
  }, [])

  return {
    session,
    activeProtocol,
    currentStep,
    summary,
    startWithScore,
    openReassessment,
    submitReassessment,
    chooseAlternative,
    goNextStep,
    skipStep,
    selectStation,
    finishEarly,
    resetSession,
  }
}
import type {
  AnxietyMeasurement,
  AnxietyScore,
  CalmSessionState,
  ExerciseKey,
  ProtocolStepDefinition,
} from '../types/anxiety'
import { calculateDelta } from './progressCalculator'
import {
  evaluatePostStepDecision,
  resolveProtocolForScore,
  selectInitialProtocol,
} from './recommendationEngine'

export interface ProtocolSessionOptions {
  allowOptionalWhenZero?: boolean
}

export function createInitialSessionState(): CalmSessionState {
  return {
    phase: 'assessment',
    initialScore: null,
    currentScore: null,
    activeProtocolId: null,
    steps: [],
    currentStepIndex: 0,
    completedStepIds: [],
    skippedStepIds: [],
    usedExerciseKeys: [],
    measurements: [],
    lastDecision: null,
    startedAt: null,
    finishedAt: null,
  }
}

export function startProtocolSession(
  initialScore: AnxietyScore,
  nowIso: string = new Date().toISOString(),
  options?: ProtocolSessionOptions,
): CalmSessionState {
  const zeroResolution = resolveProtocolForScore(initialScore, options)

  if (zeroResolution.shouldSkipExercises) {
    return {
      phase: 'completed',
      initialScore,
      currentScore: initialScore,
      activeProtocolId: null,
      steps: [],
      currentStepIndex: 0,
      completedStepIds: [],
      skippedStepIds: [],
      usedExerciseKeys: [],
      measurements: [],
      lastDecision: {
        trend: 'unchanged',
        action: 'complete-session',
        message: 'No registras ansiedad en este momento (0/10).',
        subMessage:
          'No necesitas realizar ejercicios ahora. Puedes ir al resumen o explorar una práctica opcional si lo deseas.',
        canFinishEarly: true,
        shouldStopCurrentStep: true,
        showSupportResources: false,
      },
      startedAt: nowIso,
      finishedAt: nowIso,
    }
  }

  const protocol = selectInitialProtocol(initialScore)
  const firstStep = protocol.steps[0]

  return {
    phase: firstStep ? 'active-step' : 'completed',
    initialScore,
    currentScore: initialScore,
    activeProtocolId: protocol.id,
    steps: protocol.steps,
    currentStepIndex: 0,
    completedStepIds: [],
    skippedStepIds: [],
    usedExerciseKeys: firstStep ? [firstStep.exerciseKey] : [],
    measurements: [],
    lastDecision: null,
    startedAt: nowIso,
    finishedAt: firstStep ? null : nowIso,
  }
}

export function completeCurrentStepAndRequestReassessment(
  state: CalmSessionState,
): CalmSessionState {
  if (state.phase !== 'active-step' || !state.steps[state.currentStepIndex]) {
    return state
  }
  return {
    ...state,
    phase: 'post-step-reassessment',
  }
}

export function recordPostStepMeasurement(
  state: CalmSessionState,
  newScore: AnxietyScore,
  nowIso: string = new Date().toISOString(),
  options?: ProtocolSessionOptions,
): CalmSessionState {
  if (
    !state.activeProtocolId ||
    state.initialScore === null ||
    state.currentScore === null
  ) {
    return state
  }

  const currentStep = state.steps[state.currentStepIndex]
  if (!currentStep) return state

  const protocol = selectInitialProtocol(state.initialScore)
  const remainingSteps = state.steps.slice(state.currentStepIndex + 1)
  const hasMoreSteps = remainingSteps.length > 0

  const measurement: AnxietyMeasurement = {
    stepId: currentStep.id,
    stepTitle: currentStep.stationTitle,
    score: newScore,
    previousScore: state.currentScore,
    deltaFromPrevious: calculateDelta(state.currentScore, newScore),
    deltaFromInitial: calculateDelta(state.initialScore, newScore),
    recordedAt: nowIso,
  }

  const nextUsedKeys: ExerciseKey[] = Array.from(
    new Set([...state.usedExerciseKeys, currentStep.exerciseKey]),
  )

  const decision = evaluatePostStepDecision({
    protocol,
    currentStep,
    remainingSteps,
    previousScore: state.currentScore,
    newScore,
    usedExerciseKeys: nextUsedKeys,
    hasMoreSteps,
    allowOptionalWhenZero: options?.allowOptionalWhenZero,
  })

  const completedStepIds =
    !decision.shouldStopCurrentStep &&
    !state.completedStepIds.includes(currentStep.id)
      ? [...state.completedStepIds, currentStep.id]
      : state.completedStepIds

  return {
    ...state,
    currentScore: newScore,
    completedStepIds,
    usedExerciseKeys: nextUsedKeys,
    measurements: [...state.measurements, measurement],
    lastDecision: decision,
    phase: 'post-step-reassessment',
  }
}

export function applyAlternativeTechnique(
  state: CalmSessionState,
  alternativeKey: ExerciseKey,
): CalmSessionState {
  const currentStep = state.steps[state.currentStepIndex]
  if (!currentStep) return state

  const updatedStep: ProtocolStepDefinition = {
    ...currentStep,
    id: `${currentStep.id}-alt-${state.usedExerciseKeys.length + 1}`,
    exerciseKey: alternativeKey,
    stationTitle: 'Alternativa sugerida',
    shortLabel: 'Alternativa sugerida',
    optional: false,
  }

  const nextSteps = state.steps.map((step, idx) =>
    idx === state.currentStepIndex ? updatedStep : step,
  )

  return {
    ...state,
    steps: nextSteps,
    usedExerciseKeys: Array.from(
      new Set([...state.usedExerciseKeys, alternativeKey]),
    ),
    lastDecision: null,
    phase: 'active-step',
  }
}

export function advanceToNextStep(
  state: CalmSessionState,
  nowIso: string = new Date().toISOString(),
): CalmSessionState {
  const currentStep = state.steps[state.currentStepIndex]
  const completedStepIds =
    currentStep && !state.completedStepIds.includes(currentStep.id)
      ? [...state.completedStepIds, currentStep.id]
      : state.completedStepIds

  const nextIndex = state.currentStepIndex + 1
  if (nextIndex >= state.steps.length) {
    return {
      ...state,
      completedStepIds,
      currentStepIndex: state.steps.length,
      lastDecision: null,
      phase: 'completed',
      finishedAt: nowIso,
    }
  }

  const nextStep = state.steps[nextIndex]
  return {
    ...state,
    completedStepIds,
    currentStepIndex: nextIndex,
    usedExerciseKeys: Array.from(
      new Set([...state.usedExerciseKeys, nextStep.exerciseKey]),
    ),
    lastDecision: null,
    phase: 'active-step',
  }
}

export function skipCurrentStep(
  state: CalmSessionState,
  nowIso: string = new Date().toISOString(),
): CalmSessionState {
  const currentStep = state.steps[state.currentStepIndex]
  if (!currentStep) {
    return finishSessionEarly(state, nowIso)
  }

  const skippedStepIds = state.skippedStepIds.includes(currentStep.id)
    ? state.skippedStepIds
    : [...state.skippedStepIds, currentStep.id]

  const nextIndex = state.currentStepIndex + 1
  if (nextIndex >= state.steps.length) {
    return {
      ...state,
      skippedStepIds,
      currentStepIndex: state.steps.length,
      lastDecision: null,
      phase: 'completed',
      finishedAt: nowIso,
    }
  }

  const nextStep = state.steps[nextIndex]
  return {
    ...state,
    skippedStepIds,
    currentStepIndex: nextIndex,
    usedExerciseKeys: Array.from(
      new Set([...state.usedExerciseKeys, nextStep.exerciseKey]),
    ),
    lastDecision: null,
    phase: 'active-step',
  }
}

export function finishSessionEarly(
  state: CalmSessionState,
  nowIso: string = new Date().toISOString(),
): CalmSessionState {
  return {
    ...state,
    phase: 'completed',
    lastDecision: null,
    finishedAt: nowIso,
  }
}

export function jumpToStep(
  state: CalmSessionState,
  targetIndex: number,
): CalmSessionState {
  if (
    targetIndex < 0 ||
    targetIndex >= state.steps.length ||
    targetIndex > state.currentStepIndex
  ) {
    return state
  }

  const targetStep = state.steps[targetIndex]
  return {
    ...state,
    currentStepIndex: targetIndex,
    usedExerciseKeys: Array.from(
      new Set([...state.usedExerciseKeys, targetStep.exerciseKey]),
    ),
    lastDecision: null,
    phase: 'active-step',
  }
}
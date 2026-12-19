import { getProtocolById } from '../data/protocols'
import type {
  AnxietyScore,
  ExerciseKey,
  ProtocolDefinition,
  ProtocolStepDefinition,
  RecommendationDecision,
} from '../types/anxiety'
import { classifyTrend } from './progressCalculator'

export interface ProtocolResolution {
  shouldSkipExercises: boolean
  isOptionalMode: boolean
  reason?: 'zero-anxiety'
}

const ALTERNATIVE_POOL_BY_PROTOCOL: Record<string, ExerciseKey[]> = {
  'protocol-0-2': [
    'mindful-attention',
    'conscious-action',
    'grounding-sensory',
    'self-compassion',
  ],
  'protocol-3-4': [
    'cognitive-unhooking',
    'conscious-action',
    'grounding-sensory',
    'self-compassion',
  ],
  'protocol-5-7': [
    'cognitive-restructuring',
    'progressive-muscle-relaxation',
    'self-compassion',
    'grounding-sensory',
    'cognitive-unhooking',
  ],
  'protocol-8-10': [
    'gentle-grounding',
    'reassuring-guidance',
    'non-breathing-relaxation',
    'environment-orientation',
    'hydration-breath',
    'support-resources',
  ],
}

export function resolveProtocolForScore(
  score: number,
  options?: { allowOptionalWhenZero?: boolean },
): ProtocolResolution {
  const normalized = Number.isFinite(score)
    ? Math.max(0, Math.min(10, score))
    : 0

  if (normalized === 0) {
    const allowOptional = Boolean(options?.allowOptionalWhenZero)
    return {
      shouldSkipExercises: !allowOptional,
      isOptionalMode: allowOptional,
      reason: 'zero-anxiety',
    }
  }

  return {
    shouldSkipExercises: false,
    isOptionalMode: false,
  }
}

export function selectInitialProtocol(score: AnxietyScore): ProtocolDefinition {
  if (score <= 2) return getProtocolById('protocol-0-2')
  if (score <= 4) return getProtocolById('protocol-3-4')
  if (score <= 7) return getProtocolById('protocol-5-7')
  return getProtocolById('protocol-8-10')
}

export function pickNonRepeatingAlternative(params: {
  protocolId: string
  currentExerciseKey: ExerciseKey
  usedExerciseKeys: ExerciseKey[]
  remainingStepKeys: ExerciseKey[]
}): ExerciseKey | undefined {
  const pool =
    ALTERNATIVE_POOL_BY_PROTOCOL[params.protocolId] ??
    ALTERNATIVE_POOL_BY_PROTOCOL['protocol-5-7']

  const unusedRemaining = params.remainingStepKeys.filter(
    (key) => key !== params.currentExerciseKey && !params.usedExerciseKeys.includes(key),
  )
  if (unusedRemaining.length > 0) return unusedRemaining[0]

  const unusedInPool = pool.filter(
    (key) => key !== params.currentExerciseKey && !params.usedExerciseKeys.includes(key),
  )
  if (unusedInPool.length > 0) return unusedInPool[0]

  const differentFromCurrent = pool.filter((key) => key !== params.currentExerciseKey)
  if (differentFromCurrent.length > 0) return differentFromCurrent[0]

  return undefined
}

export function evaluatePostStepDecision(params: {
  protocol: ProtocolDefinition
  currentStep: ProtocolStepDefinition
  remainingSteps: ProtocolStepDefinition[]
  previousScore: AnxietyScore
  newScore: AnxietyScore
  usedExerciseKeys: ExerciseKey[]
  hasMoreSteps: boolean
  allowOptionalWhenZero?: boolean
}): RecommendationDecision {
  const zeroResolution = resolveProtocolForScore(params.newScore, {
    allowOptionalWhenZero: params.allowOptionalWhenZero,
  })

  if (zeroResolution.reason === 'zero-anxiety' && zeroResolution.shouldSkipExercises) {
    return {
      trend: 'decreased-2-or-more',
      action: 'complete-session',
      message: 'Tu nivel de ansiedad ahora es 0/10. No necesitas más ejercicios.',
      subMessage:
        'Puedes cerrar la sesión con tu resumen o activar un ejercicio opcional si lo deseas.',
      canFinishEarly: true,
      shouldStopCurrentStep: true,
      showSupportResources: false,
    }
  }

  const trend = classifyTrend(params.previousScore, params.newScore)

  if (trend === 'decreased-2-or-more') {
    return {
      trend,
      action: params.hasMoreSteps
        ? 'continue-or-finish-voluntarily'
        : 'complete-session',
      message:
        'Parece que este ejercicio te ha ayudado. Has notado una disminución en tu ansiedad.',
      subMessage: params.hasMoreSteps
        ? 'Puedes continuar con el siguiente paso o finalizar cuando te sientas listo.'
        : 'Has completado los pasos previstos de este recorrido.',
      canFinishEarly: true,
      shouldStopCurrentStep: false,
      showSupportResources: false,
    }
  }

  if (trend === 'decreased-1') {
    return {
      trend,
      action: params.hasMoreSteps ? 'continue-next-step' : 'complete-session',
      message:
        'Has registrado un pequeño cambio respecto a la medición anterior. Seguimos paso a paso.',
      subMessage: params.hasMoreSteps
        ? 'Pasamos al siguiente ejercicio cuando estés listo.'
        : 'Puedes cerrar tu recorrido o revisar un paso adicional si lo deseas.',
      canFinishEarly: true,
      shouldStopCurrentStep: false,
      showSupportResources: false,
    }
  }

  if (trend === 'unchanged') {
    const alternativeKey = pickNonRepeatingAlternative({
      protocolId: params.protocol.id,
      currentExerciseKey: params.currentStep.exerciseKey,
      usedExerciseKeys: params.usedExerciseKeys,
      remainingStepKeys: params.remainingSteps.map((s) => s.exerciseKey),
    })

    return {
      trend,
      action: alternativeKey
        ? 'offer-alternative-technique'
        : params.hasMoreSteps
          ? 'continue-next-step'
          : 'complete-session',
      message:
        'No pasa nada. No todas las técnicas funcionan igual para todas las personas.',
      subMessage: alternativeKey
        ? 'Te propongo probar una técnica diferente en lugar de repetir lo mismo.'
        : 'Puedes continuar con el siguiente paso o finalizar tu sesión.',
      suggestedExerciseKey: alternativeKey,
      canFinishEarly: true,
      shouldStopCurrentStep: false,
      showSupportResources: params.protocol.id === 'protocol-8-10',
    }
  }

  // trend === 'increased'
  const lowStimulationAlt = pickNonRepeatingAlternative({
    protocolId: params.protocol.id,
    currentExerciseKey: params.currentStep.exerciseKey,
    usedExerciseKeys: params.usedExerciseKeys,
    remainingStepKeys: params.remainingSteps.map((s) => s.exerciseKey),
  })

  return {
    trend,
    action: 'stop-and-offer-low-stimulation-or-support',
    message:
      'Está bien detenernos. No necesitas continuar con un ejercicio que te hace sentir peor.',
    subMessage:
      'Detenemos este ejercicio. Puedes optar por grounding externo, una alternativa de baja estimulación o consultar recursos de apoyo humano.',
    suggestedExerciseKey: lowStimulationAlt ?? 'gentle-grounding',
    canFinishEarly: true,
    shouldStopCurrentStep: true,
    showSupportResources: true,
  }
}
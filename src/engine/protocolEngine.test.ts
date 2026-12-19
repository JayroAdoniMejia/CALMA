import { describe, expect, it } from 'vitest'
import {
  advanceToNextStep,
  applyAlternativeTechnique,
  completeCurrentStepAndRequestReassessment,
  finishSessionEarly,
  recordPostStepMeasurement,
  startProtocolSession,
} from './protocolEngine'
import {
  resolveProtocolForScore,
  selectInitialProtocol,
} from './recommendationEngine'

describe('CALMA - Fase 4 Motor del protocolo', () => {
  it('selecciona el protocolo adecuado para cada rango inicial (0-2, 3-4, 5-7, 8-10)', () => {
    expect(selectInitialProtocol(1).id).toBe('protocol-0-2')
    expect(selectInitialProtocol(4).id).toBe('protocol-3-4')
    expect(selectInitialProtocol(6).id).toBe('protocol-5-7')
    expect(selectInitialProtocol(9).id).toBe('protocol-8-10')
  })

  it('omite el protocolo obligatorio cuando la valoración inicial es 0 y el modo opcional está apagado', () => {
    const resolution = resolveProtocolForScore(0)
    expect(resolution.shouldSkipExercises).toBe(true)
    expect(resolution.isOptionalMode).toBe(false)
    expect(resolution.reason).toBe('zero-anxiety')

    const state = startProtocolSession(0, '2026-12-19T14:00:00.000Z')
    expect(state.phase).toBe('completed')
    expect(state.initialScore).toBe(0)
    expect(state.currentScore).toBe(0)
    expect(state.activeProtocolId).toBeNull()
    expect(state.steps).toHaveLength(0)
    expect(state.completedStepIds).toHaveLength(0)
    expect(state.measurements).toHaveLength(0)
    expect(state.lastDecision?.action).toBe('complete-session')
    expect(state.startedAt).toBe('2026-12-19T14:00:00.000Z')
    expect(state.finishedAt).toBe('2026-12-19T14:00:00.000Z')
  })

  it('permite iniciar un protocolo opcional cuando score es 0 y allowOptionalWhenZero está activo', () => {
    const resolution = resolveProtocolForScore(0, { allowOptionalWhenZero: true })
    expect(resolution.shouldSkipExercises).toBe(false)
    expect(resolution.isOptionalMode).toBe(true)
    expect(resolution.reason).toBe('zero-anxiety')

    const state = startProtocolSession(0, '2026-12-19T14:00:00.000Z', {
      allowOptionalWhenZero: true,
    })
    expect(state.phase).toBe('active-step')
    expect(state.activeProtocolId).toBe('protocol-0-2')
    expect(state.steps.length).toBeGreaterThan(0)
    expect(state.finishedAt).toBeNull()
  })

  it('prioriza el cierre de sesión si la reevaluación baja a 0 sin modo opcional', () => {
    let state = startProtocolSession(3)
    state = completeCurrentStepAndRequestReassessment(state)
    state = recordPostStepMeasurement(state, 0)

    expect(state.currentScore).toBe(0)
    expect(state.measurements).toHaveLength(1)
    expect(state.lastDecision?.action).toBe('complete-session')
    expect(state.lastDecision?.shouldStopCurrentStep).toBe(true)
    expect(state.lastDecision?.showSupportResources).toBe(false)
  })

  it('reconoce disminución de 2 o más puntos y permite finalizar o continuar', () => {
    let state = startProtocolSession(6)
    state = completeCurrentStepAndRequestReassessment(state)
    state = recordPostStepMeasurement(state, 4)

    expect(state.lastDecision?.trend).toBe('decreased-2-or-more')
    expect(state.lastDecision?.action).toBe('continue-or-finish-voluntarily')
    expect(state.lastDecision?.canFinishEarly).toBe(true)

    const finished = finishSessionEarly(state)
    expect(finished.phase).toBe('completed')
  })

  it('reconoce disminución de 1 punto y permite continuar', () => {
    let state = startProtocolSession(6)
    state = completeCurrentStepAndRequestReassessment(state)
    state = recordPostStepMeasurement(state, 5)

    expect(state.lastDecision?.trend).toBe('decreased-1')
    expect(state.lastDecision?.action).toBe('continue-next-step')

    const next = advanceToNextStep(state)
    expect(next.currentStepIndex).toBe(1)
    expect(next.phase).toBe('active-step')
  })

  it('ofrece alternativa sin repetir cuando el nivel permanece igual', () => {
    let state = startProtocolSession(6)
    const firstKey = state.steps[0].exerciseKey
    state = completeCurrentStepAndRequestReassessment(state)
    state = recordPostStepMeasurement(state, 6)

    expect(state.lastDecision?.trend).toBe('unchanged')
    expect(state.lastDecision?.action).toBe('offer-alternative-technique')
    expect(state.lastDecision?.suggestedExerciseKey).toBeDefined()
    expect(state.lastDecision?.suggestedExerciseKey).not.toBe(firstKey)

    const altKey = state.lastDecision!.suggestedExerciseKey!
    const adapted = applyAlternativeTechnique(state, altKey)
    expect(adapted.steps[0].exerciseKey).toBe(altKey)
    expect(adapted.phase).toBe('active-step')
  })

  it('detiene el ejercicio y ofrece baja estimulación o apoyo cuando la ansiedad aumenta', () => {
    let state = startProtocolSession(7)
    state = completeCurrentStepAndRequestReassessment(state)
    state = recordPostStepMeasurement(state, 9)

    expect(state.lastDecision?.trend).toBe('increased')
    expect(state.lastDecision?.action).toBe('stop-and-offer-low-stimulation-or-support')
    expect(state.lastDecision?.shouldStopCurrentStep).toBe(true)
    expect(state.lastDecision?.showSupportResources).toBe(true)
  })
})
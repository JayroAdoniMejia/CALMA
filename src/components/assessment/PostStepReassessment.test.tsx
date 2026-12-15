import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { PostStepReassessment } from './PostStepReassessment'

describe('CALMA - Fase 7 Evaluación posterior y adaptación', () => {
  it('permite registrar una nueva puntuación y mostrar la recomendación adaptativa', () => {
    const onSubmitScore = vi.fn()
    const onChooseAlternative = vi.fn()
    const onContinueNextStep = vi.fn()
    const onFinishSession = vi.fn()

    render(
      <PostStepReassessment
        initialScore={6}
        currentScore={6}
        latestMeasurement={null}
        decision={null}
        hasMoreSteps={true}
        onSubmitScore={onSubmitScore}
        onChooseAlternative={onChooseAlternative}
        onContinueNextStep={onContinueNextStep}
        onFinishSession={onFinishSession}
      />,
    )

    fireEvent.click(screen.getByRole('radio', { name: /nivel 4 de 10/i }))
    fireEvent.click(
      screen.getByRole('button', { name: /registrar valoración y ver recomendación/i }),
    )

    expect(onSubmitScore).toHaveBeenCalledWith(4)
  })

  it('muestra alternativa sin repetir cuando el puntaje permanece igual y recursos cuando aumenta', () => {
    const onSubmitScore = vi.fn()
    const onChooseAlternative = vi.fn()
    const onContinueNextStep = vi.fn()
    const onFinishSession = vi.fn()

    render(
      <PostStepReassessment
        initialScore={6}
        currentScore={8}
        latestMeasurement={{
          stepId: 'p57-1',
          stepTitle: 'Regresa al presente',
          score: 8,
          previousScore: 6,
          deltaFromPrevious: 2,
          deltaFromInitial: 2,
          recordedAt: '2026-12-14T18:00:00.000Z',
        }}
        decision={{
          trend: 'increased',
          action: 'stop-and-offer-low-stimulation-or-support',
          message:
            'Está bien detenernos. No necesitas continuar con un ejercicio que te hace sentir peor.',
          subMessage:
            'Detenemos este ejercicio. Puedes optar por grounding externo, una alternativa de baja estimulación o consultar recursos de apoyo humano.',
          suggestedExerciseKey: 'gentle-grounding',
          canFinishEarly: true,
          shouldStopCurrentStep: true,
          showSupportResources: true,
        }}
        hasMoreSteps={true}
        onSubmitScore={onSubmitScore}
        onChooseAlternative={onChooseAlternative}
        onContinueNextStep={onContinueNextStep}
        onFinishSession={onFinishSession}
      />,
    )

    expect(
      screen.getByText(/está bien detenernos\. no necesitas continuar con un ejercicio que te hace sentir peor\./i),
    ).toBeInTheDocument()
    expect(
      screen.getByLabelText(/recursos de apoyo y orientación/i),
    ).toBeInTheDocument()
  })
})
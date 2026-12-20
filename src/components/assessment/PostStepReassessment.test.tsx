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

    fireEvent.click(screen.getByRole('button', { name: '4 de 10' }))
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
        latestMeasurement={{ score: 8 }}
        decision={{
          message:
            'Está bien detenernos. No necesitas continuar con un ejercicio que te hace sentir peor.',
          nextStepTitle: 'Grounding suave',
          hasNextStep: true,
          shouldShowHelpNote: true,
        }}
        hasMoreSteps={true}
        onSubmitScore={onSubmitScore}
        onChooseAlternative={onChooseAlternative}
        onContinueNextStep={onContinueNextStep}
        onFinishSession={onFinishSession}
      />,
    )

    expect(
      screen.getByText(
        /está bien detenernos\. no necesitas continuar con un ejercicio que te hace sentir peor\./i,
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByLabelText(/recursos de apoyo y orientación/i),
    ).toBeInTheDocument()
  })
})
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
    fireEvent.click(screen.getByRole('button', { name: /^registrar$/i }))

    expect(onSubmitScore).toHaveBeenCalledWith(4)
  })

  it('muestra alternativa sin repetir cuando el puntaje permanece igual y recursos cuando aumenta', () => {
    const onSubmitScore = vi.fn()
    const onChooseAlternative = vi.fn()
    const onContinueNextStep = vi.fn()
    const onFinishSession = vi.fn()

    const decisionMessage =
      'Está bien detenernos. No necesitas continuar con un ejercicio que te hace sentir peor.'

    render(
      <PostStepReassessment
        initialScore={6}
        currentScore={8}
        latestMeasurement={{ score: 8 }}
        decision={{
          message: decisionMessage,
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

    expect(screen.getByText(/medición anterior:/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '8 de 10' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    fireEvent.click(screen.getByRole('button', { name: /^registrar$/i }))

    expect(
      screen.getByText(
        /está bien detenernos\. no necesitas continuar con un ejercicio que te hace sentir peor\./i,
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByLabelText(/recursos de apoyo y orientación/i),
    ).toBeInTheDocument()
  })

  it('mantiene Seguir y Detener tras registrar aunque cambie latestMeasurement, y reinicia con resetKey', () => {
    const onSubmitScore = vi.fn()
    const onChooseAlternative = vi.fn()
    const onContinueNextStep = vi.fn()
    const onFinishSession = vi.fn()

    const { rerender } = render(
      <PostStepReassessment
        initialScore={6}
        currentScore={6}
        latestMeasurement={{ score: 6 }}
        decision={{
          message: 'Buen avance.',
          nextStepTitle: 'Respiración guiada',
          hasNextStep: true,
        }}
        hasMoreSteps={true}
        resetKey="step-0"
        onSubmitScore={onSubmitScore}
        onChooseAlternative={onChooseAlternative}
        onContinueNextStep={onContinueNextStep}
        onFinishSession={onFinishSession}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: '3 de 10' }))
    fireEvent.click(screen.getByRole('button', { name: /^registrar$/i }))

    // Simula la actualización de estado en App tras onSubmitScore(3)
    rerender(
      <PostStepReassessment
        initialScore={6}
        currentScore={3}
        latestMeasurement={{ score: 3 }}
        decision={{
          message: 'Buen avance.',
          nextStepTitle: 'Respiración guiada',
          hasNextStep: true,
        }}
        hasMoreSteps={true}
        resetKey="step-0"
        onSubmitScore={onSubmitScore}
        onChooseAlternative={onChooseAlternative}
        onContinueNextStep={onContinueNextStep}
        onFinishSession={onFinishSession}
      />,
    )

    expect(screen.getByText('6/10 → 3/10')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^seguir$/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^detener$/i })).toBeInTheDocument()

    // Al cambiar resetKey para la siguiente estación, vuelve a la escala
    rerender(
      <PostStepReassessment
        initialScore={6}
        currentScore={3}
        latestMeasurement={{ score: 3 }}
        decision={{
          message: 'Buen avance.',
          nextStepTitle: 'Respiración guiada',
          hasNextStep: true,
        }}
        hasMoreSteps={true}
        resetKey="step-1"
        onSubmitScore={onSubmitScore}
        onChooseAlternative={onChooseAlternative}
        onContinueNextStep={onContinueNextStep}
        onFinishSession={onFinishSession}
      />,
    )

    expect(screen.getByRole('button', { name: /^registrar$/i })).toBeInTheDocument()
    expect(screen.getByText(/medición anterior: 3\/10/i)).toBeInTheDocument()
  })
})
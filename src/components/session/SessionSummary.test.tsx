import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SessionSummary } from './SessionSummary'

describe('CALMA - Fase 8 Cierre y resumen de sesión', () => {
  it('muestra el resumen de sesión, privacidad local y permite iniciar una nueva valoración o ver recursos', () => {
    const onNewAssessment = vi.fn()
    const onReturnHome = vi.fn()

    render(
      <SessionSummary
        summary={{
          initialScore: 6,
          latestScore: 3,
          netChangeFromInitial: -3,
          completedCount: 2,
          skippedCount: 0,
          techniquesUsed: ['Grounding sensorial', 'Desenganche cognitivo'],
          durationSeconds: 145,
        }}
        measurements={[
          {
            stepId: 'p57-1',
            stepTitle: 'Regresa al presente',
            score: 4,
            previousScore: 6,
            deltaFromPrevious: -2,
            deltaFromInitial: -2,
            recordedAt: '2026-12-14T19:00:00.000Z',
          },
          {
            stepId: 'p57-2',
            stepTitle: 'Observa tus pensamientos',
            score: 3,
            previousScore: 4,
            deltaFromPrevious: -1,
            deltaFromInitial: -3,
            recordedAt: '2026-12-14T19:02:00.000Z',
          },
        ]}
        onStartNewAssessment={onNewAssessment}
        onReturnHome={onReturnHome}
      />,
    )

    expect(
      screen.getByText(/has dedicado un momento a cuidarte/i),
    ).toBeInTheDocument()
    expect(screen.getByText('6 / 10')).toBeInTheDocument()
    expect(screen.getByText('3 / 10')).toBeInTheDocument()
    expect(screen.getByText('Grounding sensorial')).toBeInTheDocument()
    expect(screen.getByText('Desenganche cognitivo')).toBeInTheDocument()
    expect(
      screen.getByText(/todo lo que has hecho en calma ocurre únicamente en la memoria de tu navegador/i),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /ver recursos de apoyo/i }))
    expect(
      screen.getByLabelText(/recursos de apoyo y orientación/i),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /iniciar nueva valoración/i }))
    expect(onNewAssessment).toHaveBeenCalledTimes(1)
  })
})
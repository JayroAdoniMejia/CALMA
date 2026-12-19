import { fireEvent, render, screen } from '@testing-library/react'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { SessionSummary } from './SessionSummary'

// Se aísla el diálogo de ayuda: su contenido ya se prueba en su propio componente.
vi.mock('../shared/SupportResourcesCard', () => ({
  SupportResourcesCard: ({ open }: { open: boolean }) =>
    open ? <div role="dialog" aria-label="Recursos de apoyo y orientación" /> : null,
}))

describe('CALMA - Cierre y resumen de sesión', () => {
  beforeAll(() => {
    // Recharts (ResponsiveContainer) necesita ResizeObserver, que jsdom no trae.
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    )
  })

  it('muestra el resumen de la sesión y permite reiniciar o abrir la ayuda', () => {
    const onStartNewAssessment = vi.fn()

    render(
      <SessionSummary
        summary={{
          initialScore: 6,
          elapsedSeconds: 145,
          completedExercises: ['Grounding sensorial', 'Desenganche cognitivo'],
        }}
        measurements={[{ score: 4 }, { score: 3 }]}
        onStartNewAssessment={onStartNewAssessment}
        onReturnHome={vi.fn()}
      />,
    )

    expect(
      screen.getByRole('heading', { level: 1, name: /has dedicado un momento a cuidarte/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Ansiedad inicial: 6\/10 · Última medición: 3\/10 · Bajó 3 punto\(s\)/),
    ).toBeInTheDocument()
    expect(screen.getByText(/Tiempo: 2 min 25 s/)).toBeInTheDocument()
    expect(
      screen.getByText(
        /Ejercicios realizados: Grounding sensorial, Desenganche cognitivo \(2\)/,
      ),
    ).toBeInTheDocument()
    expect(screen.getByText(/no indican recuperación clínica/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /ayuda/i }))
    expect(screen.getByLabelText(/recursos de apoyo y orientación/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /reiniciar el recorrido/i }))
    expect(onStartNewAssessment).toHaveBeenCalledTimes(1)
  })

  it('indica «Sin segunda medición» cuando solo hay una', () => {
    render(
      <SessionSummary
        summary={{ initialScore: 5, completedExercises: [] }}
        measurements={[{ score: 5 }]}
        onStartNewAssessment={vi.fn()}
        onReturnHome={vi.fn()}
      />,
    )

    expect(screen.getByText(/Sin segunda medición/)).toBeInTheDocument()
    expect(screen.getByText(/Ejercicios realizados: ninguno \(0\)/)).toBeInTheDocument()
  })
})
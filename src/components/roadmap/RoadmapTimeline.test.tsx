import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { RoadmapTimeline } from './RoadmapTimeline'
import { PROTOCOLS } from '../../data/protocols'

describe('CALMA - Fase 5 Roadmap animado', () => {
  it('muestra únicamente las estaciones del protocolo seleccionado y marca la estación actual y completadas', () => {
    const protocol = PROTOCOLS['protocol-3-4']
    render(
      <RoadmapTimeline
        steps={protocol.steps}
        currentStepIndex={1}
        completedStepIds={['p34-1']}
        skippedStepIds={[]}
        protocolTitle={protocol.title}
        protocolObjective={protocol.objective}
        onSelectStepIndex={vi.fn()}
      />,
    )

    const station1 = screen.getByRole('button', {
      name: /Estación 1: Regresa al presente, completada/i,
    })
    const station2 = screen.getByRole('button', {
      name: /Estación 2: Observa tus pensamientos, activa/i,
    })
    const station3 = screen.getByRole('button', {
      name: /Estación 3: Acción pequeña y consciente, pendiente/i,
    })

    expect(station1).toBeInTheDocument()
    expect(station2).toBeInTheDocument()
    expect(station3).toBeInTheDocument()

    // La estación actual se marca como paso actual; la pendiente no se puede pulsar.
    expect(station2).toHaveAttribute('aria-current', 'step')
    expect(station3).toBeDisabled()

    // Solo hay las estaciones del protocolo seleccionado.
    expect(
      screen.queryByRole('button', { name: /Estación 4/i }),
    ).not.toBeInTheDocument()

    // Texto de progreso: «Estación 2 de 4: Observa tus pensamientos».
    expect(
      screen.getByText(
        (_, element) =>
          element?.tagName === 'P' &&
          /Estación 2 de 4: Observa tus pensamientos/.test(
            element.textContent ?? '',
          ),
      ),
    ).toBeInTheDocument()
  })

  it('permite regresar a una estación anterior si se proporciona onSelectStepIndex', () => {
    const protocol = PROTOCOLS['protocol-5-7']
    const onSelect = vi.fn()

    render(
      <RoadmapTimeline
        steps={protocol.steps}
        currentStepIndex={2}
        completedStepIds={['p57-1', 'p57-2']}
        skippedStepIds={[]}
        protocolTitle={protocol.title}
        protocolObjective={protocol.objective}
        onSelectStepIndex={onSelect}
      />,
    )

    fireEvent.click(
      screen.getByRole('button', { name: /Estación 1: Regresa al presente/i }),
    )
    expect(onSelect).toHaveBeenCalledWith(0)
  })
})
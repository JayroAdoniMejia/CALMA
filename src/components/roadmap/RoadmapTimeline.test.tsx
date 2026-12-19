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

    expect(screen.getByText('ESTACIÓN 1')).toBeInTheDocument()
    expect(screen.getByText('ESTACIÓN 2')).toBeInTheDocument()
    expect(screen.getByText('ESTACIÓN 3')).toBeInTheDocument()
    expect(screen.queryByText('ESTACIÓN 4')).not.toBeInTheDocument()

    expect(screen.getByText('Completada')).toBeInTheDocument()
    expect(screen.getByText('Estación actual')).toBeInTheDocument()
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

    fireEvent.click(screen.getByText('Regresa al presente'))
    expect(onSelect).toHaveBeenCalledWith(0)
  })
})
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { VerseForYouCard } from './VerseForYouCard'
import type { Verse } from '../../data/verses'

const SAMPLE_VERSE: Verse = {
  id: 'fil-4-6-7',
  reference: 'Filipenses 4:6-7',
  theme: 'calma',
  idea: 'Presenta tus preocupaciones a Dios con oración y gratitud, y su paz cuidará tu corazón y tu mente.',
}

describe('VerseForYouCard', () => {
  it('muestra el título exacto, la referencia, la idea y las notas', () => {
    render(
      <VerseForYouCard
        verse={SAMPLE_VERSE}
        onContinue={vi.fn()}
        onFinishEarly={vi.fn()}
      />,
    )

    expect(screen.getByRole('heading', { name: 'Un versículo para ti' })).toBeInTheDocument()
    expect(screen.getByText('Filipenses 4:6-7')).toBeInTheDocument()
    expect(screen.getByText(SAMPLE_VERSE.idea)).toBeInTheDocument()
    expect(
      screen.getByText(/Es un resumen con palabras propias\./i),
    ).toBeInTheDocument()
  })

  it('dispara onContinue al pulsar Continuar y onFinishEarly al pulsar Terminar por ahora', () => {
    const onContinue = vi.fn()
    const onFinishEarly = vi.fn()

    render(
      <VerseForYouCard
        verse={SAMPLE_VERSE}
        onContinue={onContinue}
        onFinishEarly={onFinishEarly}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Continuar' }))
    expect(onContinue).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole('button', { name: 'Terminar por ahora' }))
    expect(onFinishEarly).toHaveBeenCalledTimes(1)
  })
})
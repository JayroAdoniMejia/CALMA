import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { GuidedExerciseRunner } from './GuidedExerciseRunner'

// Nombre accesible de las ilustraciones animadas de cada ejercicio
// (persona, nubes, habitación, esfera de respiración, formas cálidas...).
const EXERCISE_ILLUSTRATION_PATTERN =
  /(ilustración|animad[oa]|persona|esfera|brote|nubes|habitación|tulipanes|formas cálidas|vaso)/i

// Los botones de navegación se llaman «Atrás» y «Siguiente» (en el último paso cambia el texto).
const nextButton = () => screen.getByRole('button', { name: /^siguiente/i })
const backButton = () => screen.getByRole('button', { name: /^atrás/i })

// Quita todos los espacios: el texto de una nube viene partido en varias líneas (tspan).
const squash = (text: string) => text.replace(/\s+/g, '').toLowerCase()

describe('CALMA - Ejercicios guiados con ilustración animada', () => {
  it('avanza paso a paso por las 5 instrucciones de grounding sensorial y permite pausar y volver', () => {
    const onComplete = vi.fn()
    const onStop = vi.fn()

    render(
      <GuidedExerciseRunner
        exerciseKey="grounding-sensory"
        stationTitle="Regresa al presente"
        onCompleteExercise={onComplete}
        onStopOrFinishEarly={onStop}
      />,
    )

    expect(screen.getByText(/paso 1 de 5/i)).toBeInTheDocument()
    expect(
      screen.getAllByRole('img', { name: EXERCISE_ILLUSTRATION_PATTERN }).length,
    ).toBeGreaterThan(0)

    fireEvent.click(screen.getByRole('button', { name: /pausar/i }))
    expect(screen.getByRole('button', { name: /reanudar/i })).toBeInTheDocument()

    fireEvent.click(nextButton())
    expect(screen.getByText(/paso 2 de 5/i)).toBeInTheDocument()

    fireEvent.click(backButton())
    expect(screen.getByText(/paso 1 de 5/i)).toBeInTheDocument()
  })

  it('muestra la guía de desenganche cognitivo y el replanteamiento de pensamiento', () => {
    const onComplete = vi.fn()
    const onStop = vi.fn()

    render(
      <GuidedExerciseRunner
        exerciseKey="cognitive-unhooking"
        stationTitle="Observa tus pensamientos"
        onCompleteExercise={onComplete}
        onStopOrFinishEarly={onStop}
      />,
    )

    fireEvent.click(nextButton())
    fireEvent.click(nextButton())

    expect(screen.getByText(/paso 3 de 4/i)).toBeInTheDocument()

    // La nube principal muestra la frase de desenganche, partida en tres líneas.
    const clouds = screen.getByRole('img', { name: /nubes/i })
    expect(squash(clouds.textContent ?? '')).toContain(
      squash('estoy teniendo el pensamiento de que esto va a salir mal'),
    )
  })

  it('muestra la ilustración animada en relajación muscular, respiración y autocompasión', () => {
    const onComplete = vi.fn()
    const onStop = vi.fn()

    const { rerender } = render(
      <GuidedExerciseRunner
        exerciseKey="progressive-muscle-relaxation"
        stationTitle="Relaja tu cuerpo"
        onCompleteExercise={onComplete}
        onStopOrFinishEarly={onStop}
      />,
    )

    expect(
      screen.getAllByRole('img', { name: EXERCISE_ILLUSTRATION_PATTERN }).length,
    ).toBeGreaterThan(0)

    rerender(
      <GuidedExerciseRunner
        exerciseKey="regulated-breathing"
        stationTitle="Respiración regulada"
        onCompleteExercise={onComplete}
        onStopOrFinishEarly={onStop}
      />,
    )

    expect(
      screen.getAllByRole('img', { name: EXERCISE_ILLUSTRATION_PATTERN }).length,
    ).toBeGreaterThan(0)

    rerender(
      <GuidedExerciseRunner
        exerciseKey="self-compassion"
        stationTitle="Recupera el equilibrio"
        onCompleteExercise={onComplete}
        onStopOrFinishEarly={onStop}
      />,
    )

    expect(
      screen.getAllByRole('img', { name: EXERCISE_ILLUSTRATION_PATTERN }).length,
    ).toBeGreaterThan(0)
  })
})
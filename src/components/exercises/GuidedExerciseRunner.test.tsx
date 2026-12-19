import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { GuidedExerciseRunner } from './GuidedExerciseRunner'

const EXERCISE_ILLUSTRATION_PATTERN =
  /(ilustración animada de una mujer realizando el ejercicio|persona realizando relajación en|ilustración|animad[oa])/i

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
      screen.getByRole('img', { name: EXERCISE_ILLUSTRATION_PATTERN }),
    ).toBeInTheDocument()

    const pauseBtn = screen.getByRole('button', { name: /pausar/i })
    fireEvent.click(pauseBtn)
    expect(screen.getByRole('button', { name: /reanudar/i })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /siguiente paso/i }))
    expect(screen.getByText(/paso 2 de 5/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /paso anterior/i }))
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

    fireEvent.click(screen.getByRole('button', { name: /siguiente paso/i }))
    fireEvent.click(screen.getByRole('button', { name: /siguiente paso/i }))

    expect(
      screen.getByText(/estoy teniendo el pensamiento de que esto va a salir mal/i),
    ).toBeInTheDocument()
  })

  it('muestra las 4 etapas de reestructuración cognitiva y permite cargar el ejemplo opcional', () => {
    const onComplete = vi.fn()
    const onStop = vi.fn()

    render(
      <GuidedExerciseRunner
        exerciseKey="cognitive-restructuring"
        stationTitle="Examina lo que estás pensando"
        onCompleteExercise={onComplete}
        onStopOrFinishEarly={onStop}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: /usar ejemplo guiado/i }))
    const balancedTextarea = screen.getByLabelText(
      /perspectiva equilibrada \(opcional\)/i,
    ) as HTMLTextAreaElement
    expect(balancedTextarea.value).toMatch(/no sé exactamente qué sucederá/i)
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
      screen.getByRole('img', {
        name: /persona realizando relajación en hombros y cuello/i,
      }),
    ).toBeInTheDocument()

    rerender(
      <GuidedExerciseRunner
        exerciseKey="regulated-breathing"
        stationTitle="Respiración regulada"
        onCompleteExercise={onComplete}
        onStopOrFinishEarly={onStop}
      />,
    )

    expect(
      screen.getByRole('img', { name: EXERCISE_ILLUSTRATION_PATTERN }),
    ).toBeInTheDocument()

    rerender(
      <GuidedExerciseRunner
        exerciseKey="self-compassion"
        stationTitle="Recupera el equilibrio"
        onCompleteExercise={onComplete}
        onStopOrFinishEarly={onStop}
      />,
    )

    expect(
      screen.getByRole('img', { name: EXERCISE_ILLUSTRATION_PATTERN }),
    ).toBeInTheDocument()
  })
})
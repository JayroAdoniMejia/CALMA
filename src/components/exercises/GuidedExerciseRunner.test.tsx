import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { GuidedExerciseRunner } from './GuidedExerciseRunner'

describe('CALMA - Fase 6 Ejercicios guiados (1 al 6)', () => {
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
      screen.getByText(/busca una postura cómoda y observa dónde te encuentras\./i),
    ).toBeInTheDocument()

    const pauseBtn = screen.getByRole('button', { name: /pausar/i })
    fireEvent.click(pauseBtn)
    expect(screen.getByRole('button', { name: /reanudar/i })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /siguiente paso/i }))
    expect(screen.getByText(/paso 2 de 5/i)).toBeInTheDocument()
    expect(
      screen.getByText(/identifica cinco cosas que puedas ver\./i),
    ).toBeInTheDocument()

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

    expect(screen.getByText(/paso 1 de 4/i)).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: /animación visual del ejercicio de desenganche cognitivo con nubes en movimiento suave/i,
      }),
    ).toBeInTheDocument()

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

    expect(screen.getByText(/paso 1 de 4/i)).toBeInTheDocument()
    expect(
      screen.getByLabelText(/tarjetas interactivas de reestructuración cognitiva/i),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /usar ejemplo guiado/i }))
    const balancedTextarea = screen.getByLabelText(
      /perspectiva equilibrada \(opcional\)/i,
    ) as HTMLTextAreaElement
    expect(balancedTextarea.value).toMatch(/no sé exactamente qué sucederá/i)
  })

  it('muestra la relajación muscular progresiva con aviso de comodidad sin dolor', () => {
    const onComplete = vi.fn()
    const onStop = vi.fn()

    render(
      <GuidedExerciseRunner
        exerciseKey="progressive-muscle-relaxation"
        stationTitle="Relaja tu cuerpo"
        onCompleteExercise={onComplete}
        onStopOrFinishEarly={onStop}
      />,
    )

    expect(screen.getByText(/paso 1 de 5/i)).toBeInTheDocument()
    expect(
      screen.getByText(/no tenses en exceso ni causes dolor o molestia/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: /animación visual de relajación muscular progresiva por zonas corporales/i,
      }),
    ).toBeInTheDocument()
  })

  it('muestra la respiración regulada suave con aviso ante mareo o molestia', () => {
    const onComplete = vi.fn()
    const onStop = vi.fn()

    render(
      <GuidedExerciseRunner
        exerciseKey="regulated-breathing"
        stationTitle="Respiración regulada"
        onCompleteExercise={onComplete}
        onStopOrFinishEarly={onStop}
      />,
    )

    expect(screen.getByText(/paso 1 de 4/i)).toBeInTheDocument()
    expect(
      screen.getByText(/si sientes mareo, falta de aire o incomodidad/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: /animación visual de respiración regulada con expansión y contracción suave/i,
      }),
    ).toBeInTheDocument()
  })

  it('muestra autocompasión con tono amable y sin exigencia de perfección', () => {
    const onComplete = vi.fn()
    const onStop = vi.fn()

    render(
      <GuidedExerciseRunner
        exerciseKey="self-compassion"
        stationTitle="Recupera el equilibrio"
        onCompleteExercise={onComplete}
        onStopOrFinishEarly={onStop}
      />,
    )

    expect(screen.getByText(/paso 1 de 3/i)).toBeInTheDocument()
    expect(
      screen.getByText(/no necesitas exigirte sentirte bien de inmediato/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: /animación visual de autocompasión con resplandor cálido y sereno/i,
      }),
    ).toBeInTheDocument()
  })
})
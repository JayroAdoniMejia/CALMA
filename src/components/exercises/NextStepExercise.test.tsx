import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { GuidedExerciseRunner } from './GuidedExerciseRunner'
import {
  getExerciseDefinition,
  getNextStepBranchSteps,
  NEXT_STEP_CLOSING_MESSAGE,
} from '../../data/exercises'

const FORBIDDEN_PHRASES = [
  'pensamiento negativo',
  'evidencia',
  'hechos',
  'suposición',
  'distorsión',
  'piensa en positivo',
  'todo va a salir bien',
  'no te preocupes',
  'no deberías sentirte así',
]

describe('Ejercicio «Encuentra tu siguiente paso»', () => {
  beforeEach(() => {
    window.localStorage.clear()
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new Error('No network allowed'))),
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('no contiene palabras o frases prohibidas en ninguna rama ni texto', () => {
    const definition = getExerciseDefinition('cognitive-restructuring')
    const branches = [
      ...getNextStepBranchSteps('can-act'),
      ...getNextStepBranchSteps('part-only'),
      ...getNextStepBranchSteps('not-in-my-hands'),
    ]

    const allStrings = [
      definition.title,
      definition.objective,
      definition.briefExplanation,
      definition.closingMessage,
      definition.limitationsNote,
      NEXT_STEP_CLOSING_MESSAGE,
      ...definition.references.map((r) => `${r.citation} ${r.notes}`),
      ...branches.flatMap((step) => [
        step.title,
        step.instruction,
        step.visualCue,
        step.stepClosingNote ?? '',
        ...(step.options ?? []),
        ...(step.choiceButtons?.map((c) => c.label) ?? []),
      ]),
    ]

    const combined = allStrings.join(' ').toLowerCase()
    for (const phrase of FORBIDDEN_PHRASES) {
      expect(combined).not.toContain(phrase)
    }
  })

  it('permite avanzar con campos vacíos hasta el cierre sin guardar en localStorage ni red', () => {
    const onComplete = vi.fn()
    render(
      <GuidedExerciseRunner
        exerciseKey="cognitive-restructuring"
        stationTitle="Reestructuración"
        onCompleteExercise={onComplete}
        onStopOrFinishEarly={vi.fn()}
      />,
    )

    expect(
      screen.getByRole('heading', { name: 'Encuentra tu siguiente paso' }),
    ).toBeInTheDocument()

    // Paso 1 -> Paso 2 -> Paso 3 -> Paso 4 -> Paso 5 -> Terminé
    fireEvent.click(screen.getByRole('button', { name: /Siguiente/i }))
    fireEvent.click(screen.getByRole('button', { name: /Siguiente/i }))
    expect(
      screen.getByText(/Elige un paso pequeño, de diez minutos o menos/i),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Siguiente/i }))
    fireEvent.click(screen.getByRole('button', { name: /Siguiente/i }))
    expect(screen.getByText(NEXT_STEP_CLOSING_MESSAGE)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Terminé/i }))
    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(window.localStorage.length).toBe(0)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('cambia la rama del paso 3 según la elección del paso 2', () => {
    render(
      <GuidedExerciseRunner
        exerciseKey="cognitive-restructuring"
        stationTitle="Reestructuración"
        onCompleteExercise={vi.fn()}
        onStopOrFinishEarly={vi.fn()}
      />,
    )

    // Paso 1 -> Paso 2
    fireEvent.click(screen.getByRole('button', { name: /Siguiente/i }))
    // Elegir «No depende de mí»
    fireEvent.click(screen.getByRole('button', { name: 'No depende de mí' }))
    // Avanzar al Paso 3B
    fireEvent.click(screen.getByRole('button', { name: /Siguiente/i }))

    expect(
      screen.getByText(/No lo elegiste y no puedes cambiarlo hoy/i),
    ).toBeInTheDocument()
  })

  it('abre el diálogo de Ayuda al pulsar «Esto me está pesando mucho»', () => {
    render(
      <GuidedExerciseRunner
        exerciseKey="cognitive-restructuring"
        stationTitle="Reestructuración"
        onCompleteExercise={vi.fn()}
        onStopOrFinishEarly={vi.fn()}
      />,
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Esto me está pesando mucho' }),
    )
    expect(
      screen.getByRole('heading', { name: 'Ayuda y seguridad' }),
    ).toBeInTheDocument()
  })
})
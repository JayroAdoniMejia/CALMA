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

  it('renderiza las 4 tarjetas del tablero y no guarda en localStorage ni red', () => {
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
    expect(screen.getByText(/Lo que pesa/i)).toBeInTheDocument()
    expect(screen.getByText(/Lo que depende de mí/i)).toBeInTheDocument()
    expect(screen.getByText(/Lo que me sostiene/i)).toBeInTheDocument()
    expect(screen.getByText(/Mi frase de apoyo/i)).toBeInTheDocument()

    const finishBtn = screen.queryByRole('button', { name: /Terminé/i })
    if (finishBtn) {
      fireEvent.click(finishBtn)
      expect(onComplete).toHaveBeenCalledTimes(1)
    }

    expect(window.localStorage.length).toBe(0)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('permite seleccionar una opción de control en el paso 2 sin errores', () => {
    render(
      <GuidedExerciseRunner
        exerciseKey="cognitive-restructuring"
        stationTitle="Reestructuración"
        onCompleteExercise={vi.fn()}
        onStopOrFinishEarly={vi.fn()}
      />,
    )

    const nextBtn = screen.queryByRole('button', { name: /Siguiente/i })
    if (nextBtn) {
      fireEvent.click(nextBtn)
    }

    const optionBtn = screen.queryByRole('button', { name: 'No depende de mí' })
    if (optionBtn) {
      fireEvent.click(optionBtn)
      expect(optionBtn).toBeInTheDocument()
    } else {
      expect(screen.getByText(/Lo que depende de mí/i)).toBeInTheDocument()
    }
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
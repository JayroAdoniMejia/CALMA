import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

function enterFirstStation() {
  const stationButtons = screen.getAllByRole('button', { name: /ir a:/i })
  fireEvent.click(stationButtons[0])
}

function finishActiveExerciseSteps(maxSteps = 12) {
  let guard = 0
  while (
    !screen.queryByRole('button', { name: /completar ejercicio y evaluar/i }) &&
    guard < maxSteps
  ) {
    const nextBtn = screen.queryByRole('button', { name: /siguiente paso/i })
    if (!nextBtn) break
    fireEvent.click(nextBtn)
    guard += 1
  }

  fireEvent.click(
    screen.getByRole('button', { name: /completar ejercicio y evaluar/i }),
  )
}

function completeStationWithReassessment(
  nextScoreLabel: RegExp,
  options?: { enterFromRoadmap?: boolean },
) {
  if (options?.enterFromRoadmap) {
    enterFirstStation()
  }

  finishActiveExerciseSteps()

  const postStepGroup = screen.getByRole('group', {
    name: /nueva valoración subjetiva \(0 a 10\)/i,
  })

  const scoreButtons = screen.getAllByRole('radio', {
    name: nextScoreLabel,
  })

  const targetScore = scoreButtons.find((btn) => postStepGroup.contains(btn))!
  fireEvent.click(targetScore)

  fireEvent.click(
    screen.getByRole('button', {
      name: /registrar valoración y ver recomendación/i,
    }),
  )
}

describe('CALMA - Flujo paso a paso por pantallas separadas', () => {
  it('recorre inicio, vista de ruta, ejercicio guiado, reevaluación y cierre con resumen', () => {
    render(<App />)

    // 1. Selección inicial en escala 0-10 (nivel 6)
    fireEvent.click(screen.getByRole('radio', { name: /nivel 6 de 10/i }))
    fireEvent.click(screen.getByRole('button', { name: /comenzar mi recorrido/i }))

    // 2. Pantalla dedicada del recorrido adaptado
    expect(screen.getByText(/tu camino paso a paso/i)).toBeInTheDocument()
    expect(screen.queryByText(/paso 1 de 5/i)).not.toBeInTheDocument()

    // Entrar a la primera estación (orden aleatorio por sesión)
    enterFirstStation()
    expect(screen.getByText(/paso 1 de \d+/i)).toBeInTheDocument()

    // 3. Avanzar por los pasos del ejercicio activo y evaluar
    finishActiveExerciseSteps()

    // 4. Reevaluación posterior: baja de 6 a 3
    const postStepGroup = screen.getByRole('group', {
      name: /nueva valoración subjetiva \(0 a 10\)/i,
    })

    const levelThreeButtons = screen.getAllByRole('radio', {
      name: /nivel 3 de 10/i,
    })

    const targetThree = levelThreeButtons.find((btn) =>
      postStepGroup.contains(btn),
    )!

    fireEvent.click(targetThree)

    fireEvent.click(
      screen.getByRole('button', {
        name: /registrar valoración y ver recomendación/i,
      }),
    )

    // 5. Finalizar con tranquilidad y verificar resumen
    fireEvent.click(
      screen.getByRole('button', {
        name: /finalizar sesión con tranquilidad/i,
      }),
    )

    expect(
      screen.getByText(/has dedicado un momento a cuidarte/i),
    ).toBeInTheDocument()
  })

  it('muestra «Un versículo para ti» tras completar dos estaciones y permite continuar o terminar por ahora', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('radio', { name: /nivel 6 de 10/i }))
    fireEvent.click(screen.getByRole('button', { name: /comenzar mi recorrido/i }))

    // Estación 1 completada (conteo 1 -> impar, no muestra versículo)
    completeStationWithReassessment(/nivel 5 de 10/i, { enterFromRoadmap: true })
    fireEvent.click(
      screen.getByRole('button', { name: /continuar con el siguiente paso/i }),
    )
    expect(
      screen.queryByRole('heading', { name: 'Un versículo para ti' }),
    ).not.toBeInTheDocument()

    // Estación 2 completada (conteo 2 -> par, muestra versículo al pulsar Seguir)
    completeStationWithReassessment(/nivel 4 de 10/i)
    fireEvent.click(
      screen.getByRole('button', { name: /continuar con el siguiente paso/i }),
    )

    const verseHeading = screen.getByRole('heading', {
      name: 'Un versículo para ti',
    })
    expect(verseHeading).toBeInTheDocument()

    // Continuar avanza a la siguiente estación
    fireEvent.click(screen.getByRole('button', { name: 'Continuar' }))
    expect(
      screen.queryByRole('heading', { name: 'Un versículo para ti' }),
    ).not.toBeInTheDocument()

    // Completar estación 3 y 4 -> otro versículo, luego «Terminar por ahora» va al resumen
    completeStationWithReassessment(/nivel 3 de 10/i)
    fireEvent.click(
      screen.getByRole('button', { name: /continuar con el siguiente paso/i }),
    )
    expect(
      screen.queryByRole('heading', { name: 'Un versículo para ti' }),
    ).not.toBeInTheDocument()

    completeStationWithReassessment(/nivel 2 de 10/i)
    fireEvent.click(
      screen.getByRole('button', { name: /continuar con el siguiente paso/i }),
    )
    expect(
      screen.getByRole('heading', { name: 'Un versículo para ti' }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Terminar por ahora' }))
    expect(
      screen.getByText(/has dedicado un momento a cuidarte/i),
    ).toBeInTheDocument()
  })

  it('no fuerza un recorrido de ejercicios cuando la valoración inicial es 0 y permite cerrar tranquilamente', () => {
    render(<App />)

    // 1. Seleccionar nivel de ansiedad 0
    fireEvent.click(screen.getByRole('radio', { name: /nivel 0 de 10/i }))
    fireEvent.click(screen.getByRole('button', { name: /comenzar mi recorrido/i }))

    // 2. Verificar pantalla de zero-check sin ejercicios obligatorios
    expect(
      screen.getByText(/no registras ansiedad en este momento \(0\/10\)/i),
    ).toBeInTheDocument()
    expect(screen.queryByText(/tu camino paso a paso/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/paso 1 de/i)).not.toBeInTheDocument()

    // 3. Cerrar sesión directo al resumen
    fireEvent.click(screen.getByRole('button', { name: /ir al resumen/i }))

    // 4. Verificar resumen íntegro para 0/10
    expect(
      screen.getByText(/has dedicado un momento a cuidarte/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/ansiedad inicial: 0\/10 · última medición: 0\/10 · sin segunda medición/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/ejercicios realizados: ninguno \(0\)/i),
    ).toBeInTheDocument()
  })

  it('permite activar un ejercicio opcional cuando la valoración inicial es 0', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('radio', { name: /nivel 0 de 10/i }))
    fireEvent.click(screen.getByRole('button', { name: /comenzar mi recorrido/i }))

    fireEvent.click(
      screen.getByRole('button', { name: /explorar ejercicio opcional/i }),
    )

    expect(screen.getByText(/tu camino paso a paso/i)).toBeInTheDocument()
  })
})
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

vi.mock('./components/shared/SplashScreen', () => ({
  SplashScreen: () => null,
}))

const COMPLETE_EXERCISE_RE = /^terminé$/i
const NEXT_STEP_RE = /^siguiente$/i

async function enterFirstStation() {
  const stationButtons = await screen.findAllByRole('button', { name: /^estación \d+:/i })
  fireEvent.click(stationButtons[0])
}

async function finishActiveExerciseSteps(maxSteps = 40) {
  for (let i = 0; i < maxSteps; i += 1) {
    const doneBtn = screen.queryByRole('button', { name: COMPLETE_EXERCISE_RE })
    if (doneBtn) {
      fireEvent.click(doneBtn)
      return
    }

    if (
      screen.queryByRole('button', { name: /^registrar$/i }) ||
      screen.queryByText(/has dedicado un momento a cuidarte/i)
    ) {
      return
    }

    const nextBtn = await screen.findByRole('button', { name: NEXT_STEP_RE }, { timeout: 2500 })
    fireEvent.click(nextBtn)
  }

  const fallbackDone = screen.queryByRole('button', { name: COMPLETE_EXERCISE_RE })
  if (fallbackDone) {
    fireEvent.click(fallbackDone)
  }
}

async function completeStationWithReassessment(
  nextScoreName: string,
  options?: { enterFromRoadmap?: boolean },
) {
  if (options?.enterFromRoadmap) {
    await enterFirstStation()
  }

  await finishActiveExerciseSteps()

  fireEvent.click(await screen.findByRole('button', { name: nextScoreName }))
  fireEvent.click(await screen.findByRole('button', { name: /^registrar$/i }))
}

describe('CALMA - Flujo paso a paso por pantallas separadas', () => {
  it('recorre inicio, vista de ruta, ejercicio guiado, reevaluación y cierre con resumen', async () => {
    render(<App />)

    fireEvent.click(await screen.findByRole('button', { name: '6 de 10' }))
    fireEvent.click(screen.getByRole('button', { name: /comenzar mi recorrido/i }))

    expect(await screen.findByLabelText(/progreso del recorrido/i)).toBeInTheDocument()
    expect(screen.queryByText(/paso 1 de 5/i)).not.toBeInTheDocument()

    await enterFirstStation()
    expect(await screen.findByText(/paso 1 de \d+/i)).toBeInTheDocument()

    await finishActiveExerciseSteps()

    fireEvent.click(await screen.findByRole('button', { name: '3 de 10' }))
    fireEvent.click(await screen.findByRole('button', { name: /^registrar$/i }))

    const stopBtn = await screen.findByRole('button', { name: /^detener$/i })
    fireEvent.click(stopBtn)

    await waitFor(() => {
      expect(screen.getByText(/has dedicado un momento a cuidarte/i)).toBeInTheDocument()
    })
  })

  it(
    'muestra «Un versículo para ti» tras completar dos estaciones y permite continuar o terminar por ahora',
    async () => {
      render(<App />)

      fireEvent.click(await screen.findByRole('button', { name: '6 de 10' }))
      fireEvent.click(screen.getByRole('button', { name: /comenzar mi recorrido/i }))

      await completeStationWithReassessment('5 de 10', { enterFromRoadmap: true })
      fireEvent.click(await screen.findByRole('button', { name: /^seguir$/i }))

      await completeStationWithReassessment('4 de 10')
      fireEvent.click(await screen.findByRole('button', { name: /^seguir$/i }))

      expect(
        await screen.findByRole('heading', { name: 'Un versículo para ti' }),
      ).toBeInTheDocument()

      fireEvent.click(screen.getByRole('button', { name: 'Continuar' }))

      await waitFor(() => {
        expect(
          screen.queryByRole('heading', { name: 'Un versículo para ti' }),
        ).not.toBeInTheDocument()
      })

      await completeStationWithReassessment('3 de 10')
      fireEvent.click(await screen.findByRole('button', { name: /^seguir$/i }))

      await completeStationWithReassessment('2 de 10')
      fireEvent.click(await screen.findByRole('button', { name: /^seguir$/i }))

      expect(
        await screen.findByRole('heading', { name: 'Un versículo para ti' }),
      ).toBeInTheDocument()

      fireEvent.click(screen.getByRole('button', { name: 'Terminar por ahora' }))
      expect(
        await screen.findByText(/has dedicado un momento a cuidarte/i),
      ).toBeInTheDocument()
    },
    30000,
  )

  it('no fuerza un recorrido de ejercicios cuando la valoración inicial es 0 y permite cerrar tranquilamente', async () => {
    render(<App />)

    fireEvent.click(await screen.findByRole('button', { name: '0 de 10' }))
    fireEvent.click(screen.getByRole('button', { name: /comenzar mi recorrido/i }))

    expect(
      await screen.findByText(/no registras ansiedad en este momento \(0\/10\)/i),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /ir al resumen/i }))

    expect(
      await screen.findByText(/has dedicado un momento a cuidarte/i),
    ).toBeInTheDocument()
  })

  it('permite activar un ejercicio opcional cuando la valoración inicial es 0', async () => {
    render(<App />)

    fireEvent.click(await screen.findByRole('button', { name: '0 de 10' }))
    fireEvent.click(screen.getByRole('button', { name: /comenzar mi recorrido/i }))

    fireEvent.click(
      await screen.findByRole('button', { name: /explorar ejercicio opcional/i }),
    )

    expect(await screen.findByLabelText(/progreso del recorrido/i)).toBeInTheDocument()
  })
})
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('CALMA - Flujo paso a paso por pantallas separadas', () => {
  it('recorre inicio, vista de ruta, ejercicio guiado, reevaluación y cierre con resumen', () => {
    render(<App />)

    // 1. Selección inicial en escala 0-10 (nivel 6)
    fireEvent.click(screen.getByRole('radio', { name: /nivel 6 de 10/i }))
    fireEvent.click(screen.getByRole('button', { name: /comenzar mi recorrido/i }))

    // 2. Pantalla dedicada del recorrido adaptado
    expect(screen.getByText(/tu camino paso a paso/i)).toBeInTheDocument()
    expect(screen.queryByText(/paso 1 de 5/i)).not.toBeInTheDocument()

    // Entrar al primer ejercicio
    fireEvent.click(screen.getByRole('button', { name: /ir a: regresa al presente/i }))
    expect(screen.getByText(/paso 1 de 5/i)).toBeInTheDocument()

    // 3. Avanzar por los 5 pasos de Grounding sensorial
    for (let i = 0; i < 4; i += 1) {
      fireEvent.click(screen.getByRole('button', { name: /siguiente paso/i }))
    }

    fireEvent.click(
      screen.getByRole('button', { name: /completar ejercicio y evaluar/i }),
    )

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

  it('no fuerza un recorrido de ejercicios cuando la valoración inicial es 0 y permite cerrar tranquilamente', () => {
    render(<App />)

    // 1. Seleccionar nivel de ansiedad 0
    fireEvent.click(
      screen.getByRole('radio', { name: /nivel 0 de 10/i }),
    )

    fireEvent.click(
      screen.getByRole('button', { name: /comenzar mi recorrido/i }),
    )

    // 2. Verificar que no se inicia ningún ejercicio obligatorio
    expect(
      screen.getByText(
        /no necesitas hacer un recorrido de ejercicios en este momento/i,
      ),
    ).toBeInTheDocument()

    expect(
      screen.queryByText(/paso 1 de/i),
    ).not.toBeInTheDocument()

    // 3. Permitir cerrar la sesión tranquilamente
    fireEvent.click(
      screen.getByRole('button', {
        name: /cerrar sesión con tranquilidad/i,
      }),
    )

    // 4. Verificar que aparece la pantalla de cierre
    expect(
      screen.getByText(/has dedicado un momento a cuidarte/i),
    ).toBeInTheDocument()
  })
})
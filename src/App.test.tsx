import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('CALMA - Fase 3 Evaluación inicial', () => {
  it('permite seleccionar un nivel de 0 a 10 y conectar con el inicio del recorrido', () => {
    render(<App />)

    expect(
      screen.getByText(/¿qué nivel de ansiedad estás sintiendo ahora\?/i),
    ).toBeInTheDocument()

    const levelEightButton = screen.getByRole('radio', { name: /nivel 8 de 10/i })
    fireEvent.click(levelEightButton)

    expect(screen.getByTestId('initial-anxiety-selected-value')).toHaveTextContent('8')
    expect(screen.getByText(/ansiedad elevada/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /comenzar mi recorrido/i }))

    expect(screen.getByText(/nivel seleccionado: 8 \/ 10/i)).toBeInTheDocument()
    expect(screen.getByText(/ansiedad elevada/i)).toBeInTheDocument()
  })

  it('cubre los rangos 0-2, 3-4, 5-7 y 8-10 con su etiqueta orientativa', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('radio', { name: /nivel 1 de 10/i }))
    expect(screen.getByText(/ansiedad muy baja/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('radio', { name: /nivel 4 de 10/i }))
    expect(screen.getByText(/ansiedad leve/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('radio', { name: /nivel 6 de 10/i }))
    expect(screen.getByText(/ansiedad moderada/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('radio', { name: /nivel 9 de 10/i }))
    expect(screen.getByText(/ansiedad elevada/i)).toBeInTheDocument()
  })
})
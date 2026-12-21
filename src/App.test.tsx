import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

vi.mock('./components/shared/SplashScreen', () => ({
  SplashScreen: () => null,
}))

describe('CALMA - Fase 3 Evaluación inicial', () => {
  it('permite seleccionar un nivel de 0 a 10 y conectar con el inicio del recorrido', async () => {
    render(<App />)

    expect(
      await screen.findByRole('heading', {
        name: /qué nivel de ansiedad estás sintiendo ahora/i,
      }),
    ).toBeInTheDocument()

    const levelEightButton = screen.getByRole('button', { name: '8 de 10' })
    fireEvent.click(levelEightButton)

    expect(levelEightButton).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(/ansiedad elevada/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /comenzar mi recorrido/i }))

    await waitFor(
      () => {
        expect(screen.queryByRole('button', { name: '8 de 10' })).not.toBeInTheDocument()
        expect(
          screen.queryByLabelText(/progreso del recorrido/i) ??
            screen.queryByRole('button', { name: /^estación 1:/i }) ??
            screen.queryByText(/paso 1 de \d+/i),
        ).toBeTruthy()
      },
      { timeout: 4000 },
    )
  })

  it('cubre los rangos 0-2, 3-4, 5-7 y 8-10 con su etiqueta orientativa', async () => {
    render(<App />)

    fireEvent.click(await screen.findByRole('button', { name: '1 de 10' }))
    expect(screen.getByText(/ansiedad muy baja/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '4 de 10' }))
    expect(screen.getByText(/ansiedad leve/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '6 de 10' }))
    expect(screen.getByText(/ansiedad moderada/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '9 de 10' }))
    expect(screen.getByText(/ansiedad elevada/i)).toBeInTheDocument()
  })
})
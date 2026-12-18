import { useState } from 'react'
import { AnxietyScale } from '../components/assessment/AnxietyScale'
import { SerenityIllustration } from '../components/animations/SerenityIllustration'
import { CalmCard } from '../components/shared/CalmCard'
import { CalmButton } from '../components/shared/CalmButton'
import type { AnxietyScore } from '../types/anxiety'

interface LandingPageProps {
  onStartJourney: (payload: { score: AnxietyScore }) => void
}

export function LandingPage({ onStartJourney }: LandingPageProps) {
  const [score, setScore] = useState<AnxietyScore>(5)

  return (
    <div className="space-y-4 py-2">
      <SerenityIllustration />

      <div className="text-center space-y-2 px-2">
        <h1 className="font-display text-[1.85rem] sm:text-[2.15rem] font-semibold leading-[1.2] text-[var(--ink)]">
          No tienes que resolverlo todo ahora cariño.
        </h1>
        <p className="text-[1rem] leading-[1.6] text-[var(--mut)] max-w-xl mx-auto">
          Tómate un momento. Vamos a encontrar juntos un camino hacia la calma.
        </p>
      </div>

      <CalmCard className="space-y-5">
        <h2 className="font-display text-[1.15rem] font-semibold text-center text-[var(--ink)]">
          ¿Qué nivel de ansiedad estás sintiendo ahora mi amor?
        </h2>

        <AnxietyScale
          idPrefix="home-anxiety"
          value={score}
          onChange={setScore}
          questionText="¿Qué nivel de ansiedad estás sintiendo ahora?"
        />

        <p className="text-center text-[0.85rem] leading-[1.5] text-[var(--mut)]">
          Es tu valoración personal de 0 a 10. Los rangos son orientativos, no puntos de corte clínicos.
        </p>

        <div className="flex justify-center pt-1">
          <CalmButton variant="primary" onClick={() => onStartJourney({ score })}>
            Comenzar mi recorrido
          </CalmButton>
        </div>
      </CalmCard>

      <p className="text-center text-[0.85rem] leading-[1.55] text-[var(--mut)] px-2">
        CALMA es una herramienta de autoayuda y no sustituye la atención médica ni psicológica. El botón «Ayuda» está siempre arriba.
      </p>
    </div>
  )
}
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { CalmButton } from '../components/shared/CalmButton'
import { CalmCard } from '../components/shared/CalmCard'
import { SerenityIllustration } from '../components/animations/SerenityIllustration'
import { AnxietyScale } from '../components/assessment/AnxietyScale'
import { getAnxietyBand } from '../data/protocols'
import type { AnxietyScore, InitialAssessmentResult } from '../types/anxiety'

interface LandingPageProps {
  initialScore?: AnxietyScore
  onStartJourney?: (assessment: InitialAssessmentResult) => void
}

export function LandingPage({
  initialScore = 5,
  onStartJourney,
}: LandingPageProps) {
  const [selectedScore, setSelectedScore] = useState<AnxietyScore>(initialScore)

  const handleStart = () => {
    const band = getAnxietyBand(selectedScore)
    onStartJourney?.({
      score: selectedScore,
      band,
      protocolId: band.protocolId,
      recordedAt: new Date().toISOString(),
    })
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-7 sm:px-6 sm:py-10">
      <CalmCard className="space-y-6 text-center">
        <SerenityIllustration />

        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#23333D]">
            No tienes que resolverlo todo ahora
          </h1>
          <p className="mx-auto max-w-lg text-sm sm:text-base leading-relaxed text-[#5A6D78]">
            Tómate un momento. Vamos a encontrar juntos un camino hacia la calma
          </p>
        </div>

        <AnxietyScale value={selectedScore} onChange={setSelectedScore} />

        <div className="pt-1">
          <CalmButton
            fullWidth
            onClick={handleStart}
            aria-label="Comenzar mi recorrido"
          >
            <span>Comenzar mi recorrido</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </CalmButton>
        </div>
      </CalmCard>
    </div>
  )
}
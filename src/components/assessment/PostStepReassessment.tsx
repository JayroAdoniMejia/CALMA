import { useEffect, useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Flag,
  HeartHandshake,
  Sparkles,
} from 'lucide-react'
import { AnxietyScale } from './AnxietyScale'
import { CalmCard } from '../shared/CalmCard'
import { CalmButton } from '../shared/CalmButton'
import { SupportResourcesCard } from '../shared/SupportResourcesCard'
import { getExerciseDefinition } from '../../data/exercises'
import type {
  AnxietyMeasurement,
  AnxietyScore,
  ExerciseKey,
  RecommendationDecision,
} from '../../types/anxiety'

interface PostStepReassessmentProps {
  initialScore: AnxietyScore
  currentScore: AnxietyScore
  latestMeasurement: AnxietyMeasurement | null
  decision: RecommendationDecision | null
  hasMoreSteps: boolean
  onSubmitScore: (newScore: AnxietyScore) => void
  onChooseAlternative: (exerciseKey: ExerciseKey) => void
  onContinueNextStep: () => void
  onFinishSession: () => void
}

function formatDeltaLabel(delta: number): string {
  if (delta === 0) return '0 (sin cambio)'
  return delta > 0 ? `+${delta}` : `${delta}`
}

export function PostStepReassessment({
  initialScore,
  currentScore,
  latestMeasurement,
  decision,
  hasMoreSteps,
  onSubmitScore,
  onChooseAlternative,
  onContinueNextStep,
  onFinishSession,
}: PostStepReassessmentProps) {
  const [candidateScore, setCandidateScore] = useState<AnxietyScore>(currentScore)
  const [showManualSupport, setShowManualSupport] = useState(false)

  useEffect(() => {
    setCandidateScore(currentScore)
  }, [currentScore, latestMeasurement?.recordedAt])

  const suggestedExercise = decision?.suggestedExerciseKey
    ? getExerciseDefinition(decision.suggestedExerciseKey)
    : null

  const handleConfirmScore = () => {
    onSubmitScore(candidateScore)
  }

  return (
    <CalmCard className="space-y-6">
      <div className="space-y-1.5 border-b border-[#EFEAE0] pb-4">
        <p className="text-xs font-medium uppercase tracking-wider text-[#5D8276]">
          Evaluación posterior al ejercicio
        </p>
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#23333D]">
          ¿Cómo te sientes ahora tras este paso?
        </h3>
        <p className="text-sm text-[#5A6D78]">
          Elige el número que mejor refleje tu sensación actual para adaptar el siguiente momento a tu ritmo.
        </p>
      </div>

      <AnxietyScale
        idPrefix="post-step-anxiety"
        value={candidateScore}
        onChange={setCandidateScore}
        questionText="Nueva valoración subjetiva (0 a 10)"
      />

      {!decision ? (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <CalmButton onClick={handleConfirmScore}>
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Registrar valoración y ver recomendación</span>
          </CalmButton>

          <CalmButton variant="ghost" onClick={onFinishSession}>
            <Flag className="h-4 w-4" aria-hidden="true" />
            <span>Finalizar sesión</span>
          </CalmButton>
        </div>
      ) : (
        <div className="space-y-5 pt-1">
          {latestMeasurement && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4 text-xs">
              <div>
                <span className="block text-[#6E7F89]">Medición anterior</span>
                <strong className="font-display text-base text-[#23333D]">
                  {latestMeasurement.previousScore} / 10
                </strong>
              </div>
              <div>
                <span className="block text-[#6E7F89]">Cambio respecto a la anterior</span>
                <strong className="font-display text-base text-[#23333D]">
                  {formatDeltaLabel(latestMeasurement.deltaFromPrevious)}
                </strong>
              </div>
              <div>
                <span className="block text-[#6E7F89]">
                  Cambio desde el inicio ({initialScore}/10)
                </span>
                <strong className="font-display text-base text-[#23333D]">
                  {formatDeltaLabel(latestMeasurement.deltaFromInitial)}
                </strong>
              </div>
            </div>
          )}

          <div
            className="rounded-2xl bg-[#E6EFEA]/65 border border-[#C6D8CE] p-4 sm:p-5 space-y-2"
            role="status"
            aria-live="polite"
          >
            <p className="font-display text-base sm:text-lg font-semibold text-[#23333D]">
              {decision.message}
            </p>
            <p className="text-sm text-[#3F534C] leading-relaxed">
              {decision.subMessage}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {decision.suggestedExerciseKey && suggestedExercise && (
              <CalmButton
                onClick={() => onChooseAlternative(decision.suggestedExerciseKey!)}
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>
                  {decision.shouldStopCurrentStep
                    ? `Probar alternativa suave: ${suggestedExercise.title}`
                    : `Probar técnica alternativa: ${suggestedExercise.title}`}
                </span>
              </CalmButton>
            )}

            {!decision.shouldStopCurrentStep && hasMoreSteps && (
              <CalmButton
                variant={decision.suggestedExerciseKey ? 'secondary' : 'primary'}
                onClick={onContinueNextStep}
              >
                <span>Continuar con el siguiente paso</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </CalmButton>
            )}

            {decision.canFinishEarly && (
              <CalmButton variant="secondary" onClick={onFinishSession}>
                <Flag className="h-4 w-4" aria-hidden="true" />
                <span>
                  {decision.trend === 'decreased-2-or-more'
                    ? 'Finalizar sesión con tranquilidad'
                    : 'Finalizar ahora'}
                </span>
              </CalmButton>
            )}

            <CalmButton
              variant="ghost"
              onClick={() => setShowManualSupport((prev) => !prev)}
            >
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <span>
                {showManualSupport ? 'Ocultar recursos de apoyo' : 'Recursos de apoyo'}
              </span>
            </CalmButton>
          </div>

          {(decision.showSupportResources || showManualSupport) && (
            <SupportResourcesCard highlighted={decision.showSupportResources} />
          )}
        </div>
      )}
    </CalmCard>
  )
}
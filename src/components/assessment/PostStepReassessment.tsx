import { useEffect, useState } from 'react'
import { AnxietyScale } from './AnxietyScale'
import { CalmCard } from '../shared/CalmCard'
import { CalmButton } from '../shared/CalmButton'
import type { AnxietyScore } from '../../types/anxiety'

interface PostStepReassessmentProps {
  initialScore: AnxietyScore
  currentScore: AnxietyScore
  latestMeasurement: { score: AnxietyScore } | null
  decision: {
    message?: string
    nextStepTitle?: string | null
    hasNextStep?: boolean
    shouldShowHelpNote?: boolean
  } | null
  hasMoreSteps: boolean
  onSubmitScore: (score: AnxietyScore) => void
  onChooseAlternative: () => void
  onContinueNextStep: () => void
  onFinishSession: () => void
}

export function PostStepReassessment({
  currentScore,
  latestMeasurement,
  decision,
  hasMoreSteps,
  onSubmitScore,
  onContinueNextStep,
  onFinishSession,
}: PostStepReassessmentProps) {
  const previousScore = latestMeasurement?.score ?? currentScore
  const [selectedScore, setSelectedScore] = useState<AnxietyScore>(previousScore)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setSelectedScore(previousScore)
    setSubmitted(false)
  }, [previousScore])

  const handleRegister = () => {
    onSubmitScore(selectedScore)
    setSubmitted(true)
  }

  if (!submitted) {
    return (
      <CalmCard className="space-y-5">
        <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-mut">
          Reevaluación
        </p>

        <h2 className="font-display text-[1.4rem] font-semibold leading-[1.25] text-ink">
          Después de este ejercicio, ¿qué nivel de ansiedad estás sintiendo ahora cariño?
        </h2>

        <AnxietyScale
          idPrefix="reeval-anxiety"
          value={selectedScore}
          onChange={setSelectedScore}
          questionText="Después de este ejercicio, ¿qué nivel de ansiedad estás sintiendo ahora?"
        />

        <p className="text-center text-[0.9rem] text-mut">
          Medición anterior: {previousScore}/10
        </p>

        <div className="flex justify-center pt-1">
          <CalmButton variant="primary" onClick={handleRegister}>
            Registrar
          </CalmButton>
        </div>
      </CalmCard>
    )
  }

  const diff = previousScore - selectedScore
  const canContinue = hasMoreSteps && (decision?.hasNextStep ?? true)
  const showHelpNotice =
    selectedScore >= 8 || diff < 0 || Boolean(decision?.shouldShowHelpNote)

  const defaultMessage = (() => {
    let base = ''
    if (diff < 0) {
      base =
        'Está bien detenernos. No necesitas continuar con un ejercicio que te hace sentir peor.'
    } else if (diff === 0) {
      base =
        'No pasa nada. No todas las técnicas funcionan igual para todas las personas.'
    } else if (diff === 1) {
      base =
        'Notaste un pequeño cambio, y eso cuenta. Puedes seguir a tu ritmo.'
    } else {
      base =
        'Parece que este ejercicio te ha ayudado. Has notado una disminución en tu ansiedad.'
    }

    if (diff >= 0 && !canContinue) {
      base += ' Ya recorrimos las técnicas disponibles; puedes cerrar cuando quieras.'
    }
    return base
  })()

  return (
    <CalmCard className="space-y-5">
      <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-mut">
        {previousScore}/10 → {selectedScore}/10
      </p>

      <h2 className="font-display text-[1.35rem] font-semibold leading-[1.3] text-ink">
        {decision?.message || defaultMessage}
      </h2>

      <div className="flex flex-col gap-3 pt-1">
        {canContinue && (
          <CalmButton variant="primary" onClick={onContinueNextStep}>
            Seguir
          </CalmButton>
        )}
        <CalmButton variant="ghost" onClick={onFinishSession}>
          Detener
        </CalmButton>
      </div>

      {canContinue && decision?.nextStepTitle ? (
        <p className="text-[0.9rem] text-mut">
          Siguiente: {decision.nextStepTitle}
        </p>
      ) : null}

      {showHelpNotice ? (
        <p className="text-[0.9rem] text-mut">
          Si lo necesitas, hay ayuda humana disponible en el botón «Ayuda».
        </p>
      ) : null}
    </CalmCard>
  )
}
import { useEffect, useRef, useState } from 'react'
import { AnxietyScale } from './AnxietyScale'
import { CalmCard } from '../shared/CalmCard'
import { CalmButton } from '../shared/CalmButton'
import { resolveProtocolForScore } from '../../engine/recommendationEngine'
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
  allowOptionalExercises?: boolean
  resetKey?: string | number
  onSubmitScore: (score: AnxietyScore) => void
  onChooseAlternative: () => void
  onContinueNextStep: () => void
  onEnableOptionalExercises?: () => void
  onFinishSession: () => void
}

export function PostStepReassessment({
  currentScore,
  latestMeasurement,
  decision,
  hasMoreSteps,
  allowOptionalExercises = false,
  resetKey,
  onSubmitScore,
  onContinueNextStep,
  onEnableOptionalExercises,
  onFinishSession,
}: PostStepReassessmentProps) {
  const previousScore = latestMeasurement?.score ?? currentScore
  const [selectedScore, setSelectedScore] = useState<AnxietyScore>(previousScore)
  const [submitted, setSubmitted] = useState(false)
  const [submittedScore, setSubmittedScore] = useState<AnxietyScore | null>(null)
  const baselineScoreRef = useRef<AnxietyScore>(previousScore)

  useEffect(() => {
    setSubmitted(false)
    setSubmittedScore(null)
    baselineScoreRef.current = previousScore
    setSelectedScore(previousScore)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey])

  useEffect(() => {
    if (!submitted) {
      baselineScoreRef.current = previousScore
      setSelectedScore(previousScore)
    }
  }, [previousScore, submitted])

  const handleRegister = () => {
    baselineScoreRef.current = previousScore
    setSubmittedScore(selectedScore)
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
          questionText="Después de este ejercicio, ¿qué nivel de ansiedad estás sintiendo ahora mi amor?"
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

  const baselineScore = baselineScoreRef.current
  const effectiveScore = submittedScore ?? selectedScore

  const zeroResolution = resolveProtocolForScore(effectiveScore, {
    allowOptionalWhenZero: allowOptionalExercises,
  })
  const isZeroAnxiety = zeroResolution.reason === 'zero-anxiety'

  const diff = baselineScore - effectiveScore
  const canContinue = hasMoreSteps && (decision?.hasNextStep ?? true)
  const showHelpNotice =
    !isZeroAnxiety &&
    (effectiveScore >= 8 || diff < 0 || Boolean(decision?.shouldShowHelpNote))

  const defaultMessage = (() => {
    if (isZeroAnxiety) {
      return 'Tu nivel de ansiedad ahora es 0/10. Puedes cerrar tu sesión con el resumen o explorar un ejercicio opcional si lo deseas.'
    }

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

  const handleOptionalContinue = () => {
    onEnableOptionalExercises?.()
    onContinueNextStep()
  }

  return (
    <CalmCard className="space-y-5">
      <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-mut">
        {baselineScore}/10 → {effectiveScore}/10
      </p>

      <h2 className="font-display text-[1.35rem] font-semibold leading-[1.3] text-ink">
        {isZeroAnxiety ? defaultMessage : decision?.message || defaultMessage}
      </h2>

      <div className="flex flex-col gap-3 pt-1">
        {isZeroAnxiety ? (
          <>
            <CalmButton variant="primary" onClick={onFinishSession}>
              Finalizar sesión
            </CalmButton>
            {canContinue && (
              <CalmButton variant="ghost" onClick={handleOptionalContinue}>
                Continuar (opcional)
              </CalmButton>
            )}
          </>
        ) : (
          <>
            {canContinue && (
              <CalmButton variant="primary" onClick={onContinueNextStep}>
                Seguir
              </CalmButton>
            )}
            <CalmButton variant="ghost" onClick={onFinishSession}>
              Detener
            </CalmButton>
          </>
        )}
      </div>

      {canContinue && decision?.nextStepTitle ? (
        <p className="text-[0.9rem] text-mut">
          {isZeroAnxiety ? 'Opcional: ' : 'Siguiente: '}
          {decision.nextStepTitle}
        </p>
      ) : null}

      {showHelpNotice ? (
        <aside
          aria-label="Recursos de apoyo y orientación"
          className="rounded-2xl border border-line bg-[color-mix(in_srgb,var(--bg)_65%,transparent)] p-3.5 text-[0.9rem] text-mut"
        >
          Si lo necesitas, hay ayuda humana disponible en el botón «Ayuda».
        </aside>
      ) : null}
    </CalmCard>
  )
}
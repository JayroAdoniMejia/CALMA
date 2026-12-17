import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { getExerciseDefinition } from '../../data/exercises'
import type { ExerciseKey } from '../../types/anxiety'
import { CalmCard } from '../shared/CalmCard'
import { CalmButton } from '../shared/CalmButton'

interface GuidedExerciseRunnerProps {
  exerciseKey: ExerciseKey
  stationTitle: string
  onCompleteExercise: () => void
  onStopOrFinishEarly: () => void
}

export function GuidedExerciseRunner({
  exerciseKey,
  stationTitle,
  onCompleteExercise,
  onStopOrFinishEarly,
}: GuidedExerciseRunnerProps) {
  const exercise = getExerciseDefinition(exerciseKey)
  const [stepIndex, setStepIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)

  const hasSpeechSynthesis =
    typeof window !== 'undefined' && 'speechSynthesis' in window

  const stopNarration = () => {
    if (hasSpeechSynthesis) {
      window.speechSynthesis.cancel()
    }
    setIsSpeaking(false)
  }

  useEffect(() => {
    setStepIndex(0)
    setIsPaused(false)
    stopNarration()
    return () => {
      stopNarration()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exerciseKey, stationTitle])

  useEffect(() => {
    stopNarration()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex])

  const totalSteps = exercise.steps.length
  const activeStep = exercise.steps[stepIndex] ?? exercise.steps[0]
  const isLastStep = stepIndex >= totalSteps - 1

  const minutesMatch = exercise.estimatedDurationLabel.match(/\d+/)
  const minutesNumber = minutesMatch ? minutesMatch[0] : '2'

  const handleToggleNarration = () => {
    if (!hasSpeechSynthesis) return
    if (isSpeaking) {
      stopNarration()
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(activeStep.instruction)
    utterance.lang = 'es-ES'
    utterance.rate = 0.85
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)
    setIsSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }

  const handleBack = () => {
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1)
    }
  }

  const handleNext = () => {
    if (!isLastStep) {
      setStepIndex((prev) => prev + 1)
    } else {
      stopNarration()
      onCompleteExercise()
    }
  }

  const handleTogglePause = () => {
    setIsPaused((prev) => {
      const next = !prev
      if (next) {
        stopNarration()
      }
      return next
    })
  }

  const handleStopExercise = () => {
    stopNarration()
    onStopOrFinishEarly()
  }

  const handleFinishNow = () => {
    stopNarration()
    onStopOrFinishEarly()
  }

  const progressPercent = Math.round(((stepIndex + 1) / totalSteps) * 100)
  const primaryReference =
    exercise.references[0]?.citation ??
    'OMS, Doing What Matters in Times of Stress (2020).'

  return (
    <CalmCard className="space-y-4">
      <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-[var(--mut)]">
        ~{minutesNumber} min · paso {stepIndex + 1} de {totalSteps}
      </p>

      <div className="space-y-1">
        <h2 className="font-display text-[1.45rem] font-semibold leading-[1.25] text-[var(--ink)]">
          {exercise.title}
        </h2>
        <p className="text-[0.95rem] text-[var(--mut)]">
          {exercise.objective}
        </p>
      </div>

      {/* Stage base (las escenas específicas llegan en la Fase E) */}
      <div
        role="img"
        aria-label={`Escena del paso ${stepIndex + 1}: ${activeStep.title}`}
        style={{
          background:
            'linear-gradient(180deg, var(--bg2) 0%, color-mix(in srgb, var(--bg2) 40%, transparent) 100%)',
        }}
        className="rounded-[20px] p-[0.6rem] text-center space-y-2"
      >
        <div className="rounded-[14px] bg-[var(--cl)]/75 px-4 py-6 text-[0.92rem] text-[var(--mut)]">
          <p className="font-medium text-[var(--ink)]">{activeStep.title}</p>
          <p className="mt-1">{activeStep.visualCue}</p>
          {isPaused ? (
            <p className="mt-2 text-xs italic text-[var(--mut)]">En pausa</p>
          ) : null}
        </div>
      </div>

      {/* Texto del paso (Fraunces 400, 1.3rem/1.5, aria-live="polite") */}
      <div className="min-h-[4.2rem] flex items-center py-1">
        <AnimatePresence mode="wait">
          <motion.p
            key={`${exercise.key}-${activeStep.stepNumber}`}
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            style={{ fontWeight: 400 }}
            className="font-display text-[1.3rem] leading-[1.5] text-[var(--ink)]"
          >
            {activeStep.instruction}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Barra de progreso (5px, --line, relleno --acc con transición 0.8s) */}
      <div
        aria-hidden="true"
        className="h-[5px] w-full overflow-hidden rounded-full bg-[var(--line)]"
      >
        <div
          style={{
            width: `${progressPercent}%`,
            transition: 'width 0.8s ease',
          }}
          className="h-full rounded-full bg-[var(--acc)]"
        />
      </div>

      {/* Controles principales: ← Atrás · Pausar/Reanudar · Siguiente → / Terminé */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <CalmButton
            variant="ghost"
            onClick={handleBack}
            disabled={stepIndex === 0}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Atrás</span>
          </CalmButton>

          <CalmButton
            variant="ghost"
            onClick={handleTogglePause}
            aria-pressed={isPaused}
          >
            {isPaused ? (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Reanudar</span>
              </>
            ) : (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>Pausar</span>
              </>
            )}
          </CalmButton>
        </div>

        <CalmButton variant="primary" onClick={handleNext}>
          {isLastStep ? (
            <span>Terminé</span>
          ) : (
            <>
              <span>Siguiente</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </CalmButton>
      </div>

      {/* Fila centrada de LinkButtons */}
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1">
        {hasSpeechSynthesis && (
          <CalmButton variant="link" onClick={handleToggleNarration}>
            {isSpeaking ? 'Detener narración' : 'Escuchar o detener narración'}
          </CalmButton>
        )}

        <CalmButton variant="link" onClick={handleStopExercise}>
          Detener este ejercicio
        </CalmButton>

        <CalmButton variant="link" onClick={handleFinishNow}>
          Terminar por ahora
        </CalmButton>
      </div>

      {/* Referencia breve */}
      <p className="border-t border-[var(--line)] pt-3 text-[0.84rem] text-[var(--mut)]">
        Inspirado en: {primaryReference}
      </p>
    </CalmCard>
  )
}
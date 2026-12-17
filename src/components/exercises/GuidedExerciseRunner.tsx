import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { getExerciseDefinition } from '../../data/exercises'
import type { ExerciseKey } from '../../types/anxiety'
import { CalmCard } from '../shared/CalmCard'
import { CalmButton } from '../shared/CalmButton'
import { GroundingScene } from '../animations/GroundingScene'
import { CognitiveUnhookingScene } from '../animations/CognitiveUnhookingScene'
import { RestructuringCardsStage } from '../animations/RestructuringCardsStage'
import { MuscleRelaxationScene } from '../animations/MuscleRelaxationScene'
import { BreathingGuideScene } from '../animations/BreathingGuideScene'
import { SelfCompassionScene } from '../animations/SelfCompassionScene'
import { GuidedPrayerCard } from './GuidedPrayerCard'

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
  const [reframeNotes, setReframeNotes] = useState<Record<number, string>>({})
  const [noTensionMode, setNoTensionMode] = useState(false)
  const [showPrayer, setShowPrayer] = useState(false)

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
    setReframeNotes({})
    setNoTensionMode(false)
    setShowPrayer(false)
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

  if (showPrayer) {
    return (
      <GuidedPrayerCard
        onDone={() => {
          setShowPrayer(false)
          onCompleteExercise()
        }}
        onCancel={() => setShowPrayer(false)}
      />
    )
  }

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

  const handleSkipZone = () => {
    stopNarration()
    if (stepIndex + 2 < totalSteps) {
      setStepIndex((prev) => prev + 2)
    } else if (!isLastStep) {
      setStepIndex(totalSteps - 1)
    } else {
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

  const renderStage = () => {
    if (exercise.key === 'cognitive-unhooking') {
      return (
        <CognitiveUnhookingScene
          stepNumber={activeStep.stepNumber}
          isPaused={isPaused}
        />
      )
    }

    if (exercise.key === 'cognitive-restructuring') {
      return (
        <RestructuringCardsStage
          currentStepNumber={activeStep.stepNumber}
          notes={reframeNotes}
          onChangeNote={(num, val) =>
            setReframeNotes((prev) => ({ ...prev, [num]: val }))
          }
        />
      )
    }

    if (exercise.key === 'progressive-muscle-relaxation') {
      const zoneIdx = Math.floor(stepIndex / 2) % 6
      const tensePhase: 'tense' | 'relax' =
        noTensionMode || stepIndex % 2 === 1 ? 'relax' : 'tense'
      return (
        <MuscleRelaxationScene
          zoneIndex={zoneIdx}
          mode={tensePhase}
          isPaused={isPaused}
        />
      )
    }

    if (exercise.key === 'regulated-breathing') {
      return <BreathingGuideScene isPaused={isPaused} />
    }

    if (exercise.key === 'self-compassion') {
      return (
        <SelfCompassionScene
          stepNumber={activeStep.stepNumber}
          isPaused={isPaused}
        />
      )
    }

    return (
      <GroundingScene
        stepNumber={activeStep.stepNumber}
        isPaused={isPaused}
      />
    )
  }

  return (
    <CalmCard className="space-y-4">
      <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-mut">
        ~{minutesNumber} min · paso {stepIndex + 1} de {totalSteps}
      </p>

      <div className="space-y-1">
        <h2 className="font-display text-[1.45rem] font-semibold leading-[1.25] text-ink">
          {exercise.title}
        </h2>
        <p className="text-[0.95rem] text-mut">
          {exercise.objective}
        </p>
      </div>

      {renderStage()}

      {exercise.key === 'progressive-muscle-relaxation' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-line bg-cl/60 px-4 py-2.5 text-[0.9rem] text-ink">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={noTensionMode}
              onChange={(e) => setNoTensionMode(e.target.checked)}
              className="h-4 w-4 accent-acc"
            />
            <span>Versión sin tensar (solo notar y soltar)</span>
          </label>

          <CalmButton variant="ghost" onClick={handleSkipZone}>
            Omitir esta zona
          </CalmButton>
        </div>
      )}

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
            className="font-display text-[1.3rem] leading-[1.5] text-ink"
          >
            {activeStep.instruction}
          </motion.p>
        </AnimatePresence>
      </div>

      <div
        aria-hidden="true"
        className="h-[5px] w-full overflow-hidden rounded-full bg-line"
      >
        <div
          style={{
            width: `${progressPercent}%`,
            transition: 'width 0.8s ease',
          }}
          className="h-full rounded-full bg-acc"
        />
      </div>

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

      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1">
        <CalmButton
          variant="link"
          onClick={() => {
            stopNarration()
            setShowPrayer(true)
          }}
        >
          Oración guiada para calmar la ansiedad
        </CalmButton>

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

      <p className="border-t border-line pt-3 text-[0.84rem] text-mut">
        Inspirado en: {primaryReference}
      </p>
    </CalmCard>
  )
}
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Pause,
  Play,
  RotateCcw,
  Square,
} from 'lucide-react'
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
  const [showReferences, setShowReferences] = useState(false)

  useEffect(() => {
    setStepIndex(0)
    setIsPaused(false)
    setShowReferences(false)
  }, [exerciseKey, stationTitle])

  const totalSteps = exercise.steps.length
  const activeStep = exercise.steps[stepIndex] ?? exercise.steps[0]
  const isLastStep = stepIndex >= totalSteps - 1

  const handleBack = () => {
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1)
    }
  }

  const handleNext = () => {
    if (!isLastStep) {
      setStepIndex((prev) => prev + 1)
    } else {
      onCompleteExercise()
    }
  }

  const handleRestartSteps = () => {
    setStepIndex(0)
    setIsPaused(false)
  }

  const renderAnimationScene = () => {
    if (exercise.key === 'grounding-sensory') {
      const groundingTarget =
        activeStep.cueTarget === 'posture' ||
        activeStep.cueTarget === 'sight' ||
        activeStep.cueTarget === 'sound' ||
        activeStep.cueTarget === 'touch' ||
        activeStep.cueTarget === 'presence'
          ? activeStep.cueTarget
          : 'presence'
      return <GroundingScene cueTarget={groundingTarget} isPaused={isPaused} />
    }

    if (exercise.key === 'cognitive-unhooking') {
      return (
        <CognitiveUnhookingScene
          isPaused={isPaused}
          stepNumber={activeStep.stepNumber}
        />
      )
    }

    if (exercise.key === 'cognitive-restructuring' && exercise.restructuringExample) {
      return (
        <RestructuringCardsStage
          currentStepNumber={activeStep.stepNumber}
          example={exercise.restructuringExample}
        />
      )
    }

    if (exercise.key === 'progressive-muscle-relaxation') {
      return (
        <MuscleRelaxationScene
          cueTarget={activeStep.cueTarget}
          isPaused={isPaused}
        />
      )
    }

    if (exercise.key === 'regulated-breathing') {
      return (
        <BreathingGuideScene
          cueTarget={activeStep.cueTarget}
          isPaused={isPaused}
        />
      )
    }

    if (exercise.key === 'self-compassion') {
      return (
        <SelfCompassionScene
          cueTarget={activeStep.cueTarget}
          isPaused={isPaused}
        />
      )
    }

    return (
      <div className="rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4 text-xs sm:text-sm text-[#5A6D78]">
        Indicador visual del paso: <strong>{activeStep.visualCue}</strong>
      </div>
    )
  }

  return (
    <CalmCard className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-[#EFEAE0] pb-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium uppercase tracking-wider text-[#5D8276]">
            {stationTitle} · {exercise.title}
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#23333D]">
            {exercise.objective}
          </h3>
          <p className="text-sm text-[#5A6D78] leading-relaxed">
            {exercise.briefExplanation}
          </p>
        </div>

        <span className="inline-flex w-fit shrink-0 rounded-full bg-[#F2ECE2] px-3 py-1.5 text-xs font-medium text-[#3C4E57]">
          {exercise.estimatedDurationLabel}
        </span>
      </div>

      <div className="rounded-2xl bg-[#DCEAF2]/45 border border-[#C6DCE8] px-4 py-3 text-sm text-[#243B47] italic">
        “{exercise.narration}”
      </div>

      {exercise.comfortNotice && (
        <div className="rounded-2xl bg-[#F2ECE2] border border-[#DFD5C3] px-4 py-3 text-xs sm:text-sm text-[#4A4032]">
          {exercise.comfortNotice}
        </div>
      )}

      {renderAnimationScene()}

      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-medium text-[#5A6D78]">
          <span>
            Paso {stepIndex + 1} de {totalSteps}
          </span>
          <span>{activeStep.title}</span>
        </div>

        <div className="h-2 w-full rounded-full bg-[#EFEAE0] overflow-hidden" aria-hidden="true">
          <div
            className="h-full rounded-full bg-[#5D8276] transition-all duration-300"
            style={{ width: `${((stepIndex + 1) / totalSteps) * 100}%` }}
          />
        </div>

        <div className="min-h-[112px] rounded-2xl bg-[#FAF8F5] border border-[#E6E0D5] p-4 sm:p-5 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${exercise.key}-${activeStep.stepNumber}`}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="space-y-1.5"
            >
              <p className="font-display text-base sm:text-lg font-medium text-[#23333D] leading-relaxed">
                {activeStep.instruction}
              </p>
              <p className="text-xs sm:text-sm text-[#5A6D78]">
                {activeStep.visualCue}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <CalmButton
            variant="secondary"
            onClick={handleBack}
            disabled={stepIndex === 0}
            aria-label="Paso anterior"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver</span>
          </CalmButton>

          <CalmButton
            variant="secondary"
            onClick={() => setIsPaused((prev) => !prev)}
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

          <CalmButton
            variant="ghost"
            onClick={handleRestartSteps}
            aria-label="Reiniciar pasos del ejercicio"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reiniciar</span>
          </CalmButton>
        </div>

        <CalmButton onClick={handleNext}>
          <span>
            {isLastStep ? 'Completar ejercicio y evaluar' : 'Siguiente paso'}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </CalmButton>
      </div>

      <div className="rounded-2xl bg-[#E6EFEA]/55 border border-[#CFE0D7] p-4 space-y-2 text-xs text-[#374B44]">
        <p className="font-medium">{exercise.closingMessage}</p>
        <p className="text-[#52665F]">{exercise.limitationsNote}</p>

        <button
          type="button"
          onClick={() => setShowReferences((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2D4A40] underline underline-offset-2 cursor-pointer pt-1"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {showReferences ? 'Ocultar fundamentación' : 'Ver fundamentación y referencias'}
          </span>
        </button>

        {showReferences && (
          <ul className="mt-2 space-y-1.5 pl-4 list-disc text-[11px] text-[#475B54]">
            {exercise.references.map((ref) => (
              <li key={ref.id}>{ref.citation}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex justify-end border-t border-[#EFEAE0] pt-3">
        <CalmButton variant="ghost" onClick={onStopOrFinishEarly}>
          <Square className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Detener y finalizar sesión</span>
        </CalmButton>
      </div>
    </CalmCard>
  )
}
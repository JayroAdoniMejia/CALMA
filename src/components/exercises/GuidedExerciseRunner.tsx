import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import {
  getExerciseDefinition,
  getNextStepBranchSteps,
  NEXT_STEP_CLOSING_MESSAGE,
  type ControlChoiceKey,
} from '../../data/exercises'
import type { ExerciseKey } from '../../types/anxiety'
import { CalmCard } from '../shared/CalmCard'
import { CalmButton } from '../shared/CalmButton'
import { SupportResourcesCard } from '../shared/SupportResourcesCard'
import { GroundingScene } from '../animations/GroundingScene'
import { CognitiveUnhookingScene } from '../animations/CognitiveUnhookingScene'
import { RestructuringCardsStage } from '../animations/RestructuringCardsStage'
import {
  MuscleRelaxationScene,
  type MusclePhase,
} from '../animations/MuscleRelaxationScene'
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
  const isNextStepFlow = exercise.key === 'cognitive-restructuring'

  const [stepIndex, setStepIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [noTensionMode, setNoTensionMode] = useState(false)
  const [musclePhase, setMusclePhase] = useState<MusclePhase>('tense')
  const [showPrayer, setShowPrayer] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)

  // Estado exclusivo de sesión (sin localStorage ni red)
  const [controlChoice, setControlChoice] = useState<ControlChoiceKey | null>(null)
  const [selectedOptionsByStep, setSelectedOptionsByStep] = useState<Record<number, string>>({})

  const helpTriggerRef = useRef<HTMLButtonElement | null>(null)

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
    setNoTensionMode(false)
    setMusclePhase('tense')
    setShowPrayer(false)
    setHelpOpen(false)
    setControlChoice(null)
    setSelectedOptionsByStep({})
    stopNarration()
    return () => {
      stopNarration()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exerciseKey, stationTitle])

  useEffect(() => {
    setMusclePhase('tense')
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

  const effectiveChoice: ControlChoiceKey = controlChoice ?? 'part-only'
  const steps = isNextStepFlow
    ? getNextStepBranchSteps(effectiveChoice)
    : exercise.steps

  const totalSteps = steps.length
  const activeStep = steps[stepIndex] ?? steps[0]
  const isLastStep = stepIndex >= totalSteps - 1

  const minutesMatch = exercise.estimatedDurationLabel.match(/\d+/)
  const minutesNumber = minutesMatch ? minutesMatch[0] : '4'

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
    stopNarration()
    if (isNextStepFlow && activeStep.stepNumber === 2 && controlChoice === null) {
      setControlChoice('part-only')
    }
    if (!isLastStep) {
      setStepIndex((prev) => prev + 1)
    } else {
      onCompleteExercise()
    }
  }

  const handleSkipZone = () => {
    stopNarration()
    if (stepIndex + 1 < totalSteps) {
      setStepIndex((prev) => prev + 1)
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
    'Adaptación de diseño inspirada en principios de TCC y aceptación (Papola et al., 2024; Chin et al., 2024; OMS, 2020). Pendiente de contrastar con las fuentes.'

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
          isPaused={isPaused}
          isCompleted={isLastStep}
        />
      )
    }

    const isMuscleCue =
      activeStep.cueTarget === 'shoulders-neck' ||
      activeStep.cueTarget === 'face-jaw' ||
      activeStep.cueTarget === 'arms-hands' ||
      activeStep.cueTarget === 'legs-feet' ||
      activeStep.cueTarget === 'full-release'

    if (exercise.key === 'progressive-muscle-relaxation' || isMuscleCue) {
      const resolvedPhase: MusclePhase =
        activeStep.cueTarget === 'full-release' ||
        exercise.key === 'non-breathing-relaxation'
          ? 'done'
          : noTensionMode
            ? 'release'
            : musclePhase

      return (
        <MuscleRelaxationScene
          stepNumber={activeStep.stepNumber}
          cueTarget={activeStep.cueTarget}
          phase={resolvedPhase}
          noTensionMode={noTensionMode || exercise.key === 'non-breathing-relaxation'}
          isPaused={isPaused}
        />
      )
    }

    const isBreathCue =
      activeStep.cueTarget === 'breath-inhale' ||
      activeStep.cueTarget === 'breath-exhale' ||
      activeStep.cueTarget === 'breath-natural'

    if (
      exercise.key === 'regulated-breathing' ||
      exercise.key === 'hydration-breath' ||
      isBreathCue
    ) {
      return <BreathingGuideScene isPaused={isPaused} />
    }

    const isCompassionCue =
      activeStep.cueTarget === 'compassion-notice' ||
      activeStep.cueTarget === 'compassion-humanity' ||
      activeStep.cueTarget === 'compassion-kindness'

    if (
      exercise.key === 'self-compassion' ||
      exercise.key === 'reassuring-guidance' ||
      exercise.key === 'support-resources' ||
      isCompassionCue
    ) {
      return (
        <SelfCompassionScene
          stepNumber={activeStep.stepNumber}
          isPaused={isPaused}
        />
      )
    }

    if (exercise.key === 'gentle-grounding') {
      return (
        <MuscleRelaxationScene
          stepNumber={activeStep.stepNumber}
          cueTarget="legs-feet"
          phase="release"
          noTensionMode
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

  const selectedOption = selectedOptionsByStep[activeStep.stepNumber] ?? ''
  const pickedStep = selectedOptionsByStep[3]
  const pickedPhrase = selectedOptionsByStep[5]

  const navigationRow = (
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
  )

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
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={noTensionMode}
                onChange={(e) => setNoTensionMode(e.target.checked)}
                className="h-4 w-4 accent-acc"
              />
              <span>Versión sin tensar (solo notar y soltar)</span>
            </label>

            {!noTensionMode && activeStep.cueTarget !== 'full-release' && (
              <div className="inline-flex rounded-full border border-line bg-cl p-0.5 text-[0.82rem]">
                <button
                  type="button"
                  aria-pressed={musclePhase === 'tense'}
                  onClick={() => setMusclePhase('tense')}
                  className={[
                    'rounded-full px-3 py-1 font-semibold cursor-pointer',
                    musclePhase === 'tense' ? 'bg-acc text-acc-i' : 'text-ink',
                  ].join(' ')}
                >
                  Tensar suave
                </button>
                <button
                  type="button"
                  aria-pressed={musclePhase === 'release'}
                  onClick={() => setMusclePhase('release')}
                  className={[
                    'rounded-full px-3 py-1 font-semibold cursor-pointer',
                    musclePhase === 'release' ? 'bg-acc text-acc-i' : 'text-ink',
                  ].join(' ')}
                >
                  Soltar
                </button>
              </div>
            )}
          </div>

          <CalmButton variant="ghost" onClick={handleSkipZone}>
            Omitir esta zona
          </CalmButton>
        </div>
      )}

      <div className="min-h-[3.6rem] flex items-center py-0.5">
        <AnimatePresence mode="wait">
          <motion.p
            key={`${exercise.key}-${effectiveChoice}-${activeStep.stepNumber}-${activeStep.cueTarget}`}
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            style={{ fontWeight: 400 }}
            className="font-display text-[1.25rem] leading-[1.48] text-ink"
          >
            {activeStep.instruction}
          </motion.p>
        </AnimatePresence>
      </div>

      {isNextStepFlow && (
        <div className="space-y-3.5 rounded-[20px] border border-line bg-cl/65 p-4">
          {activeStep.choiceButtons && (
            <div className="flex flex-wrap gap-2">
              {activeStep.choiceButtons.map((choice) => {
                const isSelected = effectiveChoice === choice.key
                return (
                  <button
                    key={choice.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setControlChoice(choice.key)}
                    className={[
                      'rounded-full px-4 py-2 text-[0.92rem] font-semibold border transition-colors cursor-pointer',
                      isSelected
                        ? 'bg-acc text-acc-i border-transparent'
                        : 'bg-cl text-ink border-line hover:border-acc',
                    ].join(' ')}
                  >
                    {choice.label}
                  </button>
                )
              })}
            </div>
          )}

          {activeStep.options && (
            <div className="flex flex-wrap gap-2">
              {activeStep.options.map((option) => {
                const isPicked = selectedOption === option
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isPicked}
                    onClick={() =>
                      setSelectedOptionsByStep((prev) => ({
                        ...prev,
                        [activeStep.stepNumber]: isPicked ? '' : option,
                      }))
                    }
                    className={[
                      'rounded-full px-3.5 py-2 text-[0.9rem] border transition-colors cursor-pointer text-left',
                      isPicked
                        ? 'bg-acc text-acc-i border-transparent font-semibold'
                        : 'bg-cl text-ink border-line hover:border-acc',
                    ].join(' ')}
                  >
                    {option}
                  </button>
                )
              })}
            </div>
          )}

          {(activeStep.stepClosingNote || isLastStep) && (
            <div className="space-y-1 pt-1 text-[0.92rem] text-ink">
              <p className="font-semibold">
                {activeStep.stepClosingNote ?? NEXT_STEP_CLOSING_MESSAGE}
              </p>
              {(pickedStep || pickedPhrase) && (
                <p className="text-mut">
                  {pickedStep ? `Tu paso: ${pickedStep}` : ''}
                  {pickedStep && pickedPhrase ? ' · ' : ''}
                  {pickedPhrase ? `Tu frase: «${pickedPhrase}»` : ''}
                </p>
              )}
            </div>
          )}

          {navigationRow}
        </div>
      )}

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

      {!isNextStepFlow && navigationRow}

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

      {isNextStepFlow && (
        <div className="flex justify-center pt-1">
          <CalmButton
            ref={helpTriggerRef}
            variant="link"
            onClick={() => {
              stopNarration()
              setHelpOpen(true)
            }}
          >
            Esto me está pesando mucho
          </CalmButton>
        </div>
      )}

      <p className="border-t border-line pt-3 text-[0.84rem] text-mut">
        Inspirado en: {primaryReference}
      </p>

      <SupportResourcesCard
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        returnFocusTo={helpTriggerRef}
      />
    </CalmCard>
  )
}
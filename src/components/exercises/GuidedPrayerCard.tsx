import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { CalmCard } from '../shared/CalmCard'
import { CalmButton } from '../shared/CalmButton'
import { GuidedPrayerScene } from '../animations/GuidedPrayerScene'

interface PrayerStep {
  title: string
  text: string
  cue: string
}

const PRAYER_STEPS: PrayerStep[] = [
  {
    title: 'Abrir el espacio',
    text: '«Señor, se que sostienes mi vida, hoy llego tal como estoy, con este peso y esta inquietud. Dame calma para estar aquí.»',
    cue: 'Respira con naturalidad y suelta los hombros al leer.',
  },
  {
    title: 'Entregar la prisa',
    text: '«No tengo que resolver el día entero en este instante. Pon paz en mis pensamientos acelerados y ayúdame a mirar lo que sí está en mis manos hoy.»',
    cue: 'Lee despacio, sin forzar ninguna palabra.',
  },
  {
    title: 'Pedir consuelo y claridad',
    text: '«Acompaña mi respiración, serena mi pecho y dame claridad, templanza y ternura hacia mí mismo mientras atravieso este momento.»',
    cue: 'Puedes repetir la frase en voz baja o en silencio.',
  },
  {
    title: 'Quedarse en paz',
    text: '«Gracias por este respiro. Me quedo con un poco más de calma y con la certeza de que puedo avanzar un paso a la vez.»',
    cue: 'Permanece un momento en silencio antes de continuar.',
  },
]

interface GuidedPrayerCardProps {
  onDone: () => void
  onCancel: () => void
}

export function GuidedPrayerCard({ onDone, onCancel }: GuidedPrayerCardProps) {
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
    stopNarration()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex])

  useEffect(() => {
    return () => {
      stopNarration()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const totalSteps = PRAYER_STEPS.length
  const activeStep = PRAYER_STEPS[stepIndex]
  const isLastStep = stepIndex >= totalSteps - 1
  const progressPercent = Math.round(((stepIndex + 1) / totalSteps) * 100)

  const handleToggleNarration = () => {
    if (!hasSpeechSynthesis) return
    if (isSpeaking) {
      stopNarration()
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(activeStep.text)
    utterance.lang = 'es-ES'
    utterance.rate = 0.85
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)
    setIsSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }

  const handleNext = () => {
    stopNarration()
    if (!isLastStep) {
      setStepIndex((prev) => prev + 1)
    } else {
      onDone()
    }
  }

  return (
    <CalmCard className="space-y-4">
      <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-mut">
        Oración guiada · paso {stepIndex + 1} de {totalSteps}
      </p>

      <div className="space-y-1">
        <h2 className="font-display text-[1.45rem] font-semibold leading-[1.25] text-ink">
          Oración guiada para calmar la ansiedad
        </h2>
        <p className="text-[0.95rem] text-mut">
          Un momento breve de recogimiento y paz, opcional y a tu ritmo.
        </p>
      </div>

      <GuidedPrayerScene stepNumber={stepIndex + 1} isPaused={isPaused} />

      <div className="min-h-[4.2rem] flex items-center py-1">
        <AnimatePresence mode="wait">
          <motion.p
            key={activeStep.title}
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            style={{ fontWeight: 400 }}
            className="font-display text-[1.3rem] leading-[1.5] text-ink"
          >
            {activeStep.text}
          </motion.p>
        </AnimatePresence>
      </div>

      <p className="text-[0.88rem] text-mut">{activeStep.cue}</p>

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
            onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
            disabled={stepIndex === 0}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Atrás</span>
          </CalmButton>

          <CalmButton
            variant="ghost"
            onClick={() => {
              setIsPaused((prev) => {
                const next = !prev
                if (next) stopNarration()
                return next
              })
            }}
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
        {hasSpeechSynthesis && (
          <CalmButton variant="link" onClick={handleToggleNarration}>
            {isSpeaking ? 'Detener narración' : 'Escuchar o detener narración'}
          </CalmButton>
        )}

        <CalmButton
          variant="link"
          onClick={() => {
            stopNarration()
            onCancel()
          }}
        >
          Volver al ejercicio
        </CalmButton>
      </div>
    </CalmCard>
  )
}
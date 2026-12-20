import { motion, useReducedMotion } from 'motion/react'
import type { Verse } from '../../data/verses'
import { CalmCard } from '../shared/CalmCard'
import { CalmButton } from '../shared/CalmButton'
import { ComfortScene } from '../animations/ComfortScene'

interface VerseForYouCardProps {
  verse: Verse
  onContinue: () => void
  onFinishEarly: () => void
  onOpenAudioResources?: () => void
}

export function VerseForYouCard({
  verse,
  onContinue,
  onFinishEarly,
  onOpenAudioResources,
}: VerseForYouCardProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeInOut' }}
    >
      <CalmCard
        aria-live="polite"
        className="my-4 space-y-5 p-6 sm:p-7"
      >
        <div className="space-y-1 text-center">
          <p className="text-[0.8rem] font-semibold uppercase tracking-[0.08em] text-mut">
            Un momento antes de seguir
          </p>
          <h2 className="font-display text-[1.6rem] font-semibold leading-tight text-ink">
            Un versículo para ti
          </h2>
        </div>

        <ComfortScene />

        <div className="space-y-2 rounded-2xl border border-line bg-[color-mix(in_srgb,var(--bg)_65%,transparent)] px-5 py-4 text-center">
          <p className="font-display text-[1.35rem] font-semibold leading-snug text-ink">
            {verse.reference}
          </p>
          <p className="text-[1rem] leading-[1.65] text-ink">
            {verse.idea}
          </p>
        </div>

        {onOpenAudioResources && (
          <div className="flex justify-center">
            <CalmButton
              variant="primary"
              onClick={onOpenAudioResources}
              className="w-full sm:w-auto justify-center"
            >
              Escuchar prédicas o adoraciones
            </CalmButton>
          </div>
        )}

        <div className="space-y-1.5 text-[0.82rem] leading-[1.55] text-mut">
          <p>
            Es un resumen con palabras propias. Puedes leer el pasaje completo en tu Biblia.
          </p>
          <p>
            La fe y el apoyo profesional pueden ir juntos. CALMA no sustituye la atención médica ni psicológica.
          </p>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onFinishEarly}
            className="text-[0.92rem] font-semibold text-mut underline underline-offset-4 hover:text-ink cursor-pointer self-center sm:self-auto"
          >
            Terminar por ahora
          </button>

          <CalmButton
            variant="primary"
            onClick={onContinue}
            className="w-full sm:w-auto justify-center"
          >
            Continuar
          </CalmButton>
        </div>
      </CalmCard>
    </motion.div>
  )
}
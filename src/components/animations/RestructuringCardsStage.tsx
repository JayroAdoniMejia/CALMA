import { motion, useReducedMotion } from 'motion/react'
import { Check } from 'lucide-react'

interface RestructuringCardsStageProps {
  currentStepNumber: number
  notes?: Record<number, string>
  onChangeNote?: (stepNumber: number, value: string) => void
}

const RFN_TITLES = [
  'Pensamiento',
  'Hechos',
  'Otras perspectivas',
  'Perspectiva equilibrada',
] as const

const RFE_EXAMPLES = [
  '«Todo va a salir mal y no podré manejarlo».',
  '¿Qué sé con certeza? ¿Qué estoy suponiendo?',
  '¿Qué otras cosas podrían pasar?',
  '«No sé exactamente qué sucederá. Puede que encuentre dificultades, pero puedo ocuparme de una cosa a la vez y buscar ayuda cuando la necesite».',
] as const

export function RestructuringCardsStage({
  currentStepNumber,
  notes,
  onChangeNote,
}: RestructuringCardsStageProps) {
  const prefersReducedMotion = useReducedMotion()
  const activeIdx = Math.max(0, Math.min(3, currentStepNumber - 1))

  return (
    <div
      style={{
        background:
          'linear-gradient(180deg, var(--bg2) 0%, color-mix(in srgb, var(--bg2) 40%, transparent) 100%)',
      }}
      className="rounded-[20px] p-[0.6rem] space-y-3"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {RFN_TITLES.map((title, idx) => {
          const isPast = idx < activeIdx
          const isActive = idx === activeIdx
          const showExample = isActive || (idx === 3 && isActive)

          return (
            <motion.div
              key={title}
              layout={!prefersReducedMotion}
              animate={{
                scale: isActive && !prefersReducedMotion ? 1.03 : 1,
                opacity: isPast || isActive ? 1 : 0.55,
              }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeInOut' }}
              style={{
                backgroundColor: isPast
                  ? 'color-mix(in srgb, var(--sage) 35%, transparent)'
                  : isActive
                    ? 'var(--cl)'
                    : 'transparent',
                borderStyle: isActive ? 'solid' : isPast ? 'solid' : 'dashed',
                borderWidth: isActive ? '2px' : '1.5px',
                borderColor: isActive ? 'var(--acc)' : 'var(--line)',
              }}
              className="rounded-[16px] px-[0.8rem] py-[0.6rem] text-left space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[0.8rem] font-bold text-ink">
                  {idx + 1}. {title}
                </p>
                {isPast && (
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-ink"
                    aria-label="Completada"
                  />
                )}
              </div>

              {showExample && (
                <p className="text-[0.85rem] leading-[1.45] text-mut">
                  Ej.: {RFE_EXAMPLES[idx]}
                </p>
              )}
            </motion.div>
          )
        })}
      </div>

      {onChangeNote && (
        <div className="px-1 pb-1">
          <label
            htmlFor={`reframe-note-${activeIdx + 1}`}
            className="sr-only"
          >
            Nota opcional para {RFN_TITLES[activeIdx]}
          </label>
          <textarea
            id={`reframe-note-${activeIdx + 1}`}
            rows={2}
            value={notes?.[activeIdx + 1] ?? ''}
            onChange={(e) => onChangeNote(activeIdx + 1, e.target.value)}
            placeholder="Escribir es opcional. Lo que escribas no se guarda ni se envía a ningún sitio."
            className="w-full rounded-[16px] border border-line bg-cl px-3.5 py-2.5 text-[0.92rem] text-ink placeholder:text-mut focus:outline-none focus-visible:outline-[3px] focus-visible:outline-acc"
          />
        </div>
      )}
    </div>
  )
}
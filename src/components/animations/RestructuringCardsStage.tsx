import type { CSSProperties } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Check } from 'lucide-react'

interface RestructuringCardsStageProps {
  currentStepNumber: number
  isPaused?: boolean
  isCompleted?: boolean
  notes?: Record<number, string>
  onChangeNote?: (stepNumber: number, value: string) => void
}

const HOPE_CARDS = [
  'Lo que pesa',
  'Lo que depende de mí',
  'Lo que me sostiene',
  'Mi frase de apoyo',
] as const

const HOPE_PROMPTS = [
  '«Me preocupa lo que viene» o «Siento que no doy abasto».',
  '«Puedo hacer algo», «Solo una parte» o «No depende de mí».',
  '«Fui paso a paso», «Me di tiempo» o «Pedí ayuda».',
  '«Es difícil, y puedo dar un paso a la vez».',
] as const

function getCardIndexForStep(stepNumber: number): number {
  if (stepNumber <= 1) return 0
  if (stepNumber === 2 || stepNumber === 3) return 1
  if (stepNumber === 4) return 2
  return 3
}

export function RestructuringCardsStage({
  currentStepNumber,
  isPaused = false,
  isCompleted = false,
  notes,
  onChangeNote,
}: RestructuringCardsStageProps) {
  const prefersReducedMotion = useReducedMotion()
  const activeCardIdx = getCardIndexForStep(currentStepNumber)
  const isFinalMoment = isCompleted || currentStepNumber >= 5
  const growthScale =
    0.72 + Math.max(0, Math.min(4, currentStepNumber - 1)) * 0.08

  const haloStyle: CSSProperties = {
    transformBox: 'fill-box',
    transformOrigin: 'center',
    animation:
      prefersReducedMotion || !isFinalMoment
        ? 'none'
        : 'calm-breathe 8s ease-in-out infinite',
    animationPlayState: isPaused || prefersReducedMotion ? 'paused' : 'running',
  }

  return (
    <div
      style={{
        background:
          'linear-gradient(180deg, var(--bg2) 0%, color-mix(in srgb, var(--bg2) 40%, transparent) 100%)',
      }}
      className="rounded-[20px] p-[0.6rem] space-y-3"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {HOPE_CARDS.map((cardTitle, idx) => {
          const isCompletedCard = isCompleted || idx < activeCardIdx
          const isActiveCard = !isCompleted && idx === activeCardIdx

          return (
            <motion.div
              key={cardTitle}
              layout={!prefersReducedMotion}
              animate={{
                scale: isActiveCard && !prefersReducedMotion ? 1.03 : 1,
                opacity: isCompletedCard || isActiveCard ? 1 : 0.55,
              }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.8,
                ease: 'easeInOut',
              }}
              style={{
                backgroundColor: isCompletedCard
                  ? 'color-mix(in srgb, var(--sage) 35%, transparent)'
                  : isActiveCard
                    ? 'var(--cl)'
                    : 'transparent',
                borderStyle: isActiveCard || isCompletedCard ? 'solid' : 'dashed',
                borderWidth: isActiveCard ? '2px' : '1.5px',
                borderColor: isActiveCard ? 'var(--acc)' : 'var(--line)',
              }}
              className="rounded-[16px] px-[0.8rem] py-[0.6rem] text-left space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[0.82rem] font-bold text-ink">
                  {idx + 1}. {cardTitle}
                </span>

                {isCompletedCard && (
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-ink"
                    aria-label="Completada"
                  />
                )}
              </div>

              {isActiveCard && (
                <p className="text-[0.84rem] leading-[1.45] text-mut">
                  {HOPE_PROMPTS[idx]}
                </p>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Brote SVG original que crece paso a paso y se ilumina al cerrar */}
      <div className="flex justify-center pt-1">
        <svg
          viewBox="0 0 220 120"
          role="img"
          aria-label="Un brote que crece paso a paso y se ilumina con un halo cálido"
          className="h-28 w-auto block"
        >
          <circle
            cx="110"
            cy="68"
            r="46"
            fill="var(--warm)"
            opacity={isFinalMoment ? 0.36 : 0}
            style={{
              ...haloStyle,
              transition: prefersReducedMotion ? 'none' : 'opacity 0.8s ease',
            }}
          />

          <ellipse
            cx="110"
            cy="98"
            rx="38"
            ry="7"
            fill="var(--beige)"
            stroke="var(--line)"
            strokeWidth="1.5"
          />

          <motion.g
            animate={{
              scale: prefersReducedMotion ? 1 : growthScale,
            }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.8,
              ease: 'easeInOut',
            }}
            style={{
              transformOrigin: '110px 96px',
              transformBox: 'fill-box',
            }}
          >
            <path
              d="M110 96V54"
              stroke="var(--sage)"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M110 74c-14-2-24-10-26-22 13 0 23 7 26 22z"
              fill="var(--sage)"
              stroke="var(--ink)"
              strokeWidth="1.8"
            />
            <path
              d="M110 66c14-2 24-10 26-22-13 0-23 7-26 22z"
              fill="var(--sage)"
              stroke="var(--ink)"
              strokeWidth="1.8"
            />
            <path
              d="M110 54c-7-9-6-18 0-24 6 6 7 15 0 24z"
              fill="var(--acc)"
            />
          </motion.g>
        </svg>
      </div>

      {onChangeNote && (
        <div className="px-1 pb-1">
          <label
            htmlFor={`hope-card-note-${activeCardIdx + 1}`}
            className="sr-only"
          >
            Nota opcional para {HOPE_CARDS[activeCardIdx]}
          </label>
          <textarea
            id={`hope-card-note-${activeCardIdx + 1}`}
            rows={2}
            value={notes?.[activeCardIdx + 1] ?? ''}
            onChange={(e) => onChangeNote(activeCardIdx + 1, e.target.value)}
            placeholder="Escribir es opcional. Lo que escribas solo acompaña esta sesión."
            className="w-full rounded-[16px] border border-line bg-cl px-3.5 py-2.5 text-[0.92rem] text-ink placeholder:text-mut focus:outline-none focus-visible:outline-[3px] focus-visible:outline-acc"
          />
        </div>
      )}
    </div>
  )
}
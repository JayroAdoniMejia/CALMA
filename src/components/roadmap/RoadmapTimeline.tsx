import { motion } from 'motion/react'
import { Check, CircleDot, Clock, Circle } from 'lucide-react'
import type { ProtocolStepDefinition } from '../../types/anxiety'
import { cn } from '../../lib/utils'

interface RoadmapTimelineProps {
  steps: ProtocolStepDefinition[]
  currentStepIndex: number
  completedStepIds: string[]
  skippedStepIds: string[]
  protocolTitle: string
  protocolObjective: string
  onSelectStepIndex?: (index: number) => void
}

export function RoadmapTimeline({
  steps,
  currentStepIndex,
  completedStepIds,
  skippedStepIds,
  protocolTitle,
  protocolObjective,
  onSelectStepIndex,
}: RoadmapTimelineProps) {
  if (steps.length === 0) return null

  const totalMinutes = steps.reduce((acc, s) => acc + s.estimatedMinutes, 0)
  const clampedCurrent = Math.min(currentStepIndex, steps.length - 1)
  const progressRatio =
    steps.length <= 1
      ? completedStepIds.length > 0
        ? 1
        : 0
      : Math.min(1, Math.max(0, completedStepIds.length / (steps.length - 1)))

  return (
    <section
      aria-label="Recorrido del protocolo"
      className="w-full rounded-3xl bg-white/85 border border-[#E3DDD2] p-4 sm:p-6 shadow-[0_10px_30px_-15px_rgba(35,51,61,0.1)] space-y-5"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between border-b border-[#EFEAE0] pb-4">
        <div className="space-y-1">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#5A6D78]">
            Recorrido adaptado · {protocolTitle}
          </p>
          <h2 className="font-display text-lg sm:text-xl font-semibold text-[#23333D]">
            Tu camino paso a paso
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6D78] max-w-xl">
            {protocolObjective}
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F2ECE2] px-3 py-1.5 text-xs font-medium text-[#3C4E57] shrink-0">
          <Clock className="h-3.5 w-3.5 text-[#5D8276]" aria-hidden="true" />
          <span>Duración estimada: ~{totalMinutes} min</span>
        </div>
      </div>

      {/* Línea animada SVG para escritorio y vista de estaciones */}
      <div className="space-y-4">
        <div className="hidden sm:block px-2" aria-hidden="true">
          <svg
            viewBox="0 0 800 24"
            className="w-full h-5 overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line
              x1="20"
              y1="12"
              x2="780"
              y2="12"
              stroke="#E3DDD2"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <motion.line
              x1="20"
              y1="12"
              x2="780"
              y2="12"
              stroke="#5D8276"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: progressRatio }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            />
          </svg>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {steps.map((step, index) => {
            const isCompleted = completedStepIds.includes(step.id)
            const isSkipped = skippedStepIds.includes(step.id)
            const isCurrent = !isCompleted && index === clampedCurrent

            const statusLabel = isCompleted
              ? 'Completada'
              : isCurrent
                ? 'Estación actual'
                : isSkipped
                  ? 'Omitida'
                  : 'Pendiente'

            const canClick = Boolean(onSelectStepIndex) && index <= clampedCurrent

            return (
              <li key={step.id} className="relative">
                <motion.button
                  type="button"
                  disabled={!canClick}
                  onClick={() => canClick && onSelectStepIndex?.(index)}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={cn(
                    'w-full h-full text-left rounded-2xl border p-3.5 transition-all flex flex-col justify-between gap-3',
                    canClick ? 'cursor-pointer' : 'cursor-default',
                    isCurrent
                      ? 'bg-[#E6EFEA]/80 border-[#5D8276] ring-1 ring-[#5D8276]/40 shadow-xs'
                      : isCompleted
                        ? 'bg-[#FAF8F5] border-[#C9DBD3]'
                        : 'bg-white border-[#EAE4D9] opacity-85',
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={cn(
                        'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
                        isCompleted
                          ? 'bg-[#5D8276] text-white'
                          : isCurrent
                            ? 'bg-[#DCEAF2] text-[#23333D] border border-[#647D8C]/40'
                            : 'bg-[#F2ECE2] text-[#5A6D78]',
                      )}
                    >
                      {isCompleted ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : isCurrent ? (
                        <CircleDot className="h-4 w-4 text-[#3B5B6E]" aria-hidden="true" />
                      ) : (
                        <Circle className="h-3 w-3 opacity-60" aria-hidden="true" />
                      )}
                    </span>

                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-[10px] font-medium',
                        isCurrent
                          ? 'bg-[#5D8276] text-white'
                          : isCompleted
                            ? 'bg-[#E6EFEA] text-[#2D4A40]'
                            : 'bg-[#F2ECE2] text-[#5A6D78]',
                      )}
                    >
                      {statusLabel}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[11px] font-medium text-[#5A6D78]">
                      ESTACIÓN {index + 1}
                      {step.optional ? ' · Opcional' : ''}
                    </p>
                    <p className="font-display text-sm font-semibold text-[#23333D] leading-snug">
                      {step.stationTitle}
                    </p>
                    <p className="text-xs text-[#5A6D78]">{step.shortLabel}</p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#6E7F89] pt-1 border-t border-[#F0EBE1]">
                    <span>~{step.estimatedMinutes} min</span>
                    {step.optional && !isCompleted && (
                      <span className="text-[#5A6D78]">A tu ritmo</span>
                    )}
                  </div>
                </motion.button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
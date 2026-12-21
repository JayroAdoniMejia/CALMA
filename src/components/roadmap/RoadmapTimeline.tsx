import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Check, Flag } from 'lucide-react'
import { PinkTulipsScene } from '../animations/PinkTulipsScene'

interface RoadmapTimelineProps {
  steps: Array<{
    id: string
    stationTitle: string
    exerciseKey?: string
    estimatedMinutes?: number
    isOptional?: boolean
  }>
  currentStepIndex: number
  completedStepIds: string[]
  skippedStepIds: string[]
  protocolTitle: string
  protocolObjective: string
  onSelectStepIndex: (index: number) => void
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
  const prefersReducedMotion = useReducedMotion()
  const headingId = useId()
  const totalStations = steps.length + 1
  const completedCount = completedStepIds.length
  const progressRatio = totalStations > 0 ? Math.min(1, completedCount / totalStations) : 0

  const isClosingSelected = currentStepIndex >= steps.length
  const activeIndex = isClosingSelected ? steps.length : currentStepIndex

  const activeStep = steps[currentStepIndex]
  const currentStationNumber = isClosingSelected
    ? totalStations
    : Math.min(currentStepIndex + 1, steps.length)

  const resolvedStationTitle =
    activeStep?.exerciseKey === 'cognitive-restructuring' ||
    activeStep?.stationTitle === 'Reestructuración cognitiva'
      ? 'Encuentra tu siguiente paso'
      : activeStep?.stationTitle ?? 'Ejercicio'

  const currentStationName = isClosingSelected
    ? 'Cierre de sesión'
    : resolvedStationTitle

  const remainingMinutes = steps
    .slice(currentStepIndex)
    .filter((s) => !completedStepIds.includes(s.id) && !skippedStepIds.includes(s.id))
    .reduce((acc, s) => acc + (s.estimatedMinutes || 2), 0)

  const minutesLabel = Math.max(1, remainingMinutes || 2)

  return (
    <section
      aria-label="Progreso del recorrido"
      aria-labelledby={headingId}
      className="space-y-4 py-1"
    >
      <div className="sr-only">
        <h2 id={headingId}>{protocolTitle}</h2>
        <p>{protocolObjective}</p>
      </div>

      <div className="relative mx-auto max-w-160 px-4.75">
        <div
          aria-hidden="true"
          className="absolute left-4.75 right-4.75 top-4.5 h-0.75 rounded-full bg-line"
        />

        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: progressRatio }}
          transition={{
            duration: prefersReducedMotion ? 0 : 1.4,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: 'left center' }}
          className="absolute left-4.75 right-4.75 top-4.5 h-0.75 rounded-full bg-sage"
        />

        <div className="relative z-10 flex items-center justify-between">
          {steps.map((step, idx) => {
            const isDone = completedStepIds.includes(step.id)
            const isCurrent = idx === currentStepIndex && !isClosingSelected
            const canSelect = isDone || idx <= currentStepIndex
            const stepLabel =
              step.exerciseKey === 'cognitive-restructuring' ||
              step.stationTitle === 'Reestructuración cognitiva'
                ? 'Encuentra tu siguiente paso'
                : step.stationTitle

            return (
              <motion.button
                key={step.id}
                type="button"
                disabled={!canSelect}
                onClick={() => canSelect && onSelectStepIndex(idx)}
                aria-label={`Estación ${idx + 1}: ${stepLabel}${isDone ? ', completada' : isCurrent ? ', activa' : ', pendiente'}`}
                aria-current={isCurrent ? 'step' : undefined}
                animate={
                  isCurrent && !prefersReducedMotion
                    ? { scale: [1, 1.06, 1] }
                    : { scale: 1 }
                }
                transition={
                  isCurrent && !prefersReducedMotion
                    ? { duration: 4, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.2 }
                }
                style={
                  isCurrent
                    ? { boxShadow: '0 0 0 6px color-mix(in srgb, var(--acc) 25%, transparent)' }
                    : undefined
                }
                className={[
                  'flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-full border text-sm font-bold transition-colors',
                  isDone
                    ? 'border-transparent bg-sage text-ink cursor-pointer'
                    : isCurrent
                      ? 'border-transparent bg-acc text-acc-i cursor-pointer'
                      : 'border-line bg-cl text-mut opacity-75 cursor-default',
                ].join(' ')}
              >
                {isDone ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <span>{idx + 1}</span>
                )}
              </motion.button>
            )
          })}

          <div
            aria-label="Estación de cierre"
            style={
              activeIndex === steps.length
                ? { boxShadow: '0 0 0 6px color-mix(in srgb, var(--acc) 25%, transparent)' }
                : undefined
            }
            className={[
              'flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-full border text-sm font-bold',
              activeIndex === steps.length
                ? 'border-transparent bg-acc text-acc-i'
                : 'border-line bg-cl text-mut opacity-75',
            ].join(' ')}
          >
            <Flag className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="text-center space-y-0.5 pt-1">
        <p className="font-display text-[1rem] font-semibold text-ink">
          Estación {currentStationNumber} de {totalStations}: {currentStationName}
          {activeStep?.isOptional ? (
            <span className="italic font-normal text-mut"> (opcional)</span>
          ) : null}
        </p>
        <p className="text-[0.88rem] text-mut">
          Quedan unos {minutesLabel} min · puedes terminar cuando quieras
        </p>
      </div>

      {!isClosingSelected && (
        <PinkTulipsScene stationIndex={currentStepIndex} className="mt-2" />
      )}
    </section>
  )
}
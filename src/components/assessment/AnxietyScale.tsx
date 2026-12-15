import { motion } from 'motion/react'
import { getAnxietyBand } from '../../data/protocols'
import type { AnxietyScore } from '../../types/anxiety'
import { cn } from '../../lib/utils'

const SCALE_VALUES: AnxietyScore[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

interface AnxietyScaleProps {
  value: AnxietyScore
  onChange: (value: AnxietyScore) => void
  questionText?: string
  idPrefix?: string
}

export function AnxietyScale({
  value,
  onChange,
  questionText = '¿Qué nivel de ansiedad estás sintiendo ahora?',
  idPrefix = 'initial-anxiety',
}: AnxietyScaleProps) {
  const band = getAnxietyBand(value)
  const percentage = (value / 10) * 100
  const labelId = `${idPrefix}-question-label`
  const sliderId = `${idPrefix}-slider`

  return (
    <div className="space-y-5 text-left" role="group" aria-labelledby={labelId}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label
          id={labelId}
          htmlFor={sliderId}
          className="font-display text-base sm:text-lg font-medium text-[#23333D]"
        >
          {questionText}
        </label>

        <span
          className={cn(
            'inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium',
            band.badgeBgClass,
            band.badgeTextClass,
          )}
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: band.accentHex }}
            aria-hidden="true"
          />
          {band.label}
        </span>
      </div>

      <div className="rounded-2xl bg-[#FAF8F5] border border-[#E6E0D5] p-4 sm:p-5 space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <motion.span
              key={value}
              initial={{ opacity: 0.5, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              data-testid={`${idPrefix}-selected-value`}
              className="font-display text-4xl sm:text-5xl font-semibold text-[#23333D] tabular-nums"
            >
              {value}
            </motion.span>
            <span className="ml-1.5 text-base text-[#5A6D78] font-medium">/ 10</span>
          </div>

          <p className="max-w-xs text-right text-xs sm:text-sm text-[#5A6D78] leading-snug">
            {band.guidance}
          </p>
        </div>

        <div className="relative pt-1">
          <div
            className="h-2.5 w-full rounded-full bg-[#E5DFD3] overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full transition-all duration-200"
              style={{
                width: `${percentage}%`,
                backgroundColor: band.accentHex,
              }}
            />
          </div>

          <input
            id={sliderId}
            type="range"
            min={0}
            max={10}
            step={1}
            value={value}
            aria-valuemin={0}
            aria-valuemax={10}
            aria-valuenow={value}
            aria-valuetext={`${value} de 10 — ${band.label}`}
            onChange={(e) => onChange(Number(e.target.value) as AnxietyScore)}
            className="mt-3 w-full h-7 accent-[#5D8276] cursor-pointer touch-pan-x"
          />
        </div>

        <div
          className="grid grid-cols-6 sm:grid-cols-11 gap-1.5"
          role="radiogroup"
          aria-label="Seleccionar nivel de ansiedad del 0 al 10"
        >
          {SCALE_VALUES.map((item) => {
            const isSelected = item === value
            return (
              <button
                key={item}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`Nivel ${item} de 10`}
                onClick={() => onChange(item)}
                className={cn(
                  'h-10 sm:h-9 rounded-xl text-sm font-medium tabular-nums transition-all cursor-pointer touch-manipulation',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#647D8C]',
                  isSelected
                    ? 'bg-[#5D8276] text-white shadow-xs scale-[1.02]'
                    : 'bg-white text-[#394B54] border border-[#E2DCD0] hover:bg-[#ECEAF6]/60',
                )}
              >
                {item}
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#6E7F89] pt-0.5">
          <span>0 — Sin ansiedad / muy baja</span>
          <span>10 — Máxima intensidad percibida</span>
        </div>
      </div>

      <p className="text-[11px] leading-relaxed text-[#6E7F89]">
        Valoración subjetiva momentánea. No constituye una escala diagnóstica ni un criterio clínico validado.
      </p>
    </div>
  )
}
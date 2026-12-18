import type { CSSProperties } from 'react'
import type { AnxietyScore } from '../../types/anxiety'

const SCALE_VALUES: readonly AnxietyScore[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

interface AnxietyScaleProps {
  value: AnxietyScore
  onChange: (value: AnxietyScore) => void
  idPrefix?: string
  questionText?: string
}

interface RangeMeta {
  title: string
  description: string
  colorVar: string
}

function getRangeMeta(score: number): RangeMeta {
  if (score <= 2) {
    return {
      title: 'Ansiedad muy baja',
      description: 'Un momento tranquilo. Puedes explorar herramientas si quieres.',
      colorVar: 'var(--sage)',
    }
  }
  if (score <= 4) {
    return {
      title: 'Ansiedad leve',
      description: 'Se nota un poco. Hay pequeñas pausas que pueden ayudar.',
      colorVar: 'var(--blue)',
    }
  }
  if (score <= 7) {
    return {
      title: 'Ansiedad moderada',
      description: 'Es una carga real. Iremos paso a paso, a tu ritmo.',
      colorVar: 'var(--lav)',
    }
  }
  return {
    title: 'Ansiedad elevada',
    description: 'Gracias por decirlo. Haremos algo muy sencillo y suave.',
    colorVar: 'var(--warm)',
  }
}

export function AnxietyScale({
  value,
  onChange,
  idPrefix = 'anxiety-scale',
  questionText = 'Nivel de ansiedad (0 a 10)',
}: AnxietyScaleProps) {
  const meta = getRangeMeta(value)
  const sliderId = `${idPrefix}-slider`

  const circleStyle: CSSProperties = {
    backgroundColor: `color-mix(in srgb, ${meta.colorVar} 34%, var(--cl))`,
    boxShadow: `0 0 0 10px color-mix(in srgb, ${meta.colorVar} 30%, transparent)`,
    transition: 'background-color 0.8s ease, box-shadow 0.8s ease',
  }

  const trackStyle: CSSProperties = {
    background:
      'linear-gradient(90deg, var(--sage) 0%, var(--blue) 35%, var(--lav) 68%, var(--warm) 100%)',
    touchAction: 'pan-y',
  }

  return (
    <div
      role="group"
      aria-label={questionText}
      className="flex flex-col items-center text-center space-y-5"
    >
      <div
        aria-live="polite"
        style={circleStyle}
        className="flex h-[8.6rem] w-[8.6rem] flex-col items-center justify-center rounded-full border border-line text-ink select-none"
      >
        <span className="font-display text-[4rem] font-semibold leading-none tabular-nums">
          {value}
        </span>
        <span className="text-[0.82rem] font-normal text-mut mt-0.5">
          /10
        </span>
      </div>

      <div className="space-y-1 px-2">
        <p className="font-display text-[1.05rem] font-semibold text-ink">
          {meta.title}
        </p>
        <p className="min-h-[3.4em] text-[0.95rem] leading-normal text-mut max-w-md mx-auto">
          {meta.description}
        </p>
      </div>

      <div className="w-full max-w-md space-y-2.5 pt-1">
        <label htmlFor={sliderId} className="sr-only">
          {questionText}
        </label>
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
          aria-valuetext={`${value} de 10 — ${meta.title}`}
          onChange={(e) => {
            const parsed = Number(e.target.value) as AnxietyScore
            onChange(parsed)
          }}
          style={trackStyle}
          className="h-3 w-full cursor-pointer appearance-none rounded-full border border-line [&::-webkit-slider-thumb]:h-8.5 [&::-webkit-slider-thumb]:w-8.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[5px] [&::-webkit-slider-thumb]:border-acc [&::-webkit-slider-thumb]:bg-cl [&::-webkit-slider-thumb]:shadow-sm [&::-moz-range-thumb]:h-8.5 [&::-moz-range-thumb]:w-8.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[5px] [&::-moz-range-thumb]:border-acc [&::-moz-range-thumb]:bg-cl"
        />

        <div
          role="group"
          aria-label="Seleccionar valor exacto de 0 a 10"
          className="grid grid-cols-11 gap-1 pt-0.5"
        >
          {SCALE_VALUES.map((num) => {
            const isSelected = value === num
            return (
              <button
                key={num}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${num} de 10`}
                onClick={() => onChange(num)}
                className={[
                  'min-h-8 rounded-[10px] border text-[0.8rem] font-semibold tabular-nums transition-colors cursor-pointer focus:outline-none focus-visible:outline-[3px] focus-visible:outline-acc',
                  isSelected
                    ? 'border-transparent bg-acc text-acc-i'
                    : 'border-line bg-cl text-mut hover:border-acc hover:text-ink',
                ].join(' ')}
              >
                {num}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
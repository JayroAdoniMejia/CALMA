import type { CSSProperties } from 'react'
import type { AnxietyScore } from '../../types/anxiety'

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
        className="flex h-[8.6rem] w-[8.6rem] flex-col items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] select-none"
      >
        <span className="font-display text-[4rem] font-semibold leading-none tabular-nums">
          {value}
        </span>
        <span className="text-[0.82rem] font-normal text-[var(--mut)] mt-0.5">
          /10
        </span>
      </div>

      <div className="space-y-1 px-2">
        <p className="font-display text-[1.05rem] font-semibold text-[var(--ink)]">
          {meta.title}
        </p>
        <p className="min-h-[3.4em] text-[0.95rem] leading-[1.5] text-[var(--mut)] max-w-md mx-auto">
          {meta.description}
        </p>
      </div>

      <div className="w-full max-w-md space-y-2 pt-1">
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
          className="h-[12px] w-full cursor-pointer appearance-none rounded-full border border-[var(--line)] [&::-webkit-slider-thumb]:h-[34px] [&::-webkit-slider-thumb]:w-[34px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[5px] [&::-webkit-slider-thumb]:border-[var(--acc)] [&::-webkit-slider-thumb]:bg-[var(--cl)] [&::-webkit-slider-thumb]:shadow-sm [&::-moz-range-thumb]:h-[34px] [&::-moz-range-thumb]:w-[34px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[5px] [&::-moz-range-thumb]:border-[var(--acc)] [&::-moz-range-thumb]:bg-[var(--cl)]"
        />

        <div className="flex items-center justify-between text-[0.82rem] font-semibold text-[var(--mut)] px-0.5">
          <span>0</span>
          <span>5</span>
          <span>10</span>
        </div>
      </div>
    </div>
  )
}
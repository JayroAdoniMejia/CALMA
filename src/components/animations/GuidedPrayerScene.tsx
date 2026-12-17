import type { CSSProperties } from 'react'
import { useReducedMotion } from 'motion/react'

interface GuidedPrayerSceneProps {
  stepNumber: number
  isPaused: boolean
}

export function GuidedPrayerScene({
  stepNumber,
  isPaused,
}: GuidedPrayerSceneProps) {
  const prefersReducedMotion = useReducedMotion()
  const playState = isPaused || prefersReducedMotion ? 'paused' : 'running'
  const progressStep = Math.max(1, Math.min(4, stepNumber))

  const haloStyle: CSSProperties = {
    transformBox: 'fill-box',
    transformOrigin: 'center',
    animation: prefersReducedMotion
      ? 'none'
      : 'calm-breathe 8s ease-in-out infinite',
    animationPlayState: playState,
  }

  return (
    <div
      style={{
        background:
          'linear-gradient(180deg, var(--bg2) 0%, color-mix(in srgb, var(--bg2) 40%, transparent) 100%)',
      }}
      className="rounded-[20px] p-[0.6rem]"
    >
      <svg
        viewBox="0 0 320 190"
        role="img"
        aria-label="Manos orando en calma rodeadas de un halo suave"
        className="mx-auto block h-auto w-full max-w-[340px]"
      >
        {/* Halo cálido exterior */}
        <circle
          cx="160"
          cy="96"
          r="76"
          fill="var(--warm)"
          opacity="0.32"
          style={haloStyle}
        />

        {/* Círculo interior lavanda/salvia */}
        <circle
          cx="160"
          cy="96"
          r={48 + progressStep * 3}
          fill="var(--lav)"
          opacity="0.32"
          style={{
            transition: prefersReducedMotion ? 'none' : 'r 0.8s ease',
          }}
        />

        {/* Manos orando estilizadas (trazos con --ink y relleno con --cl) */}
        <g
          fill="var(--cl)"
          stroke="var(--ink)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Palma y dedos izquierdos */}
          <path d="M158 44c-5 7-12 21-15 38-3 15-5 28-14 42l-18 22 18 14 19-20c6-7 12-14 28-16z" />
          {/* Palma y dedos derechos */}
          <path d="M162 44c5 7 12 21 15 38 3 15 5 28 14 42l18 22-18 14-19-20c-6-7-12-14-28-16z" />
          {/* Línea central entre palmas */}
          <path
            d="M160 47v97"
            stroke="var(--acc)"
            strokeWidth="2"
            fill="none"
          />
          {/* Pulgar suave */}
          <path
            d="M156 104c-8 4-15 11-20 19"
            stroke="var(--sage)"
            strokeWidth="2.4"
            fill="none"
          />
        </g>
      </svg>
    </div>
  )
}
import type { CSSProperties } from 'react'
import { useReducedMotion } from 'motion/react'

interface SelfCompassionSceneProps {
  stepNumber: number
  isPaused: boolean
}

const DISTANCES = [78, 58, 40, 26] as const

export function SelfCompassionScene({
  stepNumber,
  isPaused,
}: SelfCompassionSceneProps) {
  const prefersReducedMotion = useReducedMotion()
  const idx = Math.max(0, Math.min(3, stepNumber - 1))
  const prevDist = idx > 0 ? DISTANCES[idx - 1] : 92
  const nextDist = DISTANCES[idx]
  const playState = isPaused || prefersReducedMotion ? 'paused' : 'running'

  const haloStyle: CSSProperties = {
    transformBox: 'fill-box',
    transformOrigin: 'center',
    animation: prefersReducedMotion
      ? 'none'
      : 'calm-breathe 8s ease-in-out infinite',
    animationPlayState: playState,
  }

  const leftMoveStyle: CSSProperties = {
    ['--f' as string]: `${-prevDist}`,
    ['--t' as string]: `${-nextDist}`,
    animation: prefersReducedMotion ? 'none' : 'calm-selfc-mv 2.4s ease forwards',
    animationPlayState: playState,
  }

  const rightMoveStyle: CSSProperties = {
    ['--f' as string]: `${prevDist}`,
    ['--t' as string]: `${nextDist}`,
    animation: prefersReducedMotion ? 'none' : 'calm-selfc-mv 2.4s ease forwards',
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
        aria-label="Dos formas cálidas que se acercan con ternura"
        className="mx-auto block h-auto w-full max-w-[340px]"
      >
        <style>{`
          @keyframes calm-selfc-mv {
            from { transform: translateX(calc(var(--f) * 1px)); }
            to { transform: translateX(calc(var(--t) * 1px)); }
          }
        `}</style>

        <circle
          cx="160"
          cy="95"
          r="84"
          fill="var(--warm)"
          opacity="0.3"
          style={haloStyle}
        />

        <g
          style={{
            ...leftMoveStyle,
            ...(prefersReducedMotion
              ? { transform: `translateX(${-nextDist}px)` }
              : {}),
          }}
        >
          <circle cx="160" cy="95" r="36" fill="var(--lav)" />
        </g>

        <g
          style={{
            ...rightMoveStyle,
            ...(prefersReducedMotion
              ? { transform: `translateX(${nextDist}px)` }
              : {}),
          }}
        >
          <circle cx="160" cy="95" r="36" fill="var(--sage)" />
        </g>
      </svg>
    </div>
  )
}
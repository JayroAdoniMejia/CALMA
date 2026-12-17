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
        aria-label="Luz cálida y serena que acompaña una oración guiada para calmar la ansiedad"
        className="mx-auto block h-auto w-full max-w-[340px]"
      >
        <circle
          cx="160"
          cy="95"
          r="78"
          fill="var(--warm)"
          opacity="0.28"
          style={haloStyle}
        />
        <circle
          cx="160"
          cy="95"
          r={42 + progressStep * 5}
          fill="var(--lav)"
          opacity="0.35"
          style={{
            transition: prefersReducedMotion ? 'none' : 'r 0.8s ease',
          }}
        />
        <circle
          cx="160"
          cy="95"
          r="26"
          fill="var(--cl)"
          stroke="var(--acc)"
          strokeWidth="2.5"
        />
        <path
          d="M160 76c7 8 11 14 11 20a11 11 0 0 1-22 0c0-6 4-12 11-20z"
          fill="var(--sage)"
        />
      </svg>
    </div>
  )
}
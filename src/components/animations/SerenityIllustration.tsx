import { useReducedMotion } from 'motion/react'

export function SerenityIllustration() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="mx-auto w-full max-w-[320px]">
      <svg
        viewBox="0 0 320 150"
        role="img"
        aria-label="Colinas suaves bajo una luna serena"
        className="w-full h-auto block"
      >
        <circle
          cx="232"
          cy="44"
          r="42"
          fill="var(--warm)"
          opacity="0.3"
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            animation: prefersReducedMotion
              ? 'none'
              : 'calm-breathe 8s ease-in-out infinite',
          }}
        />
        <circle cx="232" cy="44" r="26" fill="var(--warm)" />
        <path
          d="M0 108C50 78 100 82 150 98s110 4 170-18v70H0z"
          fill="var(--blue)"
        />
        <path
          d="M0 128c60-26 120-18 180-4s100 8 140-8v34H0z"
          fill="var(--lav)"
        />
        <path
          d="M0 142c70-18 130-8 200-2s90 0 120-8v18H0z"
          fill="var(--sage)"
        />
      </svg>
    </div>
  )
}
import { motion, useReducedMotion } from 'motion/react'

interface PinkTulipsSceneProps {
  stationIndex?: number
  className?: string
}

const TULIPS = [
  {
    id: 'left',
    x: 92,
    baseY: 162,
    tipY: 78,
    delay: 0.1,
    swayAngle: -2.2,
    petalMain: '#e89ab2',
    petalShade: '#d47a97',
    petalHighlight: '#f8cedb',
    scale: 0.9,
  },
  {
    id: 'center',
    x: 160,
    baseY: 164,
    tipY: 56,
    delay: 0.25,
    swayAngle: 1.8,
    petalMain: '#ef9bb5',
    petalShade: '#d87696',
    petalHighlight: '#fad4e0',
    scale: 1.08,
  },
  {
    id: 'right',
    x: 228,
    baseY: 162,
    tipY: 82,
    delay: 0.4,
    swayAngle: -1.9,
    petalMain: '#e493ad',
    petalShade: '#cc708e',
    petalHighlight: '#f7c7d6',
    scale: 0.88,
  },
] as const

export function PinkTulipsScene({
  stationIndex = 0,
  className = '',
}: PinkTulipsSceneProps) {
  const prefersReducedMotion = useReducedMotion()
  const bloomScale = 0.92 + Math.min(stationIndex, 5) * 0.02

  return (
    <div
      style={{
        background:
          'linear-gradient(180deg, color-mix(in srgb, var(--bg2) 55%, transparent) 0%, color-mix(in srgb, var(--warm) 14%, transparent) 100%)',
      }}
      className={`rounded-[24px] border border-line/70 px-4 py-5 flex flex-col items-center justify-center overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 320 205"
        role="img"
        aria-label="Ramo de tulipanes rosas balanceándose suavemente"
        className="h-auto w-full max-w-[340px] select-none"
      >
        {/* Halo cálido de fondo */}
        <ellipse
          cx="160"
          cy="112"
          rx="108"
          ry="66"
          fill="var(--warm)"
          opacity="0.22"
        />

        {/* Hojas base */}
        <g fill="var(--sage)" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M156 168c-26-4-56-22-72-52 24 8 49 22 72 52z" opacity="0.9" />
          <path d="M164 168c26-4 56-22 72-52-24 8-49 22-72 52z" opacity="0.9" />
          <path d="M160 170c-8-24-6-48 4-66 4 22 2 44-4 66z" fill="color-mix(in srgb, var(--sage) 75%, var(--bg))" />
        </g>

        {/* Tulipanes */}
        {TULIPS.map((tulip) => (
          <motion.g
            key={tulip.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.92 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1, y: 0, scale: tulip.scale * bloomScale }
                : {
                    opacity: 1,
                    y: 0,
                    scale: tulip.scale * bloomScale,
                    rotate: [0, tulip.swayAngle, 0, -tulip.swayAngle * 0.65, 0],
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    opacity: { duration: 0.7, delay: tulip.delay },
                    y: { duration: 0.7, delay: tulip.delay },
                    scale: { duration: 0.6 },
                    rotate: {
                      duration: 6.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: tulip.delay,
                    },
                  }
            }
            style={{
              transformOrigin: `${tulip.x}px ${tulip.baseY}px`,
              transformBox: 'fill-box',
            }}
          >
            {/* Tallo */}
            <path
              d={`M${tulip.x} ${tulip.baseY} Q${tulip.x + (tulip.id === 'left' ? -5 : tulip.id === 'right' ? 5 : 0)} ${
                (tulip.baseY + tulip.tipY) / 2
              } ${tulip.x} ${tulip.tipY + 26}`}
              fill="none"
              stroke="var(--sage)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />

            {/* Pétalo trasero */}
            <path
              d={`M${tulip.x - 16} ${tulip.tipY + 26} C${tulip.x - 24} ${tulip.tipY + 4}, ${tulip.x - 10} ${tulip.tipY - 12}, ${tulip.x} ${tulip.tipY - 16} C${tulip.x + 10} ${tulip.tipY - 12}, ${tulip.x + 24} ${tulip.tipY + 4}, ${tulip.x + 16} ${tulip.tipY + 26} Z`}
              fill={tulip.petalShade}
              stroke="var(--ink)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />

            {/* Pétalo lateral izquierdo */}
            <path
              d={`M${tulip.x} ${tulip.tipY + 30} C${tulip.x - 28} ${tulip.tipY + 26}, ${tulip.x - 31} ${tulip.tipY - 2}, ${tulip.x - 13} ${tulip.tipY - 12} C${tulip.x - 4} ${tulip.tipY + 2}, ${tulip.x - 2} ${tulip.tipY + 18}, ${tulip.x} ${tulip.tipY + 30} Z`}
              fill={tulip.petalMain}
              stroke="var(--ink)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />

            {/* Pétalo lateral derecho */}
            <path
              d={`M${tulip.x} ${tulip.tipY + 30} C${tulip.x + 28} ${tulip.tipY + 26}, ${tulip.x + 31} ${tulip.tipY - 2}, ${tulip.x + 13} ${tulip.tipY - 12} C${tulip.x + 4} ${tulip.tipY + 2}, ${tulip.x + 2} ${tulip.tipY + 18}, ${tulip.x} ${tulip.tipY + 30} Z`}
              fill={tulip.petalMain}
              stroke="var(--ink)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />

            {/* Pétalo central */}
            <path
              d={`M${tulip.x - 14} ${tulip.tipY + 30} C${tulip.x - 15} ${tulip.tipY + 6}, ${tulip.x - 6} ${tulip.tipY - 10}, ${tulip.x} ${tulip.tipY - 18} C${tulip.x + 6} ${tulip.tipY - 10}, ${tulip.x + 15} ${tulip.tipY + 6}, ${tulip.x + 14} ${tulip.tipY + 30} Z`}
              fill={tulip.petalHighlight}
              stroke="var(--ink)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </motion.g>
        ))}

        {/* Tierra / base suave */}
        <ellipse
          cx="160"
          cy="172"
          rx="86"
          ry="11"
          fill="var(--beige)"
          stroke="var(--line)"
          strokeWidth="1.6"
        />

        {/* Destellos suaves */}
        {!prefersReducedMotion && (
          <g fill="var(--acc)" opacity="0.55">
            <motion.circle
              cx="66"
              cy="64"
              r="3"
              animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.8, 1.25, 0.8] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="256"
              cy="56"
              r="2.6"
              animate={{ opacity: [0.25, 0.85, 0.25], scale: [0.85, 1.3, 0.85] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
            />
          </g>
        )}
      </svg>

      <p className="mt-1 text-[0.86rem] text-mut text-center">
        Un respiro suave antes de empezar.
      </p>
    </div>
  )
}
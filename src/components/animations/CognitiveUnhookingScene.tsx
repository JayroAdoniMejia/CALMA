import type { CSSProperties } from 'react'
import { useReducedMotion } from 'motion/react'

interface CognitiveUnhookingSceneProps {
  stepNumber: number
  isPaused: boolean
}

interface CloudInstanceProps {
  x: number
  y: number
  lines: string[]
  durationSec: number
  scale: number
  paused: boolean
  reducedMotion: boolean
}

function CloudInstance({
  x,
  y,
  lines,
  durationSec,
  scale,
  paused,
  reducedMotion,
}: CloudInstanceProps) {
  const startY = lines.length > 2 ? 18 : 28
  const driftStyle: CSSProperties = {
    animation: reducedMotion
      ? 'none'
      : `calm-drift ${durationSec}s ease-in-out infinite alternate`,
    animationPlayState: paused || reducedMotion ? 'paused' : 'running',
  }

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g style={driftStyle}>
        <g fill="var(--cl)">
          <ellipse cx="40" cy="32" rx="40" ry="20" />
          <ellipse cx="26" cy="20" rx="20" ry="16" />
          <ellipse cx="56" cy="16" rx="22" ry="18" />
        </g>
        <text
          x="40"
          y={startY}
          textAnchor="middle"
          fontSize="9"
          fill="var(--ink)"
        >
          {lines.map((line, idx) => (
            <tspan key={line} x="40" dy={idx === 0 ? 0 : 10}>
              {line}
            </tspan>
          ))}
        </text>
      </g>
    </g>
  )
}

export function CognitiveUnhookingScene({
  stepNumber,
  isPaused,
}: CognitiveUnhookingSceneProps) {
  const prefersReducedMotion = useReducedMotion()
  const mainCloudLines =
    stepNumber >= 2
      ? ['Estoy teniendo el', 'pensamiento de que', 'esto va a salir mal']
      : ['Esto va a', 'salir mal']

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
        aria-label="Tres nubes suaves con pensamientos que se desplazan lentamente"
        className="mx-auto block h-auto w-full max-w-[340px]"
      >
        <CloudInstance
          x={20}
          y={14}
          lines={mainCloudLines}
          durationSec={9}
          scale={1.5}
          paused={isPaused}
          reducedMotion={Boolean(prefersReducedMotion)}
        />
        <CloudInstance
          x={172}
          y={50}
          lines={['No voy a', 'poder']}
          durationSec={12}
          scale={1.3}
          paused={isPaused}
          reducedMotion={Boolean(prefersReducedMotion)}
        />
        <CloudInstance
          x={70}
          y={110}
          lines={['Y si pasa', 'algo…']}
          durationSec={14}
          scale={1.3}
          paused={isPaused}
          reducedMotion={Boolean(prefersReducedMotion)}
        />
      </svg>
    </div>
  )
}
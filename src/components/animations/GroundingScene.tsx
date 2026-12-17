import type { CSSProperties } from 'react'
import { useReducedMotion } from 'motion/react'

interface GroundingSceneProps {
  stepNumber: number
  isPaused: boolean
}

const RINGS: Array<{ cx: number; cy: number; r: number }> = [
  { cx: 52, cy: 65, r: 46 },
  { cx: 135, cy: 100, r: 38 },
  { cx: 200, cy: 78, r: 36 },
  { cx: 253, cy: 138, r: 24 },
  { cx: 290, cy: 143, r: 24 },
]

export function GroundingScene({ stepNumber, isPaused }: GroundingSceneProps) {
  const prefersReducedMotion = useReducedMotion()
  const stageIndex = Math.max(0, Math.min(4, stepNumber - 1))
  const playState = isPaused || prefersReducedMotion ? 'paused' : 'running'

  const baseStyle: CSSProperties = {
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
        aria-label="Habitación tranquila con objetos que se destacan uno a uno"
        className="mx-auto block h-auto w-full max-w-[340px]"
      >
        <style>{`
          .ground-ring {
            fill: none;
            stroke: var(--acc);
            stroke-width: 3;
            opacity: 0;
            transform-box: fill-box;
            transform-origin: center;
          }
          .ground-a1 .ground-ring {
            animation: calm-ring-in 1.6s ease forwards;
          }
          .ground-wave path {
            fill: none;
            stroke: var(--acc);
            stroke-width: 3;
            stroke-linecap: round;
            opacity: 0;
          }
          .ground-a2 .ground-wave path {
            animation: calm-fade-in 1.6s forwards;
          }
          .ground-feet ellipse {
            fill: var(--acc);
            opacity: 0;
          }
          .ground-a3 .ground-feet ellipse {
            animation: calm-fade-in 2s forwards;
          }
          .ground-glow {
            fill: none;
            stroke: var(--sage);
            stroke-width: 5;
            opacity: 0;
          }
          .ground-a4 .ground-glow {
            animation: calm-fade-in 2.5s forwards;
          }
          @keyframes calm-ring-in {
            0% { opacity: 0; transform: scale(0.85); }
            30%, 100% { opacity: 0.95; transform: scale(1); }
          }
          @keyframes calm-fade-in {
            to { opacity: 0.95; }
          }
        `}</style>

        <g className={`ground-a${stageIndex}`}>
          <rect y="150" width="320" height="40" fill="var(--beige)" />
          <rect x="20" y="30" width="64" height="70" rx="6" fill="var(--blue)" />
          <path d="M52 30v70M20 65h64" stroke="var(--bg)" strokeWidth="3" />
          <rect x="118" y="120" width="34" height="30" rx="4" fill="var(--sage)" />
          <path
            d="M135 120c-18-20-16-38 0-48 16 10 18 28 0 48z"
            fill="var(--sage)"
          />
          <path
            d="M200 150V90M184 90h32l-8-26h-16z"
            stroke="var(--acc)"
            strokeWidth="4"
            fill="var(--warm)"
          />
          <rect x="240" y="126" width="26" height="24" rx="5" fill="var(--lav)" />
          <rect x="275" y="136" width="30" height="14" rx="2" fill="var(--blue)" />

          {RINGS.map((ring, idx) => (
            <circle
              key={`${ring.cx}-${ring.cy}`}
              className="ground-ring"
              cx={ring.cx}
              cy={ring.cy}
              r={ring.r}
              style={{
                ...baseStyle,
                animationDelay: `${idx * 1.4}s`,
                ...(prefersReducedMotion && stageIndex >= 1 ? { opacity: 0.95 } : {}),
              }}
            />
          ))}

          <g className="ground-wave">
            <path
              d="M240 40q14 14 0 28"
              style={{
                ...baseStyle,
                animationDelay: '0s',
                ...(prefersReducedMotion && stageIndex >= 2 ? { opacity: 0.95 } : {}),
              }}
            />
            <path
              d="M252 32q22 22 0 44"
              style={{
                ...baseStyle,
                animationDelay: '0.8s',
                ...(prefersReducedMotion && stageIndex >= 2 ? { opacity: 0.95 } : {}),
              }}
            />
            <path
              d="M264 24q30 30 0 60"
              style={{
                ...baseStyle,
                animationDelay: '1.6s',
                ...(prefersReducedMotion && stageIndex >= 2 ? { opacity: 0.95 } : {}),
              }}
            />
          </g>

          <g className="ground-feet">
            <ellipse
              cx="150"
              cy="172"
              rx="14"
              ry="6"
              style={{
                ...baseStyle,
                ...(prefersReducedMotion && stageIndex >= 3 ? { opacity: 0.95 } : {}),
              }}
            />
            <ellipse
              cx="180"
              cy="172"
              rx="14"
              ry="6"
              style={{
                ...baseStyle,
                ...(prefersReducedMotion && stageIndex >= 3 ? { opacity: 0.95 } : {}),
              }}
            />
          </g>

          <rect
            className="ground-glow"
            x="3"
            y="3"
            width="314"
            height="184"
            rx="14"
            style={{
              ...baseStyle,
              ...(prefersReducedMotion && stageIndex >= 4 ? { opacity: 0.95 } : {}),
            }}
          />
        </g>
      </svg>
    </div>
  )
}
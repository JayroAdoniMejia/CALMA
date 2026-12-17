import { motion, useReducedMotion } from 'motion/react'

interface MuscleRelaxationSceneProps {
  zoneIndex?: number
  mode?: 'tense' | 'relax'
  isPaused: boolean
}

type Point = [number, number]

const POSE_CHEST: Point[] = [
  [72, 124],
  [56, 178],
  [106, 152],
]

const ZONE_POSES: Record<number, Point[]> = {
  0: [
    [72, 124],
    [60, 178],
    [66, 222],
  ],
  1: [
    [72, 124],
    [46, 170],
    [76, 138],
  ],
  2: [
    [72, 118],
    [58, 170],
    [64, 214],
  ],
  3: [
    [72, 124],
    [58, 178],
    [66, 222],
  ],
  4: [
    [72, 124],
    [58, 178],
    [106, 198],
  ],
  5: [
    [72, 124],
    [58, 178],
    [66, 222],
  ],
}

export function MuscleRelaxationScene({
  zoneIndex = 2,
  mode = 'relax',
  isPaused,
}: MuscleRelaxationSceneProps) {
  const prefersReducedMotion = useReducedMotion()
  const z = Math.max(0, Math.min(5, zoneIndex))
  const tn = mode === 'tense'
  const pose = tn ? ZONE_POSES[z] ?? POSE_CHEST : POSE_CHEST
  const up = z === 2 && tn
  const fc = z === 3 && tn

  const highlightColor = tn ? 'var(--lav)' : 'var(--sage)'
  const shouldAnimate = !isPaused && !prefersReducedMotion

  const buildArmPath = (mirror: boolean): string =>
    pose
      .map(([x, y], i) => {
        const px = mirror ? 240 - x : x
        return `${i === 0 ? 'M' : 'L'}${px} ${y}`
      })
      .join('')

  const leftLast = pose[pose.length - 1]
  const rightLast: Point = [240 - leftLast[0], leftLast[1]]
  const handRadius = z === 0 && tn ? 14 : 11

  return (
    <div
      style={{
        background:
          'linear-gradient(180deg, var(--bg2) 0%, color-mix(in srgb, var(--bg2) 40%, transparent) 100%)',
      }}
      className="rounded-[20px] p-[0.6rem]"
    >
      <svg
        viewBox="0 0 240 290"
        role="img"
        aria-label="Persona de ojos cerrados que realiza el ejercicio con una zona del cuerpo resaltada"
        className="mx-auto block h-auto w-full max-w-[260px]"
        style={{
          stroke: 'var(--ink)',
          strokeWidth: 2.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }}
      >
        {/* Cuello */}
        <rect x="108" y="92" width="24" height="20" fill="var(--cl)" />

        {/* Torso */}
        <motion.g
          animate={
            !tn && shouldAnimate
              ? { scale: [1, 1.012, 1] }
              : { scale: 1 }
          }
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '120px 160px' }}
        >
          <path
            d="M108 100Q120 118 132 100Q166 104 172 124L186 178L160 184V240H80V184L54 178L68 124Q74 104 108 100Z"
            fill="var(--cl)"
          />
          <path d="M106 102L120 122L134 102" fill="none" />

          {z === 2 && (
            <motion.g
              animate={
                shouldAnimate ? { scale: [1, 1.07, 1] } : { scale: 1 }
              }
              transition={{
                duration: 1.4,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '120px 116px' }}
            >
              <ellipse cx="74" cy="116" rx="24" ry="12" fill={highlightColor} />
              <ellipse cx="166" cy="116" rx="24" ry="12" fill={highlightColor} />
            </motion.g>
          )}

          {z === 4 && (
            <motion.rect
              x="88"
              y="172"
              width="64"
              height="56"
              rx="24"
              fill={highlightColor}
              animate={shouldAnimate ? { scale: [1, 1.07, 1] } : { scale: 1 }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '120px 200px' }}
            />
          )}
        </motion.g>

        {/* Piernas */}
        <path d="M80 240h80v50H80z" fill="var(--acc)" />
        <path d="M120 246v44" stroke="var(--cl)" fill="none" />
        {z === 5 && (
          <motion.rect
            x="80"
            y="240"
            width="80"
            height="50"
            fill={highlightColor}
            animate={shouldAnimate ? { scale: [1, 1.07, 1] } : { scale: 1 }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '120px 265px' }}
          />
        )}

        {/* Cabeza y rostro */}
        <g transform={`translate(0 ${up ? 4 : 0})`}>
          <circle cx="92" cy="54" r="17" fill="var(--acc)" />
          <circle cx="108" cy="38" r="18" fill="var(--acc)" />
          <circle cx="132" cy="38" r="18" fill="var(--acc)" />
          <circle cx="148" cy="54" r="17" fill="var(--acc)" />
          <circle cx="98" cy="78" r="12" fill="var(--acc)" />
          <circle cx="142" cy="78" r="12" fill="var(--acc)" />

          <ellipse cx="94" cy="70" rx="5" ry="8" fill="var(--cl)" />
          <ellipse cx="146" cy="70" rx="5" ry="8" fill="var(--cl)" />

          <ellipse cx="120" cy="66" rx="27" ry="31" fill="var(--cl)" />
          {z === 3 && (
            <motion.ellipse
              cx="120"
              cy="66"
              rx="27"
              ry="31"
              fill={highlightColor}
              animate={shouldAnimate ? { scale: [1, 1.07, 1] } : { scale: 1 }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '120px 66px' }}
            />
          )}

          <path d="M95 52q25-24 52 0q-26-9-52 0z" fill="var(--acc)" />

          <path
            d={
              fc
                ? 'M103 68l12 3M137 68l-12 3M101 61l14 3M139 61l-14 3'
                : 'M104 67q6 5 12 0M124 67q6 5 12 0'
            }
            fill="none"
          />

          <path d="M120 70q-3 7 2 8" fill="none" />

          <path
            d={fc ? 'M112 84h16' : 'M110 82q10 8 20 0'}
            fill="none"
          />
        </g>

        {/* Brazos y manos */}
        <g transform={`translate(0 ${up ? -8 : 0})`}>
          <path d={buildArmPath(false)} fill="none" />
          <path d={buildArmPath(true)} fill="none" />

          <motion.circle
            cx={leftLast[0]}
            cy={leftLast[1]}
            r={handRadius}
            fill={z === 0 ? highlightColor : 'var(--cl)'}
            animate={
              z === 0 && shouldAnimate ? { scale: [1, 1.07, 1] } : { scale: 1 }
            }
            transition={{
              duration: 1.4,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            }}
            style={{
              transformOrigin: `${leftLast[0]}px ${leftLast[1]}px`,
            }}
          />

          <motion.circle
            cx={rightLast[0]}
            cy={rightLast[1]}
            r={handRadius}
            fill={z === 0 ? highlightColor : 'var(--cl)'}
            animate={
              z === 0 && shouldAnimate ? { scale: [1, 1.07, 1] } : { scale: 1 }
            }
            transition={{
              duration: 1.4,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            }}
            style={{
              transformOrigin: `${rightLast[0]}px ${rightLast[1]}px`,
            }}
          />
        </g>
      </svg>
    </div>
  )
}
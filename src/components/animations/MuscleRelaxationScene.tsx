import { motion, useReducedMotion } from 'motion/react'
import type { ExerciseStepInstruction } from '../../data/exercises'

export type MusclePhase = 'tense' | 'release' | 'done'

interface MuscleRelaxationSceneProps {
  stepNumber: number
  cueTarget?: ExerciseStepInstruction['cueTarget']
  phase?: MusclePhase
  noTensionMode?: boolean
  isPaused: boolean
}

type ZoneKey = 'shoulders' | 'face' | 'arms' | 'legs' | 'release'
type Point = [number, number]

const POSE_REST: Point[] = [
  [72, 124],
  [56, 178],
  [106, 152],
]

const POSE_TENSE_BY_ZONE: Record<ZoneKey, Point[]> = {
  shoulders: [
    [72, 118],
    [58, 170],
    [102, 148],
  ],
  face: [
    [72, 124],
    [56, 178],
    [106, 152],
  ],
  arms: [
    [72, 124],
    [48, 168],
    [82, 134],
  ],
  legs: [
    [72, 124],
    [58, 178],
    [66, 224],
  ],
  release: POSE_REST,
}

function resolveZone(
  stepNumber: number,
  cueTarget?: ExerciseStepInstruction['cueTarget'],
): ZoneKey {
  switch (cueTarget) {
    case 'shoulders-neck':
      return 'shoulders'
    case 'face-jaw':
      return 'face'
    case 'arms-hands':
      return 'arms'
    case 'legs-feet':
      return 'legs'
    case 'full-release':
      return 'release'
    default: {
      if (stepNumber <= 1) return 'shoulders'
      if (stepNumber === 2) return 'face'
      if (stepNumber === 3) return 'arms'
      if (stepNumber === 4) return 'legs'
      return 'release'
    }
  }
}

const ZONE_LABELS: Record<ZoneKey, string> = {
  shoulders: 'Hombros y cuello',
  face: 'Rostro y mandíbula',
  arms: 'Brazos y manos',
  legs: 'Piernas y pies',
  release: 'Cuerpo entero en descanso',
}

export function MuscleRelaxationScene({
  stepNumber,
  cueTarget,
  phase = 'release',
  noTensionMode = false,
  isPaused,
}: MuscleRelaxationSceneProps) {
  const prefersReducedMotion = useReducedMotion()
  const zone = resolveZone(stepNumber, cueTarget)

  const effectivePhase: MusclePhase =
    zone === 'release' ? 'done' : noTensionMode ? 'release' : phase

  const isTensing = effectivePhase === 'tense'
  const isReleasing = effectivePhase === 'release'
  const isDone = effectivePhase === 'done'

  const pose = isTensing ? POSE_TENSE_BY_ZONE[zone] : POSE_REST
  const shouldersRaised = zone === 'shoulders' && isTensing
  const faceTense = zone === 'face' && isTensing

  const highlightFill = isTensing
    ? 'color-mix(in srgb, var(--lav) 68%, transparent)'
    : 'color-mix(in srgb, var(--sage) 58%, transparent)'

  const shouldAnimate = !isPaused && !prefersReducedMotion

  const buildArmPath = (mirror: boolean): string =>
    pose
      .map(([x, y], i) => {
        const px = mirror ? 240 - x : x
        return `${i === 0 ? 'M' : 'L'}${px} ${y}`
      })
      .join('')

  const leftHand = pose[pose.length - 1]
  const rightHand: Point = [240 - leftHand[0], leftHand[1]]
  const handRadius = zone === 'arms' && isTensing ? 14.5 : 11

  const phaseBadgeText = isDone
    ? 'Soltando todo el cuerpo'
    : isTensing
      ? 'Tensión suave (2–3 s)'
      : 'Soltando y descansando'

  return (
    <div
      style={{
        background:
          'linear-gradient(180deg, var(--bg2) 0%, color-mix(in srgb, var(--bg2) 40%, transparent) 100%)',
      }}
      className="rounded-[20px] p-[0.6rem] space-y-2"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[0.82rem]">
        <span className="font-semibold text-ink">{ZONE_LABELS[zone]}</span>
        <span
          style={{
            backgroundColor: isTensing
              ? 'color-mix(in srgb, var(--lav) 45%, transparent)'
              : 'color-mix(in srgb, var(--sage) 45%, transparent)',
          }}
          className="rounded-full px-2.5 py-0.5 font-semibold text-ink"
        >
          {phaseBadgeText}
        </span>
      </div>

      <svg
        viewBox="0 0 240 290"
        role="img"
        aria-label={`Persona realizando relajación en ${ZONE_LABELS[zone]}, fase: ${phaseBadgeText}`}
        className="mx-auto block h-auto w-full max-w-[260px]"
        style={{
          stroke: 'var(--ink)',
          strokeWidth: 2.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }}
      >
        {/* Halo de descanso suave en liberación general */}
        {isDone && (
          <motion.ellipse
            cx="120"
            cy="168"
            rx="92"
            ry="112"
            fill="var(--sage)"
            stroke="none"
            animate={
              shouldAnimate
                ? { opacity: [0.14, 0.3, 0.14], scale: [0.98, 1.03, 0.98] }
                : { opacity: 0.22, scale: 1 }
            }
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '120px 168px', transformBox: 'fill-box' }}
          />
        )}

        {/* Cuello */}
        <rect x="108" y="92" width="24" height="20" fill="var(--cl)" />

        {/* Torso */}
        <motion.g
          animate={
            isReleasing || isDone
              ? shouldAnimate
                ? { y: [0, 3, 0], scale: [1, 1.012, 1] }
                : { y: 2, scale: 1 }
              : { y: -2, scale: 1 }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '120px 160px', transformBox: 'fill-box' }}
        >
          <path
            d="M108 100Q120 118 132 100Q166 104 172 124L186 178L160 184V240H80V184L54 178L68 124Q74 104 108 100Z"
            fill={isDone ? 'color-mix(in srgb, var(--sage) 25%, var(--cl))' : 'var(--cl)'}
          />
          <path d="M106 102L120 122L134 102" fill="none" />

          {/* Hombros y cuello */}
          {zone === 'shoulders' && (
            <motion.g
              animate={
                shouldAnimate
                  ? {
                      y: isTensing ? [-3, -7, -3] : [0, 4, 0],
                      scale: isTensing ? [1, 1.06, 1] : [1, 0.98, 1],
                    }
                  : { y: isTensing ? -5 : 2, scale: 1 }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '120px 116px', transformBox: 'fill-box' }}
            >
              <ellipse cx="74" cy="116" rx="25" ry="13" fill={highlightFill} />
              <ellipse cx="166" cy="116" rx="25" ry="13" fill={highlightFill} />
            </motion.g>
          )}
        </motion.g>

        {/* Piernas */}
        <path d="M80 240h80v50H80z" fill="var(--acc)" />
        <path d="M120 246v44" stroke="var(--cl)" fill="none" />
        {(zone === 'legs' || isDone) && (
          <motion.rect
            x="80"
            y="240"
            width="80"
            height="50"
            fill={
              zone === 'legs'
                ? highlightFill
                : 'color-mix(in srgb, var(--sage) 35%, transparent)'
            }
            animate={
              zone === 'legs' && shouldAnimate
                ? { opacity: [0.55, 1, 0.55] }
                : { opacity: 0.75 }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        {/* Cabeza y rostro */}
        <g transform={`translate(0 ${shouldersRaised ? -4 : 0})`}>
          <circle cx="92" cy="54" r="17" fill="var(--acc)" />
          <circle cx="108" cy="38" r="18" fill="var(--acc)" />
          <circle cx="132" cy="38" r="18" fill="var(--acc)" />
          <circle cx="148" cy="54" r="17" fill="var(--acc)" />
          <circle cx="98" cy="78" r="12" fill="var(--acc)" />
          <circle cx="142" cy="78" r="12" fill="var(--acc)" />

          <ellipse cx="94" cy="70" rx="5" ry="8" fill="var(--cl)" />
          <ellipse cx="146" cy="70" rx="5" ry="8" fill="var(--cl)" />

          <ellipse cx="120" cy="66" rx="27" ry="31" fill="var(--cl)" />
          {zone === 'face' && (
            <motion.ellipse
              cx="120"
              cy="66"
              rx="27"
              ry="31"
              fill={highlightFill}
              animate={
                shouldAnimate ? { scale: [1, 1.05, 1] } : { scale: 1 }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '120px 66px', transformBox: 'fill-box' }}
            />
          )}

          <path d="M95 52q25-24 52 0q-26-9-52 0z" fill="var(--acc)" />

          {/* Cejas / párpados */}
          <path
            d={
              faceTense
                ? 'M103 68l12 3M137 68l-12 3M101 61l14 3M139 61l-14 3'
                : 'M104 67q6 5 12 0M124 67q6 5 12 0'
            }
            fill="none"
          />

          <path d="M120 70q-3 7 2 8" fill="none" />

          {/* Mandíbula */}
          <path
            d={faceTense ? 'M112 84h16' : 'M110 82q10 8 20 0'}
            fill="none"
          />
        </g>

        {/* Brazos y manos */}
        <g transform={`translate(0 ${shouldersRaised ? -6 : 0})`}>
          <path d={buildArmPath(false)} fill="none" />
          <path d={buildArmPath(true)} fill="none" />

          <motion.circle
            cx={leftHand[0]}
            cy={leftHand[1]}
            r={handRadius}
            fill={zone === 'arms' ? highlightFill : 'var(--cl)'}
            animate={
              zone === 'arms' && shouldAnimate
                ? { scale: [1, 1.12, 1] }
                : { scale: 1 }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              transformOrigin: `${leftHand[0]}px ${leftHand[1]}px`,
              transformBox: 'fill-box',
            }}
          />

          <motion.circle
            cx={rightHand[0]}
            cy={rightHand[1]}
            r={handRadius}
            fill={zone === 'arms' ? highlightFill : 'var(--cl)'}
            animate={
              zone === 'arms' && shouldAnimate
                ? { scale: [1, 1.12, 1] }
                : { scale: 1 }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              transformOrigin: `${rightHand[0]}px ${rightHand[1]}px`,
              transformBox: 'fill-box',
            }}
          />
        </g>
      </svg>
    </div>
  )
}
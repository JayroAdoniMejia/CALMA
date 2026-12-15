import { motion, useReducedMotion } from 'motion/react'
import type { ExerciseStepInstruction } from '../../data/exercises'

interface BreathingGuideSceneProps {
  cueTarget: ExerciseStepInstruction['cueTarget']
  isPaused: boolean
}

export function BreathingGuideScene({
  cueTarget,
  isPaused,
}: BreathingGuideSceneProps) {
  const prefersReducedMotion = useReducedMotion()

  const phaseLabel =
    cueTarget === 'breath-inhale'
      ? 'Inhalación suave (ritmo cómodo)'
      : cueTarget === 'breath-exhale'
        ? 'Exhalación tranquila (sin forzar)'
        : 'Ritmo natural y flexible'

  const getScaleTarget = () => {
    if (isPaused || prefersReducedMotion) return 1
    if (cueTarget === 'breath-inhale') return [0.94, 1.12, 0.94]
    if (cueTarget === 'breath-exhale') return [1.1, 0.9, 1.1]
    return [0.97, 1.05, 0.97]
  }

  const durationSeconds =
    cueTarget === 'breath-inhale'
      ? 6.5
      : cueTarget === 'breath-exhale'
        ? 7.5
        : 6

  return (
    <div
      className="w-full rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4"
      role="img"
      aria-label="Animación visual de respiración regulada con expansión y contracción suave"
    >
      <svg
        viewBox="0 0 360 175"
        className="w-full h-auto max-h-48 mx-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="6" y="6" width="348" height="163" rx="22" fill="#FFFFFF" stroke="#ECE6DC" />

        {/* Halo exterior calmado */}
        <circle
          cx="180"
          cy="88"
          r="56"
          fill="#DCEAF2"
          fillOpacity="0.38"
          stroke="#C6DCE8"
          strokeWidth="1.2"
        />

        {/* Círculo principal con expansión/contracción pausada */}
        <motion.circle
          cx="180"
          cy="88"
          r="40"
          fill="#E6EFEA"
          stroke="#5D8276"
          strokeWidth="2"
          animate={{
            scale: getScaleTarget(),
            opacity: isPaused ? 0.85 : [0.82, 1, 0.82],
          }}
          transition={{
            duration: durationSeconds,
            repeat: isPaused || prefersReducedMotion ? 0 : Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '180px 88px' }}
        />

        {/* Núcleo suave */}
        <circle cx="180" cy="88" r="10" fill="#87A89A" fillOpacity="0.65" />
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A6D78]">
        <span>{phaseLabel}</span>
        <span>{isPaused ? 'En pausa' : 'Movimiento calmado'}</span>
      </div>
    </div>
  )
}
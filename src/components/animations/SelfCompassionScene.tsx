import { motion, useReducedMotion } from 'motion/react'
import type { ExerciseStepInstruction } from '../../data/exercises'

interface SelfCompassionSceneProps {
  cueTarget: ExerciseStepInstruction['cueTarget']
  isPaused: boolean
}

export function SelfCompassionScene({
  cueTarget,
  isPaused,
}: SelfCompassionSceneProps) {
  const prefersReducedMotion = useReducedMotion()

  const stageCaption =
    cueTarget === 'compassion-notice'
      ? 'Reconocer el momento con calidez'
      : cueTarget === 'compassion-humanity'
        ? 'Compartir una experiencia humana común'
        : 'Ofrecerte un trato amable y sereno'

  const shouldAnimate = !isPaused && !prefersReducedMotion

  return (
    <div
      className="w-full rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4"
      role="img"
      aria-label="Animación visual de autocompasión con resplandor cálido y sereno"
    >
      <svg
        viewBox="0 0 360 175"
        className="w-full h-auto max-h-48 mx-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="compassionGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F2ECE2" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#ECEAF6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FAF8F5" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="6" y="6" width="348" height="163" rx="22" fill="#FFFFFF" stroke="#ECE6DC" />

        {/* Resplandor cálido envolvente */}
        <motion.circle
          cx="180"
          cy="88"
          r="64"
          fill="url(#compassionGlow)"
          animate={shouldAnimate ? { scale: [0.97, 1.05, 0.97], opacity: [0.8, 1, 0.8] } : { scale: 1, opacity: 0.9 }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '180px 88px' }}
        />

        {/* Anillo suave de contención */}
        <circle
          cx="180"
          cy="88"
          r="38"
          fill="#E6EFEA"
          fillOpacity="0.7"
          stroke="#87A89A"
          strokeWidth="1.6"
        />

        {/* Corazón / símbolo suave de cuidado */}
        <motion.path
          d="M180 105C180 105 161 93.2 161 80.5C161 74.8 165.4 70.5 170.8 70.5C174.5 70.5 177.9 72.5 180 75.6C182.1 72.5 185.5 70.5 189.2 70.5C194.6 70.5 199 74.8 199 80.5C199 93.2 180 105 180 105Z"
          fill="#5D8276"
          fillOpacity="0.82"
          animate={shouldAnimate ? { scale: [1, 1.04, 1] } : { scale: 1 }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '180px 88px' }}
        />
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A6D78]">
        <span>{stageCaption}</span>
        <span>{isPaused ? 'En pausa' : 'Calma y cercanía'}</span>
      </div>
    </div>
  )
}
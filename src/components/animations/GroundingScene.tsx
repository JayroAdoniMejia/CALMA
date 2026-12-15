import { motion } from 'motion/react'
import type { ExerciseStepInstruction } from '../../data/exercises'

interface GroundingSceneProps {
  cueTarget: ExerciseStepInstruction['cueTarget']
  isPaused: boolean
}

export function GroundingScene({ cueTarget, isPaused }: GroundingSceneProps) {
  const sightActive = cueTarget === 'sight' || cueTarget === 'presence'
  const soundActive = cueTarget === 'sound' || cueTarget === 'presence'
  const touchActive = cueTarget === 'touch' || cueTarget === 'presence'
  const postureActive = cueTarget === 'posture' || cueTarget === 'presence'

  return (
    <div
      className="w-full rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4"
      role="img"
      aria-label="Animación visual del ejercicio de grounding sensorial"
    >
      <svg
        viewBox="0 0 360 180"
        className="w-full h-auto max-h-48 mx-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Fondo sereno */}
        <rect x="6" y="6" width="348" height="168" rx="22" fill="#FFFFFF" stroke="#ECE6DC" />

        {/* Suelo / base de apoyo (tacto y postura) */}
        <motion.rect
          x="24"
          y="138"
          width="312"
          height="14"
          rx="7"
          animate={{
            fill: touchActive || postureActive ? '#87A89A' : '#E6EFEA',
            opacity: touchActive || postureActive ? 0.55 : 0.35,
          }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        />

        {/* Elemento visual 1: ventana / luz suave (ver) */}
        <motion.g
          animate={{
            opacity: sightActive ? 1 : 0.32,
            scale: sightActive ? 1.03 : 0.98,
          }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          style={{ transformOrigin: '78px 68px' }}
        >
          <rect
            x="48"
            y="38"
            width="60"
            height="60"
            rx="14"
            fill="#DCEAF2"
            stroke="#647D8C"
            strokeWidth={sightActive ? 2.2 : 1.2}
          />
          <line x1="78" y1="38" x2="78" y2="98" stroke="#647D8C" strokeWidth="1.2" opacity="0.6" />
          <line x1="48" y1="68" x2="108" y2="68" stroke="#647D8C" strokeWidth="1.2" opacity="0.6" />
        </motion.g>

        {/* Elemento visual 2: planta / detalle natural (ver) */}
        <motion.g
          animate={{
            opacity: sightActive ? 1 : 0.35,
            scale: sightActive ? 1.04 : 0.98,
          }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          style={{ transformOrigin: '180px 112px' }}
        >
          <path
            d="M180 138V92"
            stroke="#5D8276"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <ellipse
            cx="166"
            cy="102"
            rx="14"
            ry="8"
            transform="rotate(-22 166 102)"
            fill="#87A89A"
            fillOpacity={sightActive ? 0.85 : 0.45}
          />
          <ellipse
            cx="194"
            cy="96"
            rx="14"
            ry="8"
            transform="rotate(22 194 96)"
            fill="#87A89A"
            fillOpacity={sightActive ? 0.85 : 0.45}
          />
        </motion.g>

        {/* Elemento visual 3: ondas sonoras suaves (escuchar) */}
        <motion.g
          animate={{
            opacity: soundActive ? 1 : 0.28,
          }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        >
          <circle cx="282" cy="68" r="8" fill="#C7C3DF" />
          <motion.path
            d="M298 54C306 62 306 74 298 82"
            stroke="#7F78A8"
            strokeWidth="2.2"
            strokeLinecap="round"
            animate={
              soundActive && !isPaused
                ? { opacity: [0.35, 0.95, 0.35] }
                : { opacity: 0.4 }
            }
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M308 46C320 58 320 78 308 90"
            stroke="#7F78A8"
            strokeWidth="2"
            strokeLinecap="round"
            animate={
              soundActive && !isPaused
                ? { opacity: [0.2, 0.75, 0.2] }
                : { opacity: 0.3 }
            }
            transition={{ duration: 3.2, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.g>

        {/* Indicador de presencia central */}
        <motion.circle
          cx="180"
          cy="52"
          r={cueTarget === 'presence' ? 14 : 9}
          fill="#ECEAF6"
          stroke="#647D8C"
          strokeWidth="1.5"
          animate={
            !isPaused
              ? { scale: [1, 1.08, 1] }
              : { scale: 1 }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '180px 52px' }}
        />
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A6D78]">
        <span>Enfoque actual: {cueTarget}</span>
        <span>{isPaused ? 'Animación en pausa' : 'Transición suave activa'}</span>
      </div>
    </div>
  )
}
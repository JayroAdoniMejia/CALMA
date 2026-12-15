import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import type { ExerciseStepInstruction } from '../../data/exercises'

interface MuscleRelaxationSceneProps {
  cueTarget: ExerciseStepInstruction['cueTarget']
  isPaused: boolean
}

export function MuscleRelaxationScene({
  cueTarget,
  isPaused,
}: MuscleRelaxationSceneProps) {
  const [releasePhase, setReleasePhase] = useState(false)

  useEffect(() => {
    setReleasePhase(false)
    if (isPaused || cueTarget === 'full-release') {
      if (cueTarget === 'full-release') setReleasePhase(true)
      return
    }

    const timer = window.setInterval(() => {
      setReleasePhase((prev) => !prev)
    }, 3200)

    return () => window.clearInterval(timer)
  }, [cueTarget, isPaused])

  const isFaceActive = cueTarget === 'face-jaw' || cueTarget === 'full-release'
  const isShouldersActive = cueTarget === 'shoulders-neck' || cueTarget === 'full-release'
  const isArmsActive = cueTarget === 'arms-hands' || cueTarget === 'full-release'
  const isLegsActive = cueTarget === 'legs-feet' || cueTarget === 'full-release'

  const getZoneFill = (active: boolean) => {
    if (!active) return '#ECE6DC'
    return releasePhase ? '#87A89A' : '#C7C3DF'
  }

  return (
    <div
      className="w-full rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4"
      role="img"
      aria-label="Animación visual de relajación muscular progresiva por zonas corporales"
    >
      <svg
        viewBox="0 0 360 190"
        className="w-full h-auto max-h-52 mx-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="6" y="6" width="348" height="178" rx="22" fill="#FFFFFF" stroke="#ECE6DC" />

        {/* Cabeza / rostro y mandíbula */}
        <motion.circle
          cx="180"
          cy="38"
          r="16"
          animate={{
            fill: getZoneFill(isFaceActive),
            scale: isFaceActive && !releasePhase && !isPaused ? 1.04 : 1,
          }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          style={{ transformOrigin: '180px 38px' }}
        />

        {/* Hombros y cuello */}
        <motion.rect
          x="146"
          y="56"
          width="68"
          height="16"
          rx="8"
          animate={{
            fill: getZoneFill(isShouldersActive),
            y: isShouldersActive && !releasePhase && !isPaused ? 54 : 56,
          }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        />

        {/* Torso suave */}
        <rect x="156" y="74" width="48" height="46" rx="14" fill="#F2ECE2" />

        {/* Brazos y manos (izquierdo y derecho) */}
        <motion.rect
          x="118"
          y="64"
          width="32"
          height="12"
          rx="6"
          animate={{ fill: getZoneFill(isArmsActive) }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        />
        <motion.rect
          x="210"
          y="64"
          width="32"
          height="12"
          rx="6"
          animate={{ fill: getZoneFill(isArmsActive) }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="112"
          cy="70"
          r="7"
          animate={{
            fill: getZoneFill(isArmsActive),
            scale: isArmsActive && !releasePhase && !isPaused ? 1.1 : 1,
          }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          style={{ transformOrigin: '112px 70px' }}
        />
        <motion.circle
          cx="248"
          cy="70"
          r="7"
          animate={{
            fill: getZoneFill(isArmsActive),
            scale: isArmsActive && !releasePhase && !isPaused ? 1.1 : 1,
          }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          style={{ transformOrigin: '248px 70px' }}
        />

        {/* Piernas y pies */}
        <motion.rect
          x="160"
          y="122"
          width="15"
          height="36"
          rx="7"
          animate={{ fill: getZoneFill(isLegsActive) }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        />
        <motion.rect
          x="185"
          y="122"
          width="15"
          height="36"
          rx="7"
          animate={{ fill: getZoneFill(isLegsActive) }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        />
        <motion.rect
          x="154"
          y="158"
          width="22"
          height="9"
          rx="4.5"
          animate={{ fill: getZoneFill(isLegsActive) }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        />
        <motion.rect
          x="184"
          y="158"
          width="22"
          height="9"
          rx="4.5"
          animate={{ fill: getZoneFill(isLegsActive) }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        />
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A6D78]">
        <span>
          Momento: {releasePhase ? 'Soltar y liberar (sin forzar)' : 'Tensión suave y cómoda'}
        </span>
        <span>{isPaused ? 'En pausa' : 'Ritmo calmado'}</span>
      </div>
    </div>
  )
}
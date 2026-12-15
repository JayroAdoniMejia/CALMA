import { motion } from 'motion/react'

export function SerenityIllustration() {
  return (
    <div
      className="mx-auto w-full max-w-[260px] sm:max-w-[300px]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 180"
        className="w-full h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DCEAF2" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#ECEAF6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FAF8F5" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="backHill" x1="0" y1="80" x2="320" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C7C3DF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#DCEAF2" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="frontHill" x1="0" y1="100" x2="320" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#87A89A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E6EFEA" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <rect x="8" y="8" width="304" height="164" rx="28" fill="url(#skyGrad)" />

        <motion.circle
          cx="228"
          cy="62"
          r="26"
          fill="#F2ECE2"
          animate={{ scale: [1, 1.04, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '228px 62px' }}
        />

        <motion.path
          d="M8 124C68 96 124 104 176 122C224 138 272 114 312 104V172H8V124Z"
          fill="url(#backHill)"
          animate={{ y: [0, -1.5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />

        <path
          d="M8 136C74 122 132 146 196 132C246 121 286 132 312 138V172H8V136Z"
          fill="url(#frontHill)"
        />
      </svg>
    </div>
  )
}
import { motion, useReducedMotion } from 'motion/react'

export function ComfortScene() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="mx-auto w-full max-w-[340px] overflow-hidden rounded-2xl border border-line bg-[color-mix(in_srgb,var(--bg)_55%,transparent)] p-3">
      <svg
        viewBox="0 0 320 160"
        role="img"
        aria-label="Ilustración de Jesús consolando con suavidad a una niña pequeña de cabello corto negro"
        className="block h-auto w-full"
      >
        <defs>
          <radialGradient id="comfort-halo" cx="50%" cy="48%" r="55%">
            <stop offset="0%" stopColor="var(--warm)" stopOpacity="0.32" />
            <stop offset="70%" stopColor="var(--lav)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Resplandor suave de fondo */}
        <motion.circle
          cx="160"
          cy="82"
          r="66"
          fill="url(#comfort-halo)"
          animate={
            prefersReducedMotion
              ? { opacity: 0.85 }
              : { opacity: [0.65, 1, 0.65], scale: [0.98, 1.03, 0.98] }
          }
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Colinas bajas para anclar la escena */}
        <path
          d="M0 136C72 122 145 124 220 133s66 5 100 2v25H0z"
          fill="var(--sage)"
          fillOpacity="0.35"
        />

        {/* Jesús (figura protectora a la izquierda/centro) */}
        <g>
          {/* Túnica principal */}
          <path
            d="M84 146C88 106 105 84 134 84c28 0 46 21 51 62z"
            fill="var(--blue)"
            fillOpacity="0.88"
          />
          {/* Manto sobre el hombro */}
          <path
            d="M90 112c10-20 26-29 44-29 14 0 26 6 35 16-14 7-26 11-39 14-14 3-28 2-40-1z"
            fill="color-mix(in srgb, var(--cl) 75%, var(--blue))"
          />
          {/* Cabello y barba suaves */}
          <path
            d="M114 55c0-17 12-27 25-27 14 0 24 10 24 26 0 11-4 20-8 27-7 7-25 7-33 0-5-7-8-15-8-26z"
            fill="#4b382a"
          />
          {/* Rostro sereno */}
          <ellipse cx="139" cy="59" rx="14" ry="16" fill="#e8c3a8" />
          <path
            d="M133 58c1.5-1.2 3.5-1.2 5 0M143 58c1.5-1.2 3.5-1.2 5 0"
            stroke="#3a2c22"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M136 67c2.2 1.6 4.8 1.6 7 0"
            stroke="#8a5a44"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Brazo envolviendo a la niña */}
          <motion.path
            d="M148 96c22 2 38 10 49 21"
            stroke="var(--blue)"
            strokeWidth="16"
            strokeLinecap="round"
            fill="none"
            animate={
              prefersReducedMotion
                ? { y: 0 }
                : { y: [0, -1.8, 0] }
            }
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </g>

        {/* Niña pequeña de cabello corto y negro, recostada con confianza */}
        <motion.g
          animate={
            prefersReducedMotion
              ? { y: 0 }
              : { y: [0, -2.5, 0] }
          }
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Vestido / abrigo suave */}
          <path
            d="M174 146c3-24 14-38 30-38 16 0 26 14 29 38z"
            fill="var(--warm)"
            fillOpacity="0.88"
          />
          {/* Rostro de la niña */}
          <circle cx="196" cy="96" r="14" fill="#f1cfb6" />
          {/* Cabello corto negro (bob/media melena) */}
          <path
            d="M181 95c0-13 7-20 16-20 10 0 16 7 16 19v13c-3-2-5-5-6-9-4 3-11 4-17 1-3 5-6 8-9 9z"
            fill="#14161d"
          />
          {/* Ojos cerrados en calma */}
          <path
            d="M190 97c1.6-1.3 3.4-1.3 5 0M200 97c1.6-1.3 3.4-1.3 5 0"
            stroke="#2a2d36"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Sonrisa tenue */}
          <path
            d="M195 104c2 1.4 4 1.4 6 0"
            stroke="#9b6652"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
        </motion.g>
      </svg>
    </div>
  )
}
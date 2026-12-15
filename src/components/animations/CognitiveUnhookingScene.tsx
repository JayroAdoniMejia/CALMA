import { motion } from 'motion/react'

interface CognitiveUnhookingSceneProps {
  isPaused: boolean
  stepNumber: number
}

export function CognitiveUnhookingScene({
  isPaused,
  stepNumber,
}: CognitiveUnhookingSceneProps) {
  return (
    <div
      className="w-full rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4"
      role="img"
      aria-label="Animación visual del ejercicio de desenganche cognitivo con nubes en movimiento suave"
    >
      <svg
        viewBox="0 0 360 175"
        className="w-full h-auto max-h-48 mx-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="6" y="6" width="348" height="163" rx="22" fill="#FFFFFF" stroke="#ECE6DC" />

        {/* Línea de horizonte suave */}
        <path
          d="M24 136C96 124 168 144 242 132C284 125 316 130 336 134"
          stroke="#DCEAF2"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Nube 1: desplazamiento lento en lavanda suave */}
        <motion.g
          animate={
            isPaused
              ? { x: 0 }
              : { x: [-14, 18, -14] }
          }
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M64 62C64 51 73 43 84 43C88 35 97 30 107 30C120 30 131 40 132 53C140 54 146 61 146 69C146 78 139 85 130 85H76C69 85 64 79 64 71V62Z"
            fill="#ECEAF6"
            stroke="#9D96C7"
            strokeWidth="1.5"
          />
        </motion.g>

        {/* Nube 2: desplazamiento pausado en azul grisáceo */}
        <motion.g
          animate={
            isPaused
              ? { x: 0 }
              : { x: [14, -16, 14] }
          }
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M196 94C196 85 203 78 212 78C216 71 223 67 232 67C244 67 253 76 254 88C261 89 266 95 266 102C266 110 260 116 252 116H208C201 116 196 110 196 103V94Z"
            fill="#DCEAF2"
            stroke="#647D8C"
            strokeWidth="1.5"
            opacity="0.92"
          />
        </motion.g>

        {/* Punto de anclaje tranquilo inferior */}
        <circle
          cx="180"
          cy="148"
          r="5"
          fill="#87A89A"
          opacity="0.75"
        />
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A6D78]">
        <span>Paso {stepNumber}: observar el pensamiento sin luchar contra él</span>
        <span>{isPaused ? 'Movimiento en pausa' : 'Desplazamiento lento'}</span>
      </div>
    </div>
  )
}
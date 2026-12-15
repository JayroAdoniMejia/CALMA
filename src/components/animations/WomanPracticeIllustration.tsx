import { motion, useReducedMotion } from 'motion/react'
import type { ExerciseStepInstruction } from '../../data/exercises'

export type WomanPracticeMode =
  | 'grounding'
  | 'muscle-relaxation'
  | 'breathing'
  | 'self-compassion'

interface WomanPracticeIllustrationProps {
  mode: WomanPracticeMode
  cueTarget: ExerciseStepInstruction['cueTarget']
  isPaused: boolean
}

export function WomanPracticeIllustration({
  mode,
  cueTarget,
  isPaused,
}: WomanPracticeIllustrationProps) {
  const prefersReducedMotion = useReducedMotion()
  const animateMotion = !isPaused && !prefersReducedMotion

  // Estados por ejercicio y paso
  const isHandsOnChest =
    mode === 'breathing' ||
    mode === 'self-compassion' ||
    (mode === 'grounding' && cueTarget === 'touch')

  const isInhale = mode === 'breathing' && cueTarget === 'breath-inhale'
  const isExhale = mode === 'breathing' && cueTarget === 'breath-exhale'

  const isShouldersStep =
    mode === 'muscle-relaxation' && cueTarget === 'shoulders-neck'
  const isFaceStep = mode === 'muscle-relaxation' && cueTarget === 'face-jaw'
  const isArmsStep = mode === 'muscle-relaxation' && cueTarget === 'arms-hands'
  const isLegsStep = mode === 'muscle-relaxation' && cueTarget === 'legs-feet'

  const getCaption = (): string => {
    if (mode === 'breathing') {
      if (isInhale) return 'Inhala suave: el pecho se eleva con calma'
      if (isExhale) return 'Exhala despacio: los hombros y el pecho descienden'
      return 'Manos sobre el pecho acompañando tu ritmo natural'
    }
    if (mode === 'muscle-relaxation') {
      if (isShouldersStep) return 'Eleva suavemente los hombros y luego déjalos caer'
      if (isFaceStep) return 'Suaviza la frente y afloja la mandíbula'
      if (isArmsStep) return 'Activa suavemente manos y brazos, y luego suéltalos'
      if (isLegsStep) return 'Siente el apoyo firme de piernas y pies al soltar'
      return 'Cuerpo suelto y descansando sin tensión'
    }
    if (mode === 'self-compassion') {
      return 'Gesto amable con las manos en el pecho, sin exigencias'
    }
    if (cueTarget === 'sight') return 'Observa con calma los detalles a tu alrededor'
    if (cueTarget === 'sound') return 'Escucha con atención tranquila los sonidos cercanos'
    if (cueTarget === 'touch') return 'Percibe el contacto físico y tu propio apoyo'
    return 'Postura cómoda y presente en este instante'
  }

  return (
    <div
      className="w-full rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] p-4"
      role="img"
      aria-label={`Ilustración animada de una mujer realizando el ejercicio: ${getCaption()}`}
    >
      <svg
        viewBox="0 0 360 220"
        className="w-full h-auto max-h-60 mx-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Fondo suave */}
        <rect
          x="8"
          y="6"
          width="344"
          height="208"
          rx="24"
          fill="#FFFFFF"
          stroke="#ECE6DC"
        />

        {/* Aura cálida detrás (autocompasión o respiración) */}
        <motion.circle
          cx="180"
          cy="112"
          r="76"
          fill={mode === 'self-compassion' ? '#ECEAF6' : '#E6EFEA'}
          animate={
            animateMotion
              ? isInhale
                ? { scale: [0.95, 1.12, 0.95], opacity: [0.45, 0.85, 0.45] }
                : isExhale
                  ? { scale: [1.1, 0.92, 1.1], opacity: [0.8, 0.4, 0.8] }
                  : { scale: [0.98, 1.04, 0.98], opacity: [0.45, 0.68, 0.45] }
              : { scale: 1, opacity: 0.55 }
          }
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '180px 112px' }}
        />

        {/* Indicadores laterales según ejercicio (ondas de sonido / detalles visuales / aire) */}
        {mode === 'grounding' && cueTarget === 'sight' && (
          <motion.g
            animate={animateMotion ? { opacity: [0.45, 1, 0.45] } : { opacity: 0.8 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect
              x="44"
              y="42"
              width="44"
              height="44"
              rx="10"
              fill="#DCEAF2"
              stroke="#647D8C"
              strokeWidth="1.5"
            />
            <line x1="66" y1="42" x2="66" y2="86" stroke="#647D8C" strokeWidth="1.2" />
            <line x1="44" y1="64" x2="88" y2="64" stroke="#647D8C" strokeWidth="1.2" />
            <circle cx="294" cy="64" r="14" fill="#E6EFEA" stroke="#5D8276" strokeWidth="1.5" />
          </motion.g>
        )}

        {mode === 'grounding' && cueTarget === 'sound' && (
          <motion.g
            animate={animateMotion ? { opacity: [0.3, 0.95, 0.3] } : { opacity: 0.7 }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M242 54C250 61 250 71 242 78"
              stroke="#5D8276"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M252 46C264 57 264 75 252 86"
              stroke="#5D8276"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>
        )}

        {mode === 'breathing' && (
          <motion.g
            animate={
              animateMotion
                ? { opacity: [0.25, 0.85, 0.25], y: isInhale ? [4, -4, 4] : [-3, 4, -3] }
                : { opacity: 0.5 }
            }
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M84 96C94 90 104 90 114 96"
              stroke="#647D8C"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M246 96C256 90 266 90 276 96"
              stroke="#647D8C"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </motion.g>
        )}

        {/* Base / cintura oscura estilo editorial */}
        <path
          d="M142 178H218L224 206H136L142 178Z"
          fill="#23333D"
        />
        <path
          d="M180 182V201H186"
          stroke="#FAF8F5"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Grupo animado del torso y hombros */}
        <motion.g
          animate={
            animateMotion
              ? isShouldersStep
                ? { y: [0, -7, 0] }
                : isInhale
                  ? { scaleY: [1, 1.035, 1], y: [0, -2.5, 0] }
                  : isExhale
                    ? { scaleY: [1.03, 0.99, 1.03], y: [-2, 1, -2] }
                    : { y: [0, -1.5, 0] }
              : { y: 0, scaleY: 1 }
          }
          transition={{
            duration: isShouldersStep ? 3.8 : 5.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '180px 175px' }}
        >
          {/* Cuello */}
          <path
            d="M170 86V104C170 109 190 109 190 104V86"
            fill="#FAF8F5"
            stroke="#23333D"
            strokeWidth="2.2"
          />

          {/* Camiseta blanca con línea limpia */}
          <path
            d="M126 122C132 106 150 99 170 99H190C210 99 228 106 234 122L244 150L224 156L218 178H142L136 156L116 150L126 122Z"
            fill="#FFFFFF"
            stroke="#23333D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Escote suave */}
          <path
            d="M163 100C170 111 190 111 197 100"
            stroke="#23333D"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Brazos y manos: posición en el pecho vs descansando/activando */}
          {isHandsOnChest ? (
            <motion.g
              animate={
                animateMotion
                  ? { y: isInhale ? [0, -2.5, 0] : [0, 1.5, 0] }
                  : { y: 0 }
              }
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Brazo izquierdo hacia el pecho */}
              <path
                d="M122 146C114 156 122 168 142 162L168 144"
                fill="#FAF8F5"
                stroke="#23333D"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Brazo derecho hacia el pecho */}
              <path
                d="M238 146C246 156 238 168 218 162L192 144"
                fill="#FAF8F5"
                stroke="#23333D"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Mano izquierda sobre el pecho */}
              <path
                d="M154 146C158 134 174 128 180 133C183 136 179 147 171 153C164 158 152 154 154 146Z"
                fill="#FFFFFF"
                stroke="#23333D"
                strokeWidth="2"
              />
              {/* Mano derecha sobre el pecho */}
              <path
                d="M206 146C202 134 186 128 180 133C177 136 181 147 189 153C196 158 208 154 206 146Z"
                fill="#FFFFFF"
                stroke="#23333D"
                strokeWidth="2"
              />
            </motion.g>
          ) : (
            <motion.g
              animate={
                animateMotion && isArmsStep
                  ? { scale: [1, 1.04, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '180px 155px' }}
            >
              {/* Brazos relajados a los lados */}
              <path
                d="M122 146L114 176C113 181 121 184 126 179L138 160"
                fill="#FAF8F5"
                stroke="#23333D"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M238 146L246 176C247 181 239 184 234 179L222 160"
                fill="#FAF8F5"
                stroke="#23333D"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Manos suavemente abiertas/cerradas en ejercicio muscular */}
              <circle
                cx="119"
                cy="179"
                r={isArmsStep ? '6.5' : '5.5'}
                fill={isArmsStep ? '#E6EFEA' : '#FFFFFF'}
                stroke="#23333D"
                strokeWidth="2"
              />
              <circle
                cx="241"
                cy="179"
                r={isArmsStep ? '6.5' : '5.5'}
                fill={isArmsStep ? '#E6EFEA' : '#FFFFFF'}
                stroke="#23333D"
                strokeWidth="2"
              />
            </motion.g>
          )}
        </motion.g>

        {/* Grupo animado de cabeza, cabello ondulado y rostro sereno */}
        <motion.g
          animate={
            animateMotion
              ? cueTarget === 'sight'
                ? { rotate: [-3, 3, -3] }
                : cueTarget === 'sound'
                  ? { rotate: [0, 4, 0] }
                  : isFaceStep
                    ? { scale: [1, 1.025, 1] }
                    : { y: [0, -1.5, 0] }
              : { rotate: 0, y: 0, scale: 1 }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '180px 64px' }}
        >
          {/* Cabello ondulado oscuro */}
          <path
            d="M148 56C144 42 156 26 180 26C204 26 216 42 212 56C218 64 217 78 208 84C202 88 196 86 193 82H167C164 86 158 88 152 84C143 78 142 64 148 56Z"
            fill="#23333D"
          />
          {/* Mecha de luz sutil en el cabello */}
          <path
            d="M156 44C159 36 167 32 175 31"
            stroke="#FAF8F5"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Rostro */}
          <path
            d="M159 54C159 42 168 35 180 35C192 35 201 42 201 54V66C201 79 191 88 180 88C169 88 159 79 159 66V54Z"
            fill="#FFFFFF"
            stroke="#23333D"
            strokeWidth="2.2"
          />

          {/* Cejas suaves */}
          <path
            d="M167 52C170 50.5 173 50.5 175 52"
            stroke="#23333D"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M185 52C187 50.5 190 50.5 193 52"
            stroke="#23333D"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Ojos serenos (cerrados en calma o mirando el entorno en sight) */}
          {cueTarget === 'sight' ? (
            <>
              <circle cx="171" cy="58" r="2" fill="#23333D" />
              <circle cx="189" cy="58" r="2" fill="#23333D" />
            </>
          ) : (
            <>
              <path
                d="M167 58C169.5 60.5 173.5 60.5 175 58"
                stroke="#23333D"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <path
                d="M185 58C186.5 60.5 190.5 60.5 193 58"
                stroke="#23333D"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Nariz y sonrisa tranquila */}
          <path
            d="M180 58V66C180 67.5 178.5 68.5 177 68.5"
            stroke="#23333D"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M174 74.5C177.5 77 182.5 77 186 74.5"
            stroke="#23333D"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Indicador de apoyo de pies cuando es el paso de piernas y pies */}
        {isLegsStep && (
          <motion.g
            animate={animateMotion ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.85 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect
              x="120"
              y="206"
              width="120"
              height="5"
              rx="2.5"
              fill="#5D8276"
            />
          </motion.g>
        )}
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A6D78]">
        <span>{getCaption()}</span>
        <span>{isPaused ? 'En pausa' : 'Guía visual activa'}</span>
      </div>
    </div>
  )
}
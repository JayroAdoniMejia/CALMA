import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface ComfortSceneProps {
  src?: string
  className?: string
}

const DEFAULT_COMFORT_IMAGE = `${import.meta.env.BASE_URL}jesus-y-maria.png`

export function ComfortScene({
  src = DEFAULT_COMFORT_IMAGE,
  className = '',
}: ComfortSceneProps) {
  const prefersReducedMotion = useReducedMotion()
  const [imageError, setImageError] = useState(false)

  return (
    <div
      className={[
        'mx-auto w-full max-w-[320px] overflow-hidden rounded-[24px] border border-line',
        'bg-[color-mix(in_srgb,var(--cl)_88%,#ffffff_12%)] p-3',
        'shadow-[0_14px_34px_-24px_#2f3e4e77]',
        className,
      ].join(' ')}
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
        animate={
          prefersReducedMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: 1, scale: [1, 1.015, 1] }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.2 }
            : {
                opacity: { duration: 0.5, ease: 'easeOut' },
                scale: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
              }
        }
        className="overflow-hidden rounded-[18px] bg-[#fbf9f6]"
      >
        {!imageError ? (
          <img
            src={src}
            alt="Ilustración de Jesús abrazando y consolando con ternura a María"
            loading="eager"
            onError={() => setImageError(true)}
            className="block h-auto max-h-[340px] w-full object-contain mx-auto"
          />
        ) : (
          <div className="flex h-48 items-center justify-center px-4 text-center text-sm text-mut">
            No se pudo cargar la ilustración en este momento.
          </div>
        )}
      </motion.div>
    </div>
  )
}
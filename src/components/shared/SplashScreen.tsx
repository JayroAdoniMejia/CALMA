import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface SplashScreenProps {
  onFinish: () => void
  durationMs?: number
  iconSrc?: string
}

const DEFAULT_APPLE_TOUCH_ICON = `${import.meta.env.BASE_URL}apple-touch-icon.png`

export function SplashScreen({
  onFinish,
  durationMs = 3000,
  iconSrc = DEFAULT_APPLE_TOUCH_ICON,
}: SplashScreenProps) {
  const prefersReducedMotion = useReducedMotion()
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    const effectiveDuration = prefersReducedMotion ? 800 : durationMs
    const timer = window.setTimeout(onFinish, effectiveDuration)
    return () => window.clearTimeout(timer)
  }, [onFinish, durationMs, prefersReducedMotion])

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Cargando CALMA"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.2 : 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg)] px-6 text-center"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: 'easeOut' }}
        className="flex flex-col items-center gap-5"
      >
        <div className="relative flex h-28 w-28 items-center justify-center rounded-[30px] border border-line bg-[color-mix(in_srgb,var(--cl)_85%,transparent)] shadow-[0_18px_45px_-24px_#2f3e4e88] overflow-hidden">
          {!imgFailed ? (
            <img
              src={iconSrc}
              alt="Icono de CALMA"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <svg
              viewBox="0 0 120 120"
              role="img"
              aria-label="Icono de CALMA"
              className="h-24 w-24"
            >
              <circle cx="84" cy="36" r="18" fill="var(--warm)" />
              <path
                d="M0 82C24 62 48 64 72 76s34 4 48-8v52H0z"
                fill="var(--blue)"
              />
              <path
                d="M0 96c28-16 54-12 80-2s28 4 40-4v30H0z"
                fill="var(--lav)"
              />
              <path
                d="M0 108c32-12 58-6 88-2s22 0 32-4v18H0z"
                fill="var(--sage)"
              />
            </svg>
          )}
        </div>

        <div className="space-y-1">
          <h1 className="font-display text-[2.2rem] font-semibold tracking-[0.18em] text-ink">
            CALMA
          </h1>
          <p className="text-[0.95rem] text-mut">
            Un momento para ti
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
import { useEffect } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { SerenityIllustration } from '../animations/SerenityIllustration'

interface SplashScreenProps {
  onFinish: () => void
  durationMs?: number
}

export function SplashScreen({
  onFinish,
  durationMs = 1350,
}: SplashScreenProps) {
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const effectiveDuration = prefersReducedMotion ? 350 : durationMs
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
      transition={{ duration: prefersReducedMotion ? 0.15 : 0.45, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg)] px-6 text-center"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: 'easeOut' }}
        className="w-full max-w-sm space-y-5"
      >
        <SerenityIllustration />

        <div className="space-y-1">
          <h1 className="font-display text-[2.25rem] font-semibold tracking-[0.18em] text-ink">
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
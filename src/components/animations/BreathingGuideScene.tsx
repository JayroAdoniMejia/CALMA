import { useEffect, useRef, useState } from 'react'
import { animate, useReducedMotion } from 'motion/react'

interface BreathingGuideSceneProps {
  isPaused: boolean
}

const CYCLE_MS = 10000

export function BreathingGuideScene({ isPaused }: BreathingGuideSceneProps) {
  const prefersReducedMotion = useReducedMotion()
  const sphereRef = useRef<SVGCircleElement | null>(null)
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null)
  const [label, setLabel] = useState<'Inhala suave…' | 'Exhala con calma…'>(
    'Inhala suave…',
  )

  useEffect(() => {
    const el = sphereRef.current
    if (!el) return

    controlsRef.current?.stop()

    if (prefersReducedMotion) {
      el.style.opacity = '0.9'
      el.style.transform = 'scale(1)'
      return
    }

    el.style.opacity = '1'
    const controls = animate(
      el,
      { scale: [0.72, 1.3, 0.72] },
      {
        duration: 10,
        times: [0, 0.4, 1],
        repeat: Infinity,
        ease: 'easeInOut',
      },
    )

    if (isPaused) {
      controls.pause()
    }

    controlsRef.current = controls

    return () => {
      controls.stop()
    }
  }, [isPaused, prefersReducedMotion])

  useEffect(() => {
    if (prefersReducedMotion) {
      setLabel('Inhala suave…')
      return
    }

    const updateLabel = () => {
      const timeSec = controlsRef.current?.time ?? 0
      const posInCycle = ((timeSec % 10) + 10) % 10
      setLabel(posInCycle < 4 ? 'Inhala suave…' : 'Exhala con calma…')
    }

    updateLabel()
    if (isPaused) return

    const timer = window.setInterval(updateLabel, 250)
    return () => window.clearInterval(timer)
  }, [isPaused, prefersReducedMotion])

  return (
    <div
      style={{
        background:
          'linear-gradient(180deg, var(--bg2) 0%, color-mix(in srgb, var(--bg2) 40%, transparent) 100%)',
      }}
      className="rounded-[20px] p-[0.6rem] text-center space-y-2"
    >
      <svg
        viewBox="0 0 320 210"
        role="img"
        aria-label="Esfera que se expande y se contrae"
        className="mx-auto block h-auto w-full max-w-[320px]"
      >
        <defs>
          <radialGradient id="calm-breath-grad">
            <stop offset="0" style={{ stopColor: 'var(--lav)' }} />
            <stop offset="1" style={{ stopColor: 'var(--blue)' }} />
          </radialGradient>
        </defs>
        <circle cx="160" cy="105" r="92" fill="var(--blue)" opacity="0.25" />
        <circle
          ref={sphereRef}
          cx="160"
          cy="105"
          r="62"
          fill="url(#calm-breath-grad)"
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            ...(prefersReducedMotion ? { transition: 'opacity 1.2s ease' } : {}),
          }}
        />
      </svg>

      <p
        aria-live="polite"
        style={{ fontWeight: 600, minHeight: '1.6em' }}
        className="font-display text-[1.15rem] text-ink"
      >
        {label}
      </p>

      {!prefersReducedMotion && (
        <span className="sr-only" data-cycle-ms={CYCLE_MS}>
          Ciclo de 10 segundos: 4 segundos inhalando y 6 segundos exhalando
        </span>
      )}
    </div>
  )
}
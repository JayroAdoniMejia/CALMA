import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

function readIsNightTheme(): boolean {
  if (typeof document === 'undefined') return false
  const root = document.documentElement
  const body = document.body

  if (
    root.dataset.theme === 'dark' ||
    body?.dataset.theme === 'dark' ||
    root.classList.contains('dark') ||
    body?.classList.contains('dark')
  ) {
    return true
  }

  if (root.dataset.theme === 'light' || body?.dataset.theme === 'light') {
    return false
  }

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

const NIGHT_STARS = [
  { cx: 44, cy: 32, r: 1.3 },
  { cx: 86, cy: 22, r: 1.1 },
  { cx: 126, cy: 44, r: 1.5 },
  { cx: 168, cy: 26, r: 1.2 },
  { cx: 202, cy: 58, r: 1.1 },
  { cx: 288, cy: 28, r: 1.4 },
]

export function SerenityIllustration() {
  const prefersReducedMotion = useReducedMotion()
  const [isNight, setIsNight] = useState<boolean>(() => readIsNightTheme())

  useEffect(() => {
    const root = document.documentElement
    const body = document.body
    const update = () => setIsNight(readIsNightTheme())

    update()

    const observer = new MutationObserver(update)
    observer.observe(root, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    })
    if (body) {
      observer.observe(body, {
        attributes: true,
        attributeFilter: ['data-theme', 'class'],
      })
    }

    const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)')
    mediaQuery?.addEventListener?.('change', update)

    return () => {
      observer.disconnect()
      mediaQuery?.removeEventListener?.('change', update)
    }
  }, [])

  const breatheStyle = {
    transformBox: 'fill-box' as const,
    transformOrigin: 'center',
    animation: prefersReducedMotion
      ? 'none'
      : 'calm-breathe 8s ease-in-out infinite',
  }

  return (
    <div className="mx-auto w-full max-w-[320px]">
      <svg
        viewBox="0 0 320 150"
        role="img"
        aria-label={
          isNight
            ? 'Colinas suaves bajo una luna nocturna serena'
            : 'Colinas suaves bajo una luna serena'
        }
        className="w-full h-auto block"
      >
        <defs>
          <linearGradient id="serenity-night-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b1320" />
            <stop offset="60%" stopColor="#132238" />
            <stop offset="100%" stopColor="#1a2a42" />
          </linearGradient>

          <radialGradient id="serenity-moon-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#93c5fd" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0b1320" stopOpacity="0" />
          </radialGradient>
        </defs>

        {isNight ? (
          <g>
            <rect
              x="0"
              y="0"
              width="320"
              height="150"
              rx="20"
              fill="url(#serenity-night-sky)"
            />

            <circle
              cx="232"
              cy="44"
              r="42"
              fill="url(#serenity-moon-halo)"
              style={breatheStyle}
            />

            {NIGHT_STARS.map((star) => (
              <circle
                key={`${star.cx}-${star.cy}`}
                cx={star.cx}
                cy={star.cy}
                r={star.r}
                fill="#e2e8f0"
                opacity="0.82"
              />
            ))}

            <g transform="translate(232 44)">
              <circle cx="0" cy="0" r="18" fill="#f1f5f9" />
              <circle cx="7" cy="-4" r="16" fill="#101c2e" />
            </g>

            <path
              d="M0 108C50 78 100 82 150 98s110 4 170-18v70H0z"
              fill="#16263b"
            />
            <path
              d="M0 128c60-26 120-18 180-4s100 8 140-8v34H0z"
              fill="#1d2f47"
            />
            <path
              d="M0 142c70-18 130-8 200-2s90 0 120-8v18H0z"
              fill="#0f172a"
            />
          </g>
        ) : (
          <g>
            <circle
              cx="232"
              cy="44"
              r="42"
              fill="var(--warm)"
              opacity="0.3"
              style={breatheStyle}
            />
            <circle cx="232" cy="44" r="26" fill="var(--warm)" />
            <path
              d="M0 108C50 78 100 82 150 98s110 4 170-18v70H0z"
              fill="var(--blue)"
            />
            <path
              d="M0 128c60-26 120-18 180-4s100 8 140-8v34H0z"
              fill="var(--lav)"
            />
            <path
              d="M0 142c70-18 130-8 200-2s90 0 120-8v18H0z"
              fill="var(--sage)"
            />
          </g>
        )}
      </svg>
    </div>
  )
}
import { useRef, useState } from 'react'
import { LifeBuoy, Moon, Sun } from 'lucide-react'
import { CalmButton } from '../shared/CalmButton'
import { SupportResourcesCard } from '../shared/SupportResourcesCard'
import { useTheme } from '../../hooks/useTheme'

export function Header() {
  const [helpOpen, setHelpOpen] = useState(false)
  const helpBtnRef = useRef<HTMLButtonElement | null>(null)
  const { isDark, toggleTheme } = useTheme()

  return (
    <>
      <header className="sticky top-[env(safe-area-inset-top)] z-30 border-b border-line bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] backdrop-blur-md">
        <div className="mx-auto flex max-w-180 items-center justify-between gap-2 px-4 py-3">
          <div className="flex flex-col leading-tight">
            <span className="font-display text-[1.5rem] font-semibold tracking-[0.14em] text-ink">
              CALMA
            </span>
            <span className="text-[0.72rem] text-mut">
              Un momento para ti
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              onClick={toggleTheme}
              className={[
                'relative inline-block h-9 w-22 shrink-0 cursor-pointer select-none rounded-full border',
                'transition-colors duration-300 motion-reduce:transition-none',
                'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-acc',
                isDark
                  ? 'border-[#4a5568] bg-[#222630]'
                  : 'border-[#d6b75a] bg-[#e6b822]',
              ].join(' ')}
            >
              <span
                aria-hidden="true"
                className={[
                  'pointer-events-none absolute inset-y-0 flex w-[calc(100%-2rem)] items-center justify-center',
                  'text-[0.65rem] font-extrabold uppercase tracking-[0.08em] transition-colors duration-300',
                  isDark ? 'right-0 text-[#9aa5b4]' : 'left-0 text-[#fffdf5]',
                ].join(' ')}
              >
                {isDark ? 'Noche' : 'Día'}
              </span>

              <span
                aria-hidden="true"
                className={[
                  'pointer-events-none absolute top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center',
                  'rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.22)]',
                  'transition-[left] duration-300 motion-reduce:transition-none',
                  isDark
                    ? 'left-1 text-[#222630]'
                    : 'left-[calc(100%-2rem)] text-[#e0a810]',
                ].join(' ')}
              >
                {isDark ? (
                  <Moon className="h-4 w-4 fill-current" />
                ) : (
                  <Sun className="h-4 w-4 fill-current" />
                )}
              </span>
            </button>

            <CalmButton
              ref={helpBtnRef}
              variant="ghost"
              onClick={() => setHelpOpen(true)}
            >
              <LifeBuoy className="h-4 w-4" aria-hidden="true" />
              <span>Ayuda</span>
            </CalmButton>
          </div>
        </div>
      </header>

      <SupportResourcesCard
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        returnFocusTo={helpBtnRef}
      />
    </>
  )
}
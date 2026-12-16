import { useRef, useState } from 'react'
import { LifeBuoy } from 'lucide-react'
import { CalmButton } from '../shared/CalmButton'
import { SupportResourcesCard } from '../shared/SupportResourcesCard'

export function Header() {
  const [helpOpen, setHelpOpen] = useState(false)
  const helpBtnRef = useRef<HTMLButtonElement | null>(null)

  return (
    <>
      <header className="sticky top-[env(safe-area-inset-top)] z-30 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] backdrop-blur-md">
        <div className="mx-auto flex max-w-[720px] items-center justify-between px-4 py-3">
          <div className="flex flex-col leading-tight">
            <span className="font-display text-[1.5rem] font-semibold tracking-[0.14em] text-[var(--ink)]">
              CALMA
            </span>
            <span className="text-[0.72rem] text-[var(--mut)]">
              Un momento para ti
            </span>
          </div>

          <CalmButton
             ref={helpBtnRef}
            variant="ghost"
            onClick={() => setHelpOpen(true)}
          >
            <LifeBuoy className="h-4 w-4" aria-hidden="true" />
            <span>Ayuda</span>
          </CalmButton>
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
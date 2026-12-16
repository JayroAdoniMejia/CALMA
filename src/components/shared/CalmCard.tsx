import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface CalmCardProps {
  children: ReactNode
  className?: string
}

export function CalmCard({ children, className }: CalmCardProps) {
  return (
    <section
      className={cn(
        'my-4 rounded-[28px] border border-[var(--line)] bg-[color-mix(in_srgb,var(--cl)_80%,transparent)] p-[1.4rem] shadow-[0_14px_40px_-24px_#2f3e4e66]',
        className,
      )}
    >
      {children}
    </section>
  )
}
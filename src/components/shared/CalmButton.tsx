import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../lib/utils'

export type CalmButtonVariant = 'primary' | 'ghost' | 'link'

interface CalmButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: CalmButtonVariant
  children: ReactNode
  ref?: Ref<HTMLButtonElement>
}

export function CalmButton({
  variant = 'primary',
  className,
  type = 'button',
  disabled,
  children,
  ref,
  ...props
}: CalmButtonProps) {
  if (variant === 'link') {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={cn(
          'inline-flex items-center justify-center gap-1.5 bg-transparent border-0 p-0 text-[0.92rem] font-normal text-mut underline underline-offset-4 transition-opacity cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed',
          className,
        )}
        {...props}
      >
        {children}
      </button>
    )
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-[1.4rem] py-[0.8rem] text-[0.95rem] font-bold leading-none transition-[transform,opacity,background-color,border-color] duration-200 cursor-pointer hover:-translate-y-px disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0',
        variant === 'primary'
          ? 'bg-acc text-acc-i border border-transparent'
          : 'bg-transparent text-ink border-[1.5px] border-line',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
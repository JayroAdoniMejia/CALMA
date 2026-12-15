import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn } from '../../lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface CalmButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: ButtonVariant
  fullWidth?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#5D8276] text-white hover:bg-[#4F7166] active:bg-[#446258] shadow-xs',
  secondary:
    'bg-[#E6EFEA] text-[#284038] hover:bg-[#D9E6DF] border border-[#C6D8CE]',
  ghost:
    'bg-transparent text-[#5A6D78] hover:bg-[#F2ECE2] hover:text-[#23333D]',
}

export function CalmButton({
  children,
  variant = 'primary',
  fullWidth = false,
  className,
  type = 'button',
  ...props
}: CalmButtonProps) {
  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5',
        'font-display text-sm sm:text-base font-medium tracking-wide',
        'transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#647D8C]',
        variantClasses[variant],
        fullWidth && 'w-full',
        className,
      )}
      {...(props as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  )
}
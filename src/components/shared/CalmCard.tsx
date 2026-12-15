import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn } from '../../lib/utils'

interface CalmCardProps {
  children: ReactNode
  className?: string
}

export function CalmCard({ children, className }: CalmCardProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={cn(
        'w-full rounded-3xl bg-white/85 backdrop-blur-xs',
        'border border-[#E3DDD2] shadow-[0_10px_30px_-15px_rgba(35,51,61,0.12)]',
        'p-5 sm:p-8',
        className,
      )}
    >
      {children}
    </motion.section>
  )
}
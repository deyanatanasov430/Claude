import type { PropsWithChildren } from 'react'
import { cn } from '../lib/cn'

type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger'

interface BadgeProps extends PropsWithChildren {
  tone?: BadgeTone
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-slate-100 text-slate-700',
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-rose-100 text-rose-700',
}

export const Badge = ({ children, tone = 'neutral' }: BadgeProps) => (
  <span className={cn('inline-flex rounded-full px-2 py-1 text-xs font-medium', toneClasses[tone])}>{children}</span>
)

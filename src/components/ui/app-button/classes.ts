// src/components/ui/button/classes.ts
import type { ButtonVariant, ButtonSize, ButtonProps } from './types'

export const base =
  'inline-flex items-center justify-center gap-2 ' +
  'rounded-[1vw] ' +
  'font-mono ' +
  'transition-colors ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ' +
  'disabled:opacity-60 disabled:cursor-not-allowed'

export const sizeClasses: Record<ButtonSize, string> = {
  xs: 'h-6  px-2 text-xs',
  sm: 'h-7  px-3 text-sm',
  md: 'h-8  px-4 text-base',
  lg: 'h-9  px-5 text-lg',
  xl: 'h-10 px-6 text-xl',
} as const

export const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-indigo-600  text-white    hover:bg-indigo-800 focus-visible:ring-indigo-600',
  secondary: 'bg-zinc-500    text-white hover:bg-zinc-600    focus-visible:ring-zinc-600',
  success: 'bg-green-600   text-white hover:bg-green-700   focus-visible:ring-green-600',
  danger: 'bg-rose-600    text-white      hover:bg-rose-800    focus-visible:ring-rose-700',
  warning: 'bg-amber-400   text-white      hover:bg-amber-500  focus-visible:ring-orange-600',
  info: 'bg-cyan-600    text-white      hover:bg-cyan-800    focus-visible:ring-cyan-600',
  light:
    'bg-white text-slate-900  border border-slate-300 hover:bg-slate-200 focus-visible:ring-slate-400',
  dark: 'bg-slate-900   text-white hover:bg-slate-700   focus-visible:ring-slate-600',
} as const

/** Construye las clases finales (acepta merge opcional con class externa) */
export function buttonClasses(
  p: Required<Pick<ButtonProps, 'variant' | 'size' | 'block' | 'disabled' | 'loading'>> & {
    class?: string
  },
) {
  return [
    base,
    sizeClasses[p.size],
    variantClasses[p.variant],
    p.block && 'w-full',
    (p.disabled || p.loading) && 'pointer-events-none',
    p.class, // merge opcional
  ]
    .filter(Boolean)
    .join(' ')
}

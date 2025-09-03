// src/components/ui/input/classes.ts
import type { InputProps, InputSize } from './types'

export const wrapper = 'space-y-1' // label + control + hint

export const inputBase =
  'block w-full ' +
  'rounded-[var(--radius-xl)] border bg-white ' +
  'text-sm transition placeholder:text-slate-400 ' +
  'focus-visible:outline-none focus-visible:ring-2'

export const sizeClasses: Record<InputSize, string> = {
  sm: 'h-9 px-3',
  md: 'h-10 px-4',
  lg: 'h-11 px-5 text-base',
} as const

export function stateClasses(p: Required<Pick<InputProps, 'invalid' | 'disabled'>>) {
  if (p.disabled) {
    return 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
  }
  return p.invalid
    ? 'border-rose-500 focus-visible:ring-rose-500'
    : 'border-slate-300 focus-visible:ring-[--color-brand-600]'
}

/** Construye las clases finales del <input> */
export function inputClasses(
  p: Required<Pick<InputProps, 'size' | 'invalid' | 'disabled'>> & { class?: string },
) {
  return [inputBase, sizeClasses[p.size], stateClasses(p), p.class].filter(Boolean).join(' ')
}

/** Chips para prefix/suffix (opcional) */
export const chip =
  'inline-flex items-center rounded-[var(--radius-xl)] ' + 'bg-slate-100 px-3 text-sm'

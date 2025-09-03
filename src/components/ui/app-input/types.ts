// src/components/ui/input/types.ts
export type InputSize = 'sm' | 'md' | 'lg'

export interface InputProps {
  id?: string
  type?: string // 'text' | 'email' | 'password' | etc.
  label?: string // etiqueta opcional
  placeholder?: string
  autocomplete?: string
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  size?: InputSize // sm|md|lg
  invalid?: boolean // estado de error (borde rojo, etc.)
  hint?: string // texto de ayuda o error
}

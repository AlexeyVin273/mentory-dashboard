import type { ChangeEvent, ComponentPropsWithoutRef } from 'react'

export type InputProps = Omit<
  ComponentPropsWithoutRef<'input'>,
  'value' | 'defaultValue' | 'onChange'
> & {
  id: string
  label: string
  name?: string
  type?: string
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  error?: string
  hint?: string
}

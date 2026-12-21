import type { ComponentPropsWithoutRef, ReactNode } from 'react'

type ButtonVariant =
  'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'icon-only'

type CommonProps = {
  variant?: ButtonVariant
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
}

type ButtonElementProps = CommonProps &
  ComponentPropsWithoutRef<'button'> & {
    as?: 'button'
    href?: never
  }

type AnchorElementProps = CommonProps &
  Omit<ComponentPropsWithoutRef<'a'>, 'href'> & {
    as: 'a'
    href: string
  }

export type ButtonProps = ButtonElementProps | AnchorElementProps

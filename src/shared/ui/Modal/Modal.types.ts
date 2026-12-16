import type { ReactNode } from 'react'

export type ModalProps = {
  id: string
  open: boolean
  title: string
  children: ReactNode
  actions?: ReactNode
  onRequestClose: () => void
}

import { useLayoutEffect, useRef } from 'react'
import { Button } from '../Button/Button'
import type { ModalProps } from './Modal.types'
import styles from './Modal.module.css'

export const Modal = (props: ModalProps) => {
  const { id, open, title, children, actions, onRequestClose } = props

  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current

    if (!open || !dialog) return

    dialog.showModal()

    return () => dialog.close()
  }, [open])

  return (
    <dialog
      id={id}
      aria-labelledby={`${id}-title`}
      ref={dialogRef}
      className={styles.modal}
      onCancel={(event) => {
        event.preventDefault()
        onRequestClose()
      }}
    >
      <header>
        <h2 id={`${id}-title`}>{title}</h2>
        <Button
          variant="icon-only"
          size="sm"
          className={styles.closeBtn}
          aria-label="Закрыть диалог"
          onClick={onRequestClose}
          icon={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
            >
              <path d="M6 6L18 18M18 6L6 18" />
            </svg>
          }
        />
      </header>
      <div className={styles.body}>{children}</div>
      {!!actions && <footer className="">{actions}</footer>}
    </dialog>
  )
}

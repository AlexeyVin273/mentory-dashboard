import { useEffect, useRef } from 'react'
import type { ModalProps } from './Modal.types'
import styles from './Modal.module.css'

export const Modal = (props: ModalProps) => {
  const { open, title, children, actions, onRequestClose } = props

  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!open || !dialog) return

    dialog.showModal()

    return () => dialog.close()
  }, [open])

  return (
    <dialog ref={dialogRef} className={styles.modal}>
      <header>
        <h2>{title}</h2>
        <button
          type="button"
          className={styles.closeBtn}
          aria-label="Закрыть диалог"
          onClick={onRequestClose}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6L18 18M18 6L6 18" />
          </svg>
        </button>
      </header>
      <div className={styles.body}>{children}</div>
      {!!actions && <footer className="">{actions}</footer>}
    </dialog>
  )
}

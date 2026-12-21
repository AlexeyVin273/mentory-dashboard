import type { InputProps } from './Input.types'
import fieldStyles from '../Field.module.css'
import styles from './Input.module.css'

export const Input = (props: InputProps) => {
  const { id, type, label, name, value, onChange, placeholder, hint, error } =
    props

  const hasError = Boolean(error)
  const errorId = `${id}-error`
  const hintId = `${id}-hint`

  const describedBy = [hint && hintId, error && errorId]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={fieldStyles.field}>
      <label className={fieldStyles.label} htmlFor={id}>
        {label}
      </label>
      <input
        className={styles.input}
        type={type || 'text'}
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-invalid={hasError}
        aria-describedby={describedBy || undefined}
      />
      {hint && (
        <span className={styles.hint} id={hintId}>
          {hint}
        </span>
      )}

      {error && (
        <span className={styles.error} id={errorId} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

import type { ChangeEvent } from 'react'
import fieldStyles from '../Field.module.css'
import styles from './Select.module.css'

export type SelectProps = {
  id: string
  label: string
  placeholder: string
  error?: string
  value: string
  options: {
    value: string
    text: string
  }[]
  onChange?: (event: ChangeEvent<HTMLSelectElement>) => void
}

export const Select = (props: SelectProps) => {
  const { id, label, placeholder, value, options, onChange, error } = props
  const errorId = `${id}-error`

  return (
    <div className={fieldStyles.field}>
      <label className={fieldStyles.label} htmlFor={id}>
        {label}
      </label>
      <select
        className={styles.select}
        id={id}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      >
        <option disabled hidden>
          {placeholder}
        </option>
        {options.map((option, index) => (
          <option value={option.value} key={index}>
            {option.text}
          </option>
        ))}
      </select>
      {error && (
        <span className={fieldStyles.error} id={errorId} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

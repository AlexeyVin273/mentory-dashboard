import type { ChangeEvent } from 'react'
import fieldStyles from '../Field.module.css'
import styles from './Select.module.css'

export type SelectProps = {
  id: string
  label: string
  placeholder: string
  value: string
  options: {
    value: string
    text: string
  }[]
  onChange?: (event: ChangeEvent<HTMLSelectElement>) => void
}

export const Select = (props: SelectProps) => {
  const { id, label, placeholder, value, options, onChange } = props

  const handleSelectChange = (event: ChangeEvent<HTMLSelectElement>) => {
    if (onChange) {
      onChange(event)
    }
  }

  return (
    <div className={fieldStyles.field}>
      <label className={fieldStyles.label} htmlFor={id}>
        {label}
      </label>
      <select
        className={styles.select}
        id={id}
        value={value}
        onChange={handleSelectChange}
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
    </div>
  )
}

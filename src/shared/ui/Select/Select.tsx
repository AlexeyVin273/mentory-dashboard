import type { ChangeEvent } from 'react'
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
    <div className={styles.select}>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={handleSelectChange}>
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

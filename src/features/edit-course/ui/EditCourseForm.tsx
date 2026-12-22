import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { categories, isCategory } from '@/entities/course'
import type {
  CourseDraft,
  CourseFormErrors,
  EditFormProps,
} from '../model/course-form'
import { Button, Input, Select } from '@/shared/ui'
import styles from './EditCourseForm.module.css'

export const EditCourseForm = ({
  course,
  draft,
  isHidden,
  onChange,
  onSave,
  onReset,
}: EditFormProps) => {
  const formId = useId()

  const [errors, setErrors] = useState<CourseFormErrors>({})

  const handleFieldChange = <K extends keyof CourseDraft>(
    field: K,
    value: CourseDraft[K],
  ) => {
    onChange({
      ...draft,
      [field]: value,
    })

    setErrors((previous) => {
      const { [field]: removedError, ...rest } = previous
      return rest
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: CourseFormErrors = {}

    const title = draft.title.trim()
    const seatsNumber = Number(draft.seats)

    if (title.length === 0) {
      nextErrors.title = 'Введите название курса'
    }

    if (title.length > 80) {
      nextErrors.title = 'Название курса не должно превышать 80 символов'
    }

    if (draft.seats.trim() === '') {
      nextErrors.seats = 'Введите количество мест'
    }

    if (!Number.isInteger(seatsNumber) || seatsNumber < 0) {
      nextErrors.seats = 'Введите целое число от 0'
    }

    if (!isCategory(draft.category)) {
      nextErrors.category = 'Выберите корректную категорию'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    onSave({
      ...course,
      title,
      category: draft.category,
      seats: seatsNumber,
      available: seatsNumber > 0,
    })
  }

  return (
    <dialog
      open
      className={styles.editor}
      aria-labelledby={`${formId}-heading`}
    >
      <h2 id={`${formId}-heading`} className={styles.heading}>
        Редактирование курса «{course.title}»
      </h2>

      {isHidden && (
        <p className={styles.warning} role="status">
          Выбранный курс скрыт текущими фильтрами. Вы можете продолжить
          редактирование.
        </p>
      )}

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.fields}>
          <Input
            id={`${formId}-title`}
            label="Название курса"
            placeholder="Введите название"
            value={draft.title}
            onChange={(event) =>
              handleFieldChange('title', event.currentTarget.value)
            }
            error={errors.title}
          />

          <div>
            <Select
              id={`${formId}-category`}
              label="Категория"
              placeholder="Выберите категорию"
              value={draft.category}
              options={categories.map((category) => ({
                value: category,
                text: category,
              }))}
              onChange={(event) => {
                const value = event.currentTarget.value

                if (isCategory(value)) {
                  handleFieldChange('category', value)
                }
              }}
            />

            {errors.category && (
              <span className={styles.error} role="alert">
                {errors.category}
              </span>
            )}
          </div>

          <Input
            id={`${formId}-seats`}
            label="Количество мест"
            inputMode="numeric"
            placeholder="Например, 12"
            value={draft.seats}
            onChange={(event) =>
              handleFieldChange('seats', event.currentTarget.value)
            }
            error={errors.seats}
          />
        </div>

        <div className={styles.actions}>
          <Button variant="secondary" onClick={onReset}>
            Отменить
          </Button>

          <Button type="submit">Сохранить</Button>
        </div>
      </form>
    </dialog>
  )
}

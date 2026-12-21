import { useId, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import {
  type CourseDraft,
  type CourseFormErrors,
  type EditFormProps,
} from '../model/course-form'
import { Button, Modal, Input } from '@/shared/ui'
import styles from './EditCourseForm.module.css'

export const EditCourseForm = ({
  course,
  show,
  onSave,
  onReset,
}: EditFormProps) => {
  const formId = useId()
  const [draft, setDraft] = useState<CourseDraft>({
    title: course.title,
    seats: String(course.seats),
  })
  const [errors, setErrors] = useState<CourseFormErrors>({})

  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value
    setDraft((previous) => ({
      ...previous,
      title: value,
    }))

    setErrors((previous) => {
      const { title, ...rest } = previous
      return rest
    })
  }

  const handleSeatsChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value

    setDraft((previous) => ({
      ...previous,
      seats: value,
    }))

    setErrors((previous) => {
      const { seats, ...rest } = previous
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

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    onSave({
      ...course,
      title,
      seats: seatsNumber,
      available: seatsNumber > 0,
    })
  }

  const handleReset = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setDraft({
      title: course.title,
      seats: String(course.seats),
    })

    setErrors({})

    if (onReset) {
      onReset()
    }
  }

  return (
    <Modal
      id={formId}
      title={`Редактирование курса "${course.title}"`}
      open={show}
      onRequestClose={() => onReset?.()}
    >
      <form
        className={styles.form}
        onSubmit={handleSubmit}
        onReset={handleReset}
      >
        <Input
          id={`${formId}-title`}
          label="Название курса"
          placeholder="Введите название"
          value={draft.title}
          onChange={handleTitleChange}
          error={errors.title}
        />
        <Input
          id={`${formId}-seats`}
          label="Количество мест"
          inputMode="numeric"
          placeholder="Например, 12"
          value={draft.seats}
          onChange={handleSeatsChange}
          hint="Целое число от 0"
          error={errors.seats}
        />
        <Button type="submit">Сохранить</Button>
        <Button variant="secondary" type="reset">
          Отменить
        </Button>
      </form>
    </Modal>
  )
}

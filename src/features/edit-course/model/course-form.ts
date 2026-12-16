import { type Course } from '@/entities/course'

export type EditFormProps = {
  course: Course
  show: boolean
  onSave: (course: Course) => void
  onReset?: () => void
}

export type CourseDraft = {
  title: string
  seats: string
}

export type CourseFormErrors = Partial<Record<keyof CourseDraft, string>>

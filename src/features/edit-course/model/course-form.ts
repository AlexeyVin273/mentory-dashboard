import type { Course } from '@/entities/course'

export type CourseDraft = {
  title: string
  category: Course['category']
  seats: string
}

export type CourseFormErrors = Partial<Record<keyof CourseDraft, string>>

export type EditFormProps = {
  course: Course
  draft: CourseDraft
  isHidden: boolean
  onChange: (draft: CourseDraft) => void
  onSave: (course: Course) => void
  onReset: () => void
}

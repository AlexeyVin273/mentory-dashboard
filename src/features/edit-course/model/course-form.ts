export type CourseDraft = {
  title: string
  seats: string
}

export type CourseFormErrors = Partial<Record<keyof CourseDraft, string>>

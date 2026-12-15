import type { CourseCategory } from '../model/course'

export type CourseDTO = {
  id: string
  title: string
  category: CourseCategory
  seats: number
  version: number
}

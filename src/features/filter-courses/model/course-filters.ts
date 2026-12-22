import type { Course } from '@/entities/course'
import type { SortConfig } from '@/shared/ui'

export type CourseSortField = 'title' | 'seats'

export type CourseSort = SortConfig<CourseSortField>

export type UseCourseFiltersResult = {
  category: string
  search: string
  sort: CourseSort | null
  visibleCourses: Course[]
  totalSeats: number
  setCategory: (value: string) => void
  setSearch: (value: string) => void
  handleSort: (field: CourseSortField) => void
  resetFilters: () => void
  resetAll: () => void
}

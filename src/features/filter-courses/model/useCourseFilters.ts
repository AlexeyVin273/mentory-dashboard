import { useState } from 'react'
import type { Course } from '@/entities/course'
import type {
  CourseSort,
  CourseSortField,
  UseCourseFiltersResult,
} from './course-filters'

export const useCourseFilters = (courses: Course[]): UseCourseFiltersResult => {
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<CourseSort | null>(null)

  const normalizedSearch = search.trim().toLowerCase()

  const filteredCourses = courses.filter((course) => {
    const matchesCategory = !category || course.category === category

    const matchesSearch = course.title.toLowerCase().includes(normalizedSearch)

    return matchesCategory && matchesSearch
  })

  const visibleCourses = sort
    ? filteredCourses.toSorted((a, b) => {
        const direction = sort.direction === 'asc' ? 1 : -1

        switch (sort.field) {
          case 'seats':
            return (a.seats - b.seats) * direction

          case 'title':
            return a.title.localeCompare(b.title) * direction
        }
      })
    : filteredCourses

  const totalSeats = filteredCourses.reduce(
    (sum, course) => sum + course.seats,
    0,
  )

  const handleSort = (field: CourseSortField) => {
    setSort((previous) => {
      if (!previous || previous.field !== field) {
        return { field, direction: 'asc' }
      }

      if (previous.direction === 'asc') {
        return { field, direction: 'desc' }
      }

      return null
    })
  }

  const resetFilters = () => {
    setCategory('')
    setSearch('')
  }

  const resetAll = () => {
    resetFilters()
    setSort(null)
  }

  return {
    category,
    search,
    sort,
    visibleCourses,
    totalSeats,
    setCategory,
    setSearch,
    handleSort,
    resetFilters,
    resetAll,
  }
}

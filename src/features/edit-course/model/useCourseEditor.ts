import { useState } from 'react'
import type { Course } from '@/entities/course'
import type { CourseDraft } from './course-form'

const createDraft = (course: Course): CourseDraft => ({
  title: course.title,
  category: course.category,
  seats: String(course.seats),
})

export const useCourseEditor = (courses: Course[]) => {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null)

  const [draft, setDraft] = useState<CourseDraft | null>(null)

  const [pendingCourseId, setPendingCourseId] = useState<string | null>(null)

  const selectedCourse = courses.find(
    (course) => course.id === selectedCourseId,
  )

  const isDirty = Boolean(
    selectedCourse &&
    draft &&
    (draft.title !== selectedCourse.title ||
      draft.category !== selectedCourse.category ||
      draft.seats !== String(selectedCourse.seats)),
  )

  const openCourse = (course: Course) => {
    setSelectedCourseId(course.id)
    setDraft(createDraft(course))
    setPendingCourseId(null)
  }

  const selectCourse = (course: Course) => {
    if (course.id === selectedCourseId) return

    if (isDirty) {
      setPendingCourseId(course.id)
      return
    }

    openCourse(course)
  }

  const confirmCourseChange = () => {
    const nextCourse = courses.find((course) => course.id === pendingCourseId)

    if (nextCourse) {
      openCourse(nextCourse)
    }
  }

  const cancelCourseChange = () => {
    setPendingCourseId(null)
  }

  const closeEditor = () => {
    setSelectedCourseId(null)
    setDraft(null)
    setPendingCourseId(null)
  }

  return {
    selectedCourseId,
    selectedCourse,
    draft,
    setDraft,
    isDirty,
    pendingCourseId,
    selectCourse,
    confirmCourseChange,
    cancelCourseChange,
    closeEditor,
  }
}

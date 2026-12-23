import { loadCourses, type Course } from '@/entities/course'

export function createLabCourses(limit: number): Course[] {
  const result = loadCourses('valid')

  if (!result.ok || result.data.length === 0) {
    return []
  }

  const source = result.data

  return Array.from({ length: limit }, (_, index) => {
    const course = source[index % source.length]

    return {
      ...course,
      id: `lab-${index + 1}`,
      title: `${course.title} · поток ${index + 1}`,
    }
  })
}

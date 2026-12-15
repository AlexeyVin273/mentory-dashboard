import { getFixture, type CourseSource } from './fixtures/fixtures'
import type { Course } from '../model/course'
import type { CourseDTO } from './courseDTO'
import { validateCourses } from './validateCourses'

export type LoadCourseResult =
  { ok: true; data: Course[] } | { ok: false; error: string }

export function loadCourses(source: CourseSource): LoadCourseResult {
  const fixture = getFixture(source)

  const validationResult = validateCourses(fixture)

  if (validationResult.ok) {
    return {
      ok: true,
      data: validationResult.data.map(toCourse),
    }
  }

  return {
    ok: false,
    error: `При загрузке данных произошла ошибка: ${validationResult.error.path} - ${validationResult.error.message}`,
  }
}

function toCourse(dto: CourseDTO): Course {
  return {
    id: dto.id,
    title: dto.title,
    category: dto.category,
    seats: dto.seats,
    available: dto.seats > 0,
    version: dto.version,
  }
}

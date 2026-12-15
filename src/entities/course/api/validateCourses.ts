import { isCategory, categories } from '../model/course'
import type { CourseDTO } from './courseDTO'

export type ValidationResult =
  | { ok: true; data: CourseDTO[] }
  | { ok: false; error: { path: string; message: string } }

export function validateCourses(value: unknown): ValidationResult {
  if (!Array.isArray(value)) {
    return {
      ok: false,
      error: {
        path: '$',
        message: 'Переданное значение не является массивом',
      },
    }
  }

  const items: unknown[] = value
  const validatedCourses: CourseDTO[] = []
  const seenIds = new Set<string>()

  for (const [index, courseDTO] of items.entries()) {
    if (
      typeof courseDTO !== 'object' ||
      courseDTO === null ||
      Array.isArray(courseDTO)
    ) {
      return {
        ok: false,
        error: {
          path: `[${index}]`,
          message: 'Ожидается объект курса, не null и не массив',
        },
      }
    }

    if (
      !('id' in courseDTO) ||
      typeof courseDTO.id !== 'string' ||
      courseDTO.id.trim() === ''
    ) {
      return {
        ok: false,
        error: {
          path: `[${index}].id`,
          message: 'id должен быть непустой строкой',
        },
      }
    }

    if (seenIds.has(courseDTO.id)) {
      return {
        ok: false,
        error: {
          path: `[${index}].id`,
          message: `Повторяющийся id: ${courseDTO.id}`,
        },
      }
    }

    seenIds.add(courseDTO.id)

    if (
      !('title' in courseDTO) ||
      typeof courseDTO.title !== 'string' ||
      courseDTO.title.trim() === ''
    ) {
      return {
        ok: false,
        error: {
          path: `[${index}].title`,
          message: 'title должен быть непустой строкой',
        },
      }
    }

    if (!('category' in courseDTO) || !isCategory(courseDTO.category)) {
      return {
        ok: false,
        error: {
          path: `[${index}].category`,
          message: `category может принимать только одно из следующих значений: ${categories.join(', ')}`,
        },
      }
    }

    if (
      !('seats' in courseDTO) ||
      typeof courseDTO.seats !== 'number' ||
      !Number.isInteger(courseDTO.seats) ||
      courseDTO.seats < 0
    ) {
      return {
        ok: false,
        error: {
          path: `[${index}].seats`,
          message: 'seats должен быть целым числом от нуля',
        },
      }
    }

    if (
      !('version' in courseDTO) ||
      typeof courseDTO.version !== 'number' ||
      !Number.isInteger(courseDTO.version) ||
      courseDTO.version <= 0
    ) {
      return {
        ok: false,
        error: {
          path: `[${index}].version`,
          message: 'version должен быть целым числом больше нуля',
        },
      }
    }

    validatedCourses.push({
      id: courseDTO.id,
      title: courseDTO.title,
      category: courseDTO.category,
      seats: courseDTO.seats,
      version: courseDTO.version,
    })
  }

  return {
    ok: true,
    data: validatedCourses,
  }
}

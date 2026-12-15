export const categories = ['frontend', 'fullstack', 'quality'] as const

export type CourseCategory = (typeof categories)[number]

export type Course = {
  id: string
  title: string
  category: CourseCategory
  seats: number
  version: number
  available: boolean
}

const categorySet: ReadonlySet<string> = new Set(categories)

export function isCategory(value: unknown): value is CourseCategory {
  return typeof value === 'string' && categorySet.has(value)
}

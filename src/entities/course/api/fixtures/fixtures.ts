import courses from './courses.json'
import emptyCourses from './empty.json'
import invalidCourses from './invalid-courses.json'
import duplicateCourses from './repeated-ids-courses.json'

const fixtures = {
  valid: courses,
  empty: emptyCourses,
  invalid: invalidCourses,
  duplicate: duplicateCourses,
}

export type CourseSource = keyof typeof fixtures

export function getFixture(source: CourseSource): unknown {
  return fixtures[source]
}

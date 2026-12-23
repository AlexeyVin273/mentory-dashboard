import { CourseCard, type Course } from '@/entities/course'

type SlowCourseCardProps = {
  course: Course
}

export function SlowCourseCard({ course }: SlowCourseCardProps) {
  let result = course.seats + 1

  for (let i = 1; i <= 5000; i++) {
    result = Math.sqrt(result + i)
  }

  return (
    <div style={{ display: 'contents' }} data-result={result}>
      <CourseCard course={course} />
    </div>
  )
}

import type { Course } from '../model/course'
import styles from './CourseCard.module.css'

type CourseCardProps = {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <div className={styles.courseCard}>
      <h3>{course.title}</h3>
      <p>Категория: {course.category}</p>
      <p>Свободных мест: {course.seats}</p>
    </div>
  )
}

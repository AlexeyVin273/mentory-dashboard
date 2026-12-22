import styles from './CourseSummary.module.css'

export type CourseSummaryProps = {
  totalCourses: number
  totalSeats: number
}

const CourseSummary = ({ totalCourses, totalSeats }: CourseSummaryProps) => {
  if (totalCourses === 0) {
    return <span className={styles.item}>Курсы не найдены</span>
  }

  return (
    <span className={styles.summary}>
      <span className={styles.item}>
        Найдено курсов
        <span className={styles.badge}>{totalCourses}</span>
      </span>
      {totalSeats > 0 ? (
        <span className={styles.item}>
          Свободных мест
          <span className={styles.badge}>{totalSeats}</span>
        </span>
      ) : (
        <span className={styles.item}>Свободных мест нет</span>
      )}
    </span>
  )
}

export default CourseSummary

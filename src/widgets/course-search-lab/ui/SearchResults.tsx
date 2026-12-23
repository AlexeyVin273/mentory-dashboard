import { memo } from 'react'
import { type Course } from '@/entities/course'
import { SlowCourseCard } from './SlowCourseCard'
import { Panel } from '@/shared/ui'
import styles from './SearchResults.module.css'

type SearchResultsProps = {
  courses: Course[]
  query: string
}

export const SearchResults = memo(function SearchResults({
  courses,
  query,
}: SearchResultsProps) {
  const normalized = query.trim().toLowerCase()

  const rows = courses.filter((course) =>
    course.title.toLowerCase().includes(normalized),
  )

  return (
    <Panel title={`Найдено курсов: ${rows.length}`}>
      <div className={styles.grid}>
        {rows.map((course) => (
          <SlowCourseCard key={course.id} course={course} />
        ))}
      </div>
    </Panel>
  )
})

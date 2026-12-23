import { useDeferredValue, useState, useMemo } from 'react'
import { Input, Panel, Select } from '@/shared/ui'
import { SearchResults } from './SearchResults'
import ExperimentResults from './ExperimentResults'
import { createLabCourses } from '../model/createLabCourses'
import styles from './CourseSearchLab.module.css'

export const CourseSearchLab = () => {
  const [limit, setLimit] = useState(2000)
  const [deferred, setDeferred] = useState(false)
  const [search, setSearch] = useState('')

  const courses = useMemo(() => createLabCourses(limit), [limit])

  const deferredSearch = useDeferredValue(deferred ? search : '')

  const query = deferred ? deferredSearch : search

  const isStale = search !== query

  if (!courses.length) {
    return <Panel title="Лаборатория поиска">Нет данных для эксперимента</Panel>
  }

  return (
    <div className={styles.lab}>
      <Panel title="Лаборатория поиска">
        <Select
          id="lab-limit"
          label="Количество курсов"
          value={String(limit)}
          placeholder="Выберите нагрузку"
          options={[
            { value: '2000', text: '2 000' },
            { value: '5000', text: '5 000' },
            { value: '20000', text: '20 000' },
            { value: '50000', text: '50 000' },
          ]}
          onChange={(event) => setLimit(Number(event.currentTarget.value))}
        />
        <p>
          <label>
            <input
              type="checkbox"
              checked={deferred}
              onChange={(event) => setDeferred(event.currentTarget.checked)}
            />
            Отложенный поиск
          </label>
        </p>

        <Input
          id="lab-search"
          type="search"
          label="Поиск по названию"
          placeholder="Введите название курса"
          value={search}
          onChange={(event) => setSearch(event.currentTarget.value)}
        />

        <p role="status">
          {isStale
            ? 'Показаны предыдущие результаты. Обновляем список...'
            : 'Результаты актуальны'}
        </p>
      </Panel>

      <ExperimentResults results={[]} />

      <SearchResults courses={courses} query={query} />
    </div>
  )
}

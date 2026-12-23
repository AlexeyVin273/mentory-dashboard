import {
  Profiler,
  useDeferredValue,
  useState,
  useMemo,
  type ProfilerOnRenderCallback,
  useRef,
} from 'react'
import { Button, Input, Panel, Select } from '@/shared/ui'
import { SearchResults } from './SearchResults'
import ExperimentResults, { type ExperimentResult } from './ExperimentResults'
import { createLabCourses } from '../model/createLabCourses'
import styles from './CourseSearchLab.module.css'

type Measurement = Omit<ExperimentResult, 'id' | 'observations'>

export const CourseSearchLab = () => {
  const [limit, setLimit] = useState(2000)
  const [deferred, setDeferred] = useState(false)
  const [search, setSearch] = useState('')
  const [lastMeasurement, setLastMeasurement] = useState<Measurement | null>(
    null,
  )
  const [results, setResults] = useState<ExperimentResult[]>([])

  const pendingQuery = useRef<string | null>(null)

  const courses = useMemo(() => createLabCourses(limit), [limit])

  const deferredSearch = useDeferredValue(deferred ? search : '')

  const query = deferred ? deferredSearch : search

  const isStale = search !== query

  if (!courses.length) {
    return <Panel title="Лаборатория поиска">Нет данных для эксперимента</Panel>
  }

  const handleSearchChange = (value: string) => {
    pendingQuery.current = value !== query ? value : null

    setLastMeasurement(null)
    setSearch(value)
  }

  const handleRender: ProfilerOnRenderCallback = (
    _id,
    phase,
    actualDuration,
  ) => {
    if (phase !== 'update' || isStale || pendingQuery.current !== query) {
      return
    }

    pendingQuery.current = null

    setLastMeasurement({
      mode: deferred ? 'deferred' : 'immediate',
      courseCount: courses.length,
      query,
      renderDurationMs: actualDuration,
    })
  }

  const handleAddResult = () => {
    if (!lastMeasurement || isStale) return

    setResults((prev) => [
      ...prev,
      {
        ...lastMeasurement,
        id: prev.length + 1,
        observations: '',
      },
    ])

    setLastMeasurement(null)
  }

  const resetMeasurement = () => {
    pendingQuery.current = null
    setLastMeasurement(null)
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
            { value: '10000', text: '10 000' },
          ]}
          onChange={(event) => {
            resetMeasurement()
            setLimit(Number(event.currentTarget.value))
          }}
        />
        <p>
          <label>
            <input
              type="checkbox"
              checked={deferred}
              onChange={(event) => {
                resetMeasurement()
                setDeferred(event.currentTarget.checked)
              }}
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
          onChange={(event) => handleSearchChange(event.currentTarget.value)}
        />

        <p role="status">
          {isStale
            ? 'Показаны предыдущие результаты. Обновляем список...'
            : 'Результаты актуальны'}
        </p>

        <div className={styles.measurement}>
          <span>
            Последний рендер:{' '}
            <strong>
              {lastMeasurement
                ? `${lastMeasurement.renderDurationMs.toFixed(2)} мс`
                : '—'}
            </strong>
          </span>

          <Button
            onClick={handleAddResult}
            disabled={!lastMeasurement || isStale}
          >
            Добавить результат
          </Button>
        </div>
      </Panel>

      <ExperimentResults results={results} />

      <Profiler id="SearchResults" onRender={handleRender}>
        <SearchResults courses={courses} query={query} />
      </Profiler>
    </div>
  )
}

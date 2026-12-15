import { useState, type ChangeEvent } from 'react'
import type { Course, CourseSource } from '@/entities/course'
import { Panel, Table, Select } from '@/shared/ui'
// import ControlledSearch from '../ControlledSearch/ControlledSearch'
import { loadCourses } from '@/entities/course'
import styles from './CourseDashboard.module.css'

const CourseDashboard = () => {
  const [fixture, setFixture] = useState<CourseSource>('valid')
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  // const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null)

  const loadedData = loadCourses(fixture)
  const courses: Course[] = loadedData.ok ? loadedData.data : []

  const categoryCourses = courses.filter(
    (course) => !category || course.category === category,
  )
  const filteredCourses = categoryCourses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()),
  )

  // const courseSelectHandler = (id: string) => {
  //   setSelectedCourseId(id)
  // }

  const resetFiltersHandler = () => {
    setCategory('')
    setSearch('')
  }

  const handleFixtureChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.currentTarget.value as CourseSource
    console.log(value)
    setFixture(value)
  }

  const columns = [
    {
      id: 'title',
      title: 'Название курса',
      render: (course: Course) => course.title,
    },
    {
      id: 'category',
      title: 'Категория',
      render: (course: Course) => course.category,
    },
    {
      id: 'seats',
      title: 'Свободных мест',
      render: (course: Course) => `${course.seats} мест`,
    },
    // {
    //   id: 'actions',
    //   title: 'Действия',
    //   render: (course: Course) => (
    //     <button
    //       type="button"
    //       className={styles.editButton}
    //       onClick={() => {
    //         // setEditingCourse(course)
    //       }}
    //     >
    //       Редактировать
    //     </button>
    //   )
    // }
  ]

  return (
    <div className={styles.catalog}>
      {/* {
        selectedCourseId && (
          <Panel title="Выбранный курс">
            <p className={styles.selectedCourse}>
              Выбран курс: {courses.find(course => course.id === selectedCourseId)?.title}
            </p>
          </Panel>
        )
      } */}

      <Panel title="Фильтры и поиск">
        <Select
          id="fixture-source"
          label="Источник данных"
          value={fixture}
          onChange={handleFixtureChange}
          placeholder="Выберите источник данных"
          options={[
            { value: 'valid', text: 'Корректные данные' },
            { value: 'empty', text: 'Пустой список' },
            { value: 'invalid', text: 'Некорректные данные' },
            { value: 'duplicate', text: 'Дублирующиеся id' },
          ]}
        />
        <div className={styles.filtersContainer}>
          <Select
            id="course-category"
            label="Категория"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            placeholder="Выберите категорию"
            options={[
              { value: 'all', text: 'Все категории' },
              { value: 'frontend', text: 'Frontend' },
              { value: 'fullstack', text: 'Fullstack' },
              { value: 'quality', text: 'Quality' },
            ]}
          />

          {/* <ControlledSearch search={search} onSearchChange={setSearch} /> */}
          <button
            className={styles.resetButton}
            type="button"
            onClick={resetFiltersHandler}
          >
            Сбросить фильтры
          </button>
        </div>
      </Panel>

      <Panel title={`Найдено курсов: ${filteredCourses.length}`}>
        <Table
          rows={courses}
          getRowKey={(course) => course.id}
          columns={columns}
        />
      </Panel>
    </div>
  )
}

export default CourseDashboard

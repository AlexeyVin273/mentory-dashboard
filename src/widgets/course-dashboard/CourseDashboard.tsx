import { useState, type ChangeEvent } from 'react'
import type { Course, CourseSource } from '@/entities/course'
import { Panel, Table, Select, Modal } from '@/shared/ui'
import { EditCourseForm } from '@/features/edit-course'
// import ControlledSearch from '../ControlledSearch/ControlledSearch'
import { loadCourses } from '@/entities/course'
import styles from './CourseDashboard.module.css'

const CourseDashboard = () => {
  const [fixture, setFixture] = useState<CourseSource>('valid')
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const [pendingFixture, setPendingFixture] = useState<CourseSource | null>(
    null,
  )
  // const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null)
  const [editingCourse, setEditingCourse] = useState<Course | null>(null)
  const [showEditForm, setShowEditForm] = useState(false)
  const [loadedData, setLoadedData] = useState(() => loadCourses(fixture))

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
    setPendingFixture(value)
    // setFixture(value)
  }

  const handleFixtureConfirmed = () => {
    if (pendingFixture === null) return

    setFixture(pendingFixture)
    setLoadedData(loadCourses(pendingFixture))
    setPendingFixture(null)
  }

  const handleEdit = (course: Course) => {
    setEditingCourse(course)
    setShowEditForm(true)
  }

  const handleCourseSave = (updatedCourse: Course) => {
    setLoadedData((previous) => {
      if (!previous.ok) {
        return previous
      }

      const updatedCourses = previous.data.map((course) =>
        course.id === updatedCourse.id
          ? { ...updatedCourse, version: course.version + 1 }
          : course,
      )

      return {
        ...previous,
        data: updatedCourses,
      }
    })

    setShowEditForm(false)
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
    {
      id: 'actions',
      title: 'Действия',
      render: (course: Course) => (
        <button
          type="button"
          className={styles.editButton}
          onClick={() => {
            handleEdit(course)
          }}
        >
          Редактировать
        </button>
      ),
    },
  ]

  return (
    <>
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
        {loadedData.ok && (
          <Panel title={`Найдено курсов: ${filteredCourses.length}`}>
            <Table
              rows={loadedData.data}
              getRowKey={(course) => course.id}
              columns={columns}
            />
          </Panel>
        )}
        {!loadedData.ok && (
          <Panel title="Ошибка при загрузке данных">
            <p className={styles.errorMessage}>{loadedData.error}</p>
          </Panel>
        )}
      </div>
      <Modal
        id="change-confirmation"
        open={pendingFixture !== null}
        title="Вы уверены что хотите сменить источник данных?"
        onRequestClose={() => setPendingFixture(null)}
        actions={
          <>
            <button type="button" onClick={() => setPendingFixture(null)}>
              Отмена
            </button>
            <button type="button" onClick={handleFixtureConfirmed}>
              Подтвердить
            </button>
          </>
        }
      >
        <div className={styles.confirmation}>
          <p>При смене источника данных изменения будут потеряны!</p>
        </div>
      </Modal>
      {editingCourse && (
        <EditCourseForm
          course={editingCourse}
          show={showEditForm}
          onSave={handleCourseSave}
          onReset={() => setShowEditForm(false)}
        />
      )}
    </>
  )
}

export default CourseDashboard

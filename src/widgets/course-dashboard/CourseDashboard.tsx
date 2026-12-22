import { useState, type ChangeEvent } from 'react'
import type { Course, CourseSource } from '@/entities/course'
import type { SortConfig, TableColumn } from '@/shared/ui'
import { Button, Panel, Table, Select, Modal, Input } from '@/shared/ui'
import { EditCourseForm, useCourseEditor } from '@/features/edit-course'
import CourseSummary from './CourseSummary'
import { loadCourses } from '@/entities/course'
import styles from './CourseDashboard.module.css'

type CourseSortField = 'title' | 'seats'
type CourseSort = SortConfig<CourseSortField>

const CourseDashboard = () => {
  const [fixture, setFixture] = useState<CourseSource>('valid')
  const [hasChanges, setHasChanges] = useState(false)
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const [pendingFixture, setPendingFixture] = useState<CourseSource | null>(
    null,
  )
  // const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null)
  const [loadedData, setLoadedData] = useState(() => loadCourses(fixture))
  const [sort, setSort] = useState<CourseSort | null>(null)

  const courses: Course[] = loadedData.ok ? loadedData.data : []

  const editor = useCourseEditor(courses)

  const categoryCourses = courses.filter(
    (course) => !category || course.category === category,
  )

  const filteredCourses = categoryCourses.filter((course) =>
    course.title.toLowerCase().includes(search.trim().toLowerCase()),
  )

  const sortedCourses = filteredCourses.toSorted((a: Course, b: Course) => {
    if (!sort) return 0

    switch (sort.field) {
      case 'seats':
        return sort.direction === 'asc' ? a.seats - b.seats : b.seats - a.seats
      case 'title':
        return sort.direction === 'asc'
          ? a.title.localeCompare(b.title)
          : b.title.localeCompare(a.title)
      default:
        return 0
    }
  })

  const isSelectedCourseHidden =
    editor.selectedCourseId !== null &&
    !filteredCourses.some((course) => course.id === editor.selectedCourseId)

  const totalSeats = filteredCourses.reduce(
    (summ, course) => summ + course.seats,
    0,
  )

  // const courseSelectHandler = (id: string) => {
  //   setSelectedCourseId(id)
  // }

  const resetFiltersHandler = () => {
    setCategory('')
    setSearch('')
  }

  const changeFixture = (source: CourseSource) => {
    setFixture(source)
    setLoadedData(loadCourses(source))
    setPendingFixture(null)
    setHasChanges(false)
    resetFiltersHandler()
    setSort(null)
    editor.closeEditor()
  }

  const handleFixtureChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.currentTarget.value as CourseSource

    if (hasChanges || editor.isDirty) {
      setPendingFixture(value)
      return
    }

    changeFixture(value)
  }

  const handleFixtureConfirmed = () => {
    if (pendingFixture === null) return

    changeFixture(pendingFixture)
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

    editor.closeEditor()
    setHasChanges(true)
  }

  const handleSort = (field: CourseSortField) => {
    if (sort && sort.field === field && sort.direction === 'desc') {
      setSort(null)

      return
    }

    if (sort && sort.field === field) {
      setSort({
        field: field,
        direction: sort.direction === 'asc' ? 'desc' : 'asc',
      })

      return
    }

    setSort({
      field,
      direction: 'asc',
    })
  }

  const columns: TableColumn<Course, CourseSortField>[] = [
    {
      id: 'title',
      title: 'Название курса',
      minWidth: '10rem',
      sortable: true,
      render: (course: Course) => course.title,
    },
    {
      id: 'version',
      title: 'Версия',
      minWidth: '4rem',
      render: (course: Course) => course.version,
    },
    {
      id: 'category',
      title: 'Категория',
      minWidth: '5.5rem',
      render: (course: Course) => course.category,
    },
    {
      id: 'seats',
      title: 'Свободных мест',
      minWidth: '9.5rem',
      sortable: true,
      render: (course: Course) => `${course.seats} мест`,
    },
    {
      id: 'actions',
      title: 'Действия',
      minWidth: '8rem',
      render: (course: Course) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => editor.selectCourse(course)}
        >
          Редактировать
        </Button>
      ),
    },
  ]

  const emptySearchResults = (
    <strong>Попробуйте изменить параметры поиска или сбросить фильтры.</strong>
  )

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
        {editor.selectedCourse && editor.draft && (
          <EditCourseForm
            key={editor.selectedCourse.id}
            course={editor.selectedCourse}
            draft={editor.draft}
            isHidden={isSelectedCourseHidden}
            onChange={editor.setDraft}
            onSave={handleCourseSave}
            onReset={editor.closeEditor}
          />
        )}

        <Panel title="Каталог курсов">
          <div className={styles.controls}>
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
                  { value: '', text: 'Все категории' },
                  { value: 'frontend', text: 'Frontend' },
                  { value: 'fullstack', text: 'Fullstack' },
                  { value: 'quality', text: 'Quality' },
                ]}
              />
              <Input
                id="course-search"
                type="search"
                label="Поиск"
                placeholder="Название курса"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <Button variant="outline" onClick={resetFiltersHandler}>
                Сбросить фильтры
              </Button>
            </div>
          </div>
          <p className={styles.notice}>
            Все изменения хранятся в памяти приложения и сбрасываются при
            перезагрузке страницы.
          </p>
        </Panel>
        {loadedData.ok && courses.length > 0 && (
          <Panel
            title={
              <CourseSummary
                totalCourses={filteredCourses.length}
                totalSeats={totalSeats}
              />
            }
          >
            <Table
              rows={sortedCourses}
              getRowKey={(course) => course.id}
              columns={columns}
              sort={sort}
              onSort={handleSort}
              emptyState={emptySearchResults}
              selectedRowKey={editor.selectedCourseId}
              onRowSelect={editor.selectCourse}
            />
          </Panel>
        )}
        {loadedData.ok && courses.length === 0 && (
          <Panel title="Нет доступных курсов ">
            <p>
              В выбранном источнике данных нет курсов.
              <br />
              Попробуйте выбрать другой источник.
            </p>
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
            <Button variant="secondary" onClick={() => setPendingFixture(null)}>
              Отмена
            </Button>
            <Button variant="danger" onClick={handleFixtureConfirmed}>
              Подтвердить
            </Button>
          </>
        }
      >
        <div className={styles.confirmation}>
          <p>При смене источника данных изменения будут потеряны!</p>
        </div>
      </Modal>
      <Modal
        id="course-change-confirmation"
        open={editor.pendingCourseId !== null}
        title="Сменить выбранный курс?"
        onRequestClose={editor.cancelCourseChange}
        actions={
          <>
            <Button variant="secondary" onClick={editor.cancelCourseChange}>
              Остаться
            </Button>

            <Button variant="danger" onClick={editor.confirmCourseChange}>
              Сменить курс
            </Button>
          </>
        }
      >
        <div className={styles.confirmation}>
          <p>
            У вас есть несохранённые изменения. При переходе к другому курсу они
            будут потеряны.
          </p>
        </div>
      </Modal>
    </>
  )
}

export default CourseDashboard

import { useLayoutEffect, useRef, useState, type ChangeEvent } from 'react'
import type { Course, CourseSource } from '@/entities/course'
import { loadCourses } from '@/entities/course'
import type { TableColumn } from '@/shared/ui'
import { Button, Panel, Table, Select, Modal } from '@/shared/ui'
import {
  EditCourseForm,
  useCourseEditor,
  type CourseUpdate,
} from '@/features/edit-course'
import {
  CourseFilters,
  useCourseFilters,
  type CourseSortField,
} from '@/features/filter-courses'
import CourseSummary from './CourseSummary'
import styles from './CourseDashboard.module.css'

const CourseDashboard = () => {
  const [fixture, setFixture] = useState<CourseSource>('valid')
  const [hasChanges, setHasChanges] = useState(false)

  const [pendingFixture, setPendingFixture] = useState<CourseSource | null>(
    null,
  )

  const [loadedData, setLoadedData] = useState(() => loadCourses(fixture))

  const courses: Course[] = loadedData.ok ? loadedData.data : []

  const editor = useCourseEditor(courses)
  const filters = useCourseFilters(courses)
  const catalogRef = useRef<HTMLDivElement>(null)
  const returnFocusId = useRef<string | null>(null)

  const closeEditor = () => {
    returnFocusId.current = editor.selectedCourseId
    editor.closeEditor()
  }

  useLayoutEffect(() => {
    const id = returnFocusId.current
    const catalog = catalogRef.current
    if (id === null || !catalog) return

    returnFocusId.current = null

    const target =
      catalog.querySelector<HTMLButtonElement>(
        `button[data-edit-course="${id}"]`,
      ) ?? catalog.querySelector<HTMLInputElement>('input[type="search"]')
    target?.focus()
  }, [editor.selectedCourseId])

  const isSelectedCourseHidden =
    editor.selectedCourseId !== null &&
    !filters.visibleCourses.some(
      (course) => course.id === editor.selectedCourseId,
    )

  const handleCourseSelect = (course: Course) => {
    if (course.id === editor.selectedCourseId) {
      catalogRef.current
        ?.querySelector<HTMLInputElement>('input[name="title"]')
        ?.focus()
      return
    }

    editor.selectCourse(course)
  }

  const changeFixture = (source: CourseSource) => {
    setFixture(source)
    setLoadedData(loadCourses(source))
    setPendingFixture(null)
    setHasChanges(false)

    filters.resetAll()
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

  const handleCourseSave = (updatedCourse: CourseUpdate) => {
    const selectedId = editor.selectedCourseId

    if (selectedId === null) return

    setLoadedData((previous) => {
      if (!previous.ok) {
        return previous
      }

      const updatedCourses = previous.data.map((course) =>
        course.id === selectedId
          ? {
              ...course,
              ...updatedCourse,
              available: updatedCourse.seats > 0,
              version: course.version + 1,
            }
          : course,
      )

      return {
        ...previous,
        data: updatedCourses,
      }
    })

    closeEditor()
    setHasChanges(true)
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
          data-edit-course={course.id}
          onClick={() => handleCourseSelect(course)}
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
      <div className={styles.catalog} ref={catalogRef}>
        {editor.selectedCourse && editor.draft && (
          <EditCourseForm
            key={editor.selectedCourse.id}
            course={editor.selectedCourse}
            draft={editor.draft}
            isHidden={isSelectedCourseHidden}
            onChange={editor.setDraft}
            onSave={handleCourseSave}
            onReset={closeEditor}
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
            <CourseFilters
              category={filters.category}
              search={filters.search}
              onCategoryChange={filters.setCategory}
              onSearchChange={filters.setSearch}
              onReset={filters.resetFilters}
            />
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
                totalCourses={filters.visibleCourses.length}
                totalSeats={filters.totalSeats}
              />
            }
          >
            <Table
              ariaLabel="Список курсов"
              rows={filters.visibleCourses}
              getRowKey={(course) => course.id}
              columns={columns}
              sort={filters.sort}
              onSort={filters.handleSort}
              emptyState={emptySearchResults}
              selectedRowKey={editor.selectedCourseId}
              onRowSelect={handleCourseSelect}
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

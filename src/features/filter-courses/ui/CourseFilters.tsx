import { Button, Input, Select } from '@/shared/ui'
import type { CourseFiltersProps } from './CourseFilters.types'
import styles from './CourseFilters.module.css'

export const CourseFilters = ({
  category,
  search,
  onCategoryChange,
  onSearchChange,
  onReset,
}: CourseFiltersProps) => {
  return (
    <div className={styles.filtersContainer}>
      <Select
        id="course-category"
        label="Категория"
        value={category}
        onChange={(event) => onCategoryChange(event.target.value)}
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
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <Button variant="outline" onClick={onReset}>
        Сбросить фильтры
      </Button>
    </div>
  )
}

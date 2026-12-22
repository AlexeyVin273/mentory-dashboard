export type CourseFiltersProps = {
  category: string
  search: string
  onCategoryChange: (value: string) => void
  onSearchChange: (value: string) => void
  onReset: () => void
}

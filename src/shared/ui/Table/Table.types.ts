import type { CSSProperties, Key, ReactNode } from 'react'

export type SortDirection = 'asc' | 'desc'

export type SortConfig<T extends string> = {
  field: T
  direction: SortDirection
}

export type TableColumn<T, TSortField extends string = never> = {
  title: string
  minWidth?: CSSProperties['minWidth']
  render: (row: T) => ReactNode
} & ({ id: TSortField; sortable: true } | { id: string; sortable?: false })

export type TableProps<T, TSortField extends string = never> = {
  ariaLabel: string
  rows: T[]
  getRowKey: (row: T) => Key
  columns: TableColumn<T, TSortField>[]
  sort?: SortConfig<TSortField> | null
  onSort?: (field: TSortField) => void
  emptyState?: ReactNode
  selectedRowKey?: Key | null
  onRowSelect?: (row: T) => void
}

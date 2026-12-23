import type { ReactNode } from 'react'
import type { TableColumn, TableProps } from './Table.types'
import styles from './Table.module.css'
import { Button } from '../Button/Button'
import SortIcon from '@/shared/assets/icons/sort.svg?react'
import SortAscIcon from '@/shared/assets/icons/sort-asc.svg?react'
import SortDescIcon from '@/shared/assets/icons/sort-desc.svg?react'

export const Table = <T, TSortField extends string = never>(
  props: TableProps<T, TSortField>,
) => {
  const {
    ariaLabel,
    rows,
    getRowKey,
    columns,
    sort,
    onSort,
    emptyState,
    selectedRowKey,
    onRowSelect,
  } = props

  const getSortIcon = (field: TSortField): ReactNode => {
    if (!sort || sort.field !== field) return <SortIcon />

    return sort.direction === 'desc' ? <SortDescIcon /> : <SortAscIcon />
  }

  const getAriaSort = (
    column: TableColumn<T, TSortField>,
  ): 'ascending' | 'descending' | undefined => {
    if (!column.sortable || !sort || sort.field !== column.id) return undefined

    return sort.direction === 'asc' ? 'ascending' : 'descending'
  }

  return (
    <div
      className={styles.tableScroll}
      role="region"
      aria-label={ariaLabel}
      tabIndex={0}
    >
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.id}
                scope="col"
                style={{ minWidth: column.minWidth }}
                aria-sort={getAriaSort(column)}
              >
                {column.sortable ? (
                  <Button
                    variant="ghost"
                    icon={getSortIcon(column.id)}
                    iconPosition="right"
                    size="sm"
                    onClick={() => onSort?.(column.id)}
                  >
                    {column.title}
                  </Button>
                ) : (
                  column.title
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length > 0 ? (
            rows.map((row) => (
              <tr
                key={getRowKey(row)}
                className={styles.row}
                data-selectable={onRowSelect ? true : undefined}
                data-selected={selectedRowKey === getRowKey(row)}
                onClick={(event) => {
                  if (
                    event.target instanceof Element &&
                    event.target.closest('button, a, input, select, textarea')
                  ) {
                    return
                  }

                  onRowSelect?.(row)
                }}
              >
                {columns.map((column) => (
                  <td key={column.id}>{column.render(row)}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className={styles.emptyState}>
                <div className={styles.emptyContent}>
                  {emptyState ?? (
                    <>
                      <span className={styles.emptyIcon} aria-hidden="true">
                        ≡
                      </span>
                      <strong>Пока нет данных</strong>
                      <span>
                        Здесь появятся записи, когда список будет заполнен.
                      </span>
                    </>
                  )}
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

import type { Key, ReactNode } from 'react'
import styles from './Table.module.css'

export type TableProps<T> = {
  rows: T[]
  getRowKey: (row: T) => Key
  columns: {
    id: string
    title: string
    render: (row: T) => ReactNode
  }[]
}

export const Table = <T,>(props: TableProps<T>) => {
  const { rows, getRowKey, columns } = props

  return (
    <div className={styles.tableScroll}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.id} scope="col">
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length > 0 ? (
            rows.map((row) => (
              <tr key={getRowKey(row)} className={styles.row}>
                {columns.map((column) => (
                  <td key={column.id}>{column.render(row)}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className={styles.emptyState}>
                <div className={styles.emptyContent}>
                  <span className={styles.emptyIcon} aria-hidden="true">
                    ≡
                  </span>
                  <strong>Пока нет данных</strong>
                  <span>
                    Здесь появятся записи, когда список будет заполнен.
                  </span>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

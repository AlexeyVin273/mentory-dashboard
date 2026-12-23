import { Panel, Table, type TableColumn } from '@/shared/ui'
import styles from './ExperimentResults.module.css'

export type ExperimentResult = {
  id: number
  mode: 'immediate' | 'deferred'
  courseCount: number
  query: string
  renderDurationMs: number
}

const ExperimentResults = ({ results }: { results: ExperimentResult[] }) => {
  const columns: TableColumn<ExperimentResult>[] = [
    {
      id: 'experiment-id',
      title: 'id',
      minWidth: '3rem',
      render: (item: ExperimentResult) => item.id,
    },
    {
      id: 'experiment-mode',
      title: 'Режим',
      minWidth: '5.5rem',
      render: (item: ExperimentResult) => item.mode,
    },
    {
      id: 'experiment-count',
      title: 'Размер выборки',
      minWidth: '5.5rem',
      render: (item: ExperimentResult) => item.courseCount,
    },
    {
      id: 'experiment-query',
      title: 'Запрос',
      minWidth: '6rem',
      render: (item: ExperimentResult) => item.query.trim() || 'Все курсы',
    },
    {
      id: 'experiment-duration',
      title: 'Длительность рендера',
      minWidth: '6rem',
      render: (item: ExperimentResult) => item.renderDurationMs.toFixed(3),
    },
  ]

  const resultsEmptyState = <b>Результатов пока нет</b>

  return (
    <Panel title="Результаты эксперимента">
      <details className={styles.details}>
        <summary>
          <span className={styles.show}>Показать</span>
          <span className={styles.hide}>Скрыть</span>
        </summary>

        <Table
          ariaLabel="Результаты эксперимента"
          rows={results}
          getRowKey={(row: ExperimentResult) => row.id}
          columns={columns}
          emptyState={resultsEmptyState}
        />
      </details>
    </Panel>
  )
}

export default ExperimentResults

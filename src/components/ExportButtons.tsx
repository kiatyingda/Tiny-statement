import { type Transaction } from '../types'
import { exportToCsv } from '../lib/csvExport'
import { exportToXlsx } from '../lib/xlsxExport'

interface Props {
  transactions: Transaction[]
  baseName: string
}

export function ExportButtons({ transactions, baseName }: Props) {
  const stem = baseName.replace(/\.[^.]+$/, '')

  return (
    <div className="export-buttons">
      <button
        className="btn btn-secondary"
        onClick={() => exportToCsv(transactions, `${stem}-transactions.csv`)}
        disabled={transactions.length === 0}
      >
        Export CSV
      </button>
      <button
        className="btn btn-primary"
        onClick={() => exportToXlsx(transactions, `${stem}-transactions.xlsx`)}
        disabled={transactions.length === 0}
      >
        Export XLSX
      </button>
    </div>
  )
}

import Papa from 'papaparse'
import { type Transaction } from '../types'

export function exportToCsv(transactions: Transaction[], filename = 'transactions.csv') {
  const rows = transactions.map(({ id: _id, confidence, ...rest }) => ({
    ...rest,
    confidence,
  }))
  const csv = Papa.unparse(rows, { header: true })
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  triggerDownload(blob, filename)
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

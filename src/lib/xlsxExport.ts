import * as XLSX from 'xlsx'
import { type Transaction } from '../types'

export function exportToXlsx(transactions: Transaction[], filename = 'transactions.xlsx') {
  const rows = transactions.map(({ id: _id, ...rest }) => ({
    Date: rest.date,
    Description: rest.description,
    'Money Out': rest.moneyOut,
    'Money In': rest.moneyIn,
    Amount: rest.amount,
    Balance: rest.balance,
    Confidence: rest.confidence,
    Notes: rest.notes,
  }))

  const ws = XLSX.utils.json_to_sheet(rows)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Transactions')

  // Auto-width columns
  const colWidths = Object.keys(rows[0] ?? {}).map((key) => ({
    wch: Math.max(key.length, ...rows.map((r) => String(r[key as keyof typeof r] ?? '').length)),
  }))
  ws['!cols'] = colWidths

  XLSX.writeFile(wb, filename)
}

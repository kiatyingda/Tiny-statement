import { useState, useCallback } from 'react'
import { type Transaction, type Confidence } from '../types'
import { ConfidenceBadge } from './ConfidenceBadge'

type EditableField = Exclude<keyof Transaction, 'id' | 'confidence'>

interface Props {
  transactions: Transaction[]
  onChange: (updated: Transaction[]) => void
}

const COLUMNS: { key: keyof Transaction; label: string; width: string }[] = [
  { key: 'date', label: 'Date', width: '110px' },
  { key: 'description', label: 'Description', width: '220px' },
  { key: 'moneyOut', label: 'Money Out', width: '100px' },
  { key: 'moneyIn', label: 'Money In', width: '100px' },
  { key: 'amount', label: 'Amount', width: '100px' },
  { key: 'balance', label: 'Balance', width: '100px' },
  { key: 'confidence', label: 'Confidence', width: '110px' },
  { key: 'notes', label: 'Notes', width: '160px' },
]

const CONFIDENCE_OPTIONS: Confidence[] = ['High', 'Medium', 'Low']

function EditableCell({
  value,
  field,
  txnId,
  onCommit,
}: {
  value: string
  field: EditableField
  txnId: string
  onCommit: (id: string, field: EditableField, value: string) => void
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)

  const commit = useCallback(() => {
    setEditing(false)
    onCommit(txnId, field, draft)
  }, [draft, field, onCommit, txnId])

  if (!editing) {
    return (
      <td
        className="cell-editable"
        onClick={() => { setDraft(value); setEditing(true) }}
        title="Click to edit"
      >
        {value || <span className="cell-empty">—</span>}
      </td>
    )
  }

  return (
    <td className="cell-editing">
      <input
        autoFocus
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') setEditing(false) }}
        className="cell-input"
      />
    </td>
  )
}

export function ReviewTable({ transactions, onChange }: Props) {
  const handleCellCommit = useCallback(
    (id: string, field: EditableField, value: string) => {
      onChange(transactions.map((t) => (t.id === id ? { ...t, [field]: value } : t)))
    },
    [transactions, onChange]
  )

  const handleConfidenceChange = useCallback(
    (id: string, value: Confidence) => {
      onChange(transactions.map((t) => (t.id === id ? { ...t, confidence: value } : t)))
    },
    [transactions, onChange]
  )

  const handleDelete = useCallback(
    (id: string) => {
      onChange(transactions.filter((t) => t.id !== id))
    },
    [transactions, onChange]
  )

  const handleAddRow = useCallback(() => {
    const newRow: Transaction = {
      id: `txn-manual-${Date.now()}`,
      date: '',
      description: '',
      moneyOut: '',
      moneyIn: '',
      amount: '',
      balance: '',
      confidence: 'Low',
      notes: '',
    }
    onChange([...transactions, newRow])
  }, [transactions, onChange])

  if (transactions.length === 0) {
    return (
      <div className="table-empty">
        <p>No transactions detected.</p>
        <p className="table-empty-sub">You can add rows manually or check the extracted text on the left.</p>
        <button className="btn btn-secondary" onClick={handleAddRow}>Add Row</button>
      </div>
    )
  }

  return (
    <div className="review-table-wrapper">
      <div className="table-scroll">
        <table className="review-table">
          <thead>
            <tr>
              {COLUMNS.map((col) => (
                <th key={col.key} style={{ minWidth: col.width }}>
                  {col.label}
                </th>
              ))}
              <th style={{ minWidth: '40px' }} />
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn) => (
              <tr
                key={txn.id}
                className={`row-confidence-${txn.confidence.toLowerCase()}`}
              >
                {COLUMNS.map((col) => {
                  if (col.key === 'confidence') {
                    return (
                      <td key={col.key} className="cell-confidence">
                        <select
                          value={txn.confidence}
                          onChange={(e) => handleConfidenceChange(txn.id, e.target.value as Confidence)}
                          className="confidence-select"
                        >
                          {CONFIDENCE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                        <ConfidenceBadge value={txn.confidence} />
                      </td>
                    )
                  }
                  return (
                    <EditableCell
                      key={col.key}
                      value={txn[col.key] as string}
                      field={col.key as EditableField}
                      txnId={txn.id}
                      onCommit={handleCellCommit}
                    />
                  )
                })}
                <td className="cell-delete">
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(txn.id)}
                    title="Delete row"
                    aria-label="Delete row"
                  >
                    &times;
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="table-footer">
        <button className="btn btn-ghost" onClick={handleAddRow}>+ Add Row</button>
        <span className="table-count">{transactions.length} row{transactions.length !== 1 ? 's' : ''}</span>
      </div>
    </div>
  )
}

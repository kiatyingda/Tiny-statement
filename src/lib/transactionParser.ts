import { type Transaction, type Confidence } from '../types'

// Matches common date formats
const DATE_PATTERNS = [
  /\b(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})\b/,             // DD/MM/YYYY or MM/DD/YYYY
  /\b(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})\b/,               // YYYY-MM-DD
  /\b(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{2,4})\b/i,  // DD MMM YYYY
  /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2})[,\s]+(\d{2,4})\b/i,  // MMM DD YYYY
]

// Matches currency amounts: optional $, optional -, digits with commas/decimals
const AMOUNT_PATTERN = /(-?\$?[\d,]+\.?\d{0,2}|-?\$?[\d]+)/g

function extractDate(line: string): string {
  for (const pattern of DATE_PATTERNS) {
    const m = line.match(pattern)
    if (m) return m[0]
  }
  return ''
}

function extractAmounts(line: string): string[] {
  const raw = line.replace(/[^\d.,\-\$\s]/g, ' ')
  const matches = raw.match(AMOUNT_PATTERN) ?? []
  return matches
    .map((s) => s.replace(/,/g, '').replace(/\$/, '').trim())
    .filter((s) => s.length > 0 && !isNaN(parseFloat(s)))
}

function cleanDescription(line: string): string {
  // Remove leading date tokens and trailing number tokens
  return line
    .replace(DATE_PATTERNS[0], '')
    .replace(DATE_PATTERNS[1], '')
    .replace(DATE_PATTERNS[2], '')
    .replace(DATE_PATTERNS[3], '')
    .replace(AMOUNT_PATTERN, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

function assessConfidence(date: string, amounts: string[], descRaw: string): Confidence {
  if (!date) return 'Low'
  if (amounts.length === 0) return 'Low'
  if (descRaw.trim().length < 3) return 'Low'
  if (amounts.length >= 2) return 'High'
  return 'Medium'
}

function looksLikeTransaction(line: string): boolean {
  const hasDate = DATE_PATTERNS.some((p) => p.test(line))
  const hasAmount = AMOUNT_PATTERN.test(line)
  AMOUNT_PATTERN.lastIndex = 0  // reset global regex
  return hasDate && hasAmount && line.trim().length > 5
}

function assignAmounts(amounts: string[]): { moneyOut: string; moneyIn: string; amount: string; balance: string } {
  // Heuristic: if we have 3+ numbers, last is likely balance, second-last is amount
  // If number is negative, it's money out; positive could be either
  if (amounts.length === 0) {
    return { moneyOut: '', moneyIn: '', amount: '', balance: '' }
  }
  if (amounts.length === 1) {
    const val = parseFloat(amounts[0])
    if (val < 0) return { moneyOut: Math.abs(val).toFixed(2), moneyIn: '', amount: '', balance: '' }
    return { moneyOut: '', moneyIn: '', amount: amounts[0], balance: '' }
  }
  if (amounts.length === 2) {
    // Likely amount + balance
    return { moneyOut: '', moneyIn: '', amount: amounts[0], balance: amounts[1] }
  }
  // 3+: try to split debit/credit/balance
  const balance = amounts[amounts.length - 1]
  const amountVal = parseFloat(amounts[amounts.length - 2])
  if (amountVal < 0) {
    return { moneyOut: Math.abs(amountVal).toFixed(2), moneyIn: '', amount: '', balance }
  }
  // Check if there are separate debit and credit columns (4 amounts)
  if (amounts.length >= 4) {
    return {
      moneyOut: parseFloat(amounts[amounts.length - 3]) > 0 ? amounts[amounts.length - 3] : '',
      moneyIn: parseFloat(amounts[amounts.length - 2]) > 0 ? amounts[amounts.length - 2] : '',
      amount: '',
      balance,
    }
  }
  return { moneyOut: '', moneyIn: '', amount: amounts[amounts.length - 2], balance }
}

let idCounter = 0
function makeId() {
  return `txn-${++idCounter}-${Math.random().toString(36).slice(2, 7)}`
}

export function parseTransactions(rawText: string): Transaction[] {
  const lines = rawText.split(/\n|\r\n?/)
  const transactions: Transaction[] = []

  for (const line of lines) {
    if (!looksLikeTransaction(line)) continue

    const date = extractDate(line)
    const amounts = extractAmounts(line)
    const description = cleanDescription(line)
    const confidence = assessConfidence(date, amounts, description)
    const { moneyOut, moneyIn, amount, balance } = assignAmounts(amounts)

    transactions.push({
      id: makeId(),
      date,
      description,
      moneyOut,
      moneyIn,
      amount,
      balance,
      confidence,
      notes: '',
    })
  }

  return transactions
}

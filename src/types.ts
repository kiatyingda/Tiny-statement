export type Confidence = 'High' | 'Medium' | 'Low'

export interface Transaction {
  id: string
  date: string
  description: string
  moneyOut: string
  moneyIn: string
  amount: string
  balance: string
  confidence: Confidence
  notes: string
}

export type AppState =
  | { stage: 'upload' }
  | { stage: 'processing'; fileName: string; message: string; progress: number }
  | { stage: 'review'; fileName: string; fileType: 'pdf' | 'image'; fileUrl: string; rawText: string; transactions: Transaction[] }

export type FileType = 'pdf' | 'image'

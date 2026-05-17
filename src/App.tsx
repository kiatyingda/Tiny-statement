import { useState, useCallback } from 'react'
import { type AppState, type Transaction } from './types'
import { UploadArea } from './components/UploadArea'
import { PrivacyNotice } from './components/PrivacyNotice'
import { ProcessingState } from './components/ProcessingState'
import { ReviewTable } from './components/ReviewTable'
import { FilePreview } from './components/FilePreview'
import { ExportButtons } from './components/ExportButtons'
import { extractTextFromPdf } from './lib/pdfExtractor'
import { extractTextFromImage } from './lib/ocrExtractor'
import { parseTransactions } from './lib/transactionParser'

export function App() {
  const [state, setState] = useState<AppState>({ stage: 'upload' })

  const setProcessing = useCallback((fileName: string, message: string, progress = 0) => {
    setState({ stage: 'processing', fileName, message, progress })
  }, [])

  const handleFile = useCallback(async (file: File) => {
    const fileType = file.type === 'application/pdf' ? 'pdf' : 'image'
    const fileUrl = URL.createObjectURL(file)

    setProcessing(file.name, fileType === 'pdf' ? 'Reading PDF…' : 'Starting OCR…', 5)

    try {
      let rawText = ''

      if (fileType === 'pdf') {
        rawText = await extractTextFromPdf(file, (page, total) => {
          setProcessing(file.name, `Extracting page ${page} of ${total}…`, Math.round((page / total) * 80))
        })
      } else {
        rawText = await extractTextFromImage(file, (progress) => {
          setProcessing(file.name, `Running OCR… ${progress}%`, progress)
        })
      }

      setProcessing(file.name, 'Parsing transactions…', 90)
      const transactions = parseTransactions(rawText)

      setState({
        stage: 'review',
        fileName: file.name,
        fileType,
        fileUrl,
        rawText,
        transactions,
      })
    } catch (err) {
      console.error(err)
      setState({ stage: 'upload' })
      alert(`Failed to process file: ${err instanceof Error ? err.message : String(err)}`)
    }
  }, [setProcessing])

  const handleTransactionsChange = useCallback((updated: Transaction[]) => {
    if (state.stage !== 'review') return
    setState({ ...state, transactions: updated })
  }, [state])

  const handleReset = useCallback(() => {
    if (state.stage === 'review') URL.revokeObjectURL(state.fileUrl)
    setState({ stage: 'upload' })
  }, [state])

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <span className="logo">StatementClean</span>
          <span className="logo-tagline">PDF &amp; image to spreadsheet, locally</span>
        </div>
        {state.stage === 'review' && (
          <button className="btn btn-ghost header-reset" onClick={handleReset}>
            &#8592; Upload another
          </button>
        )}
      </header>

      {state.stage === 'upload' && (
        <main className="upload-screen">
          <PrivacyNotice />
          <UploadArea onFile={handleFile} />
          <div className="feature-list">
            <div className="feature">
              <span className="feature-icon">&#128196;</span>
              <span>PDF text extraction</span>
            </div>
            <div className="feature">
              <span className="feature-icon">&#128247;</span>
              <span>Image &amp; screenshot OCR</span>
            </div>
            <div className="feature">
              <span className="feature-icon">&#9999;&#65039;</span>
              <span>Editable transaction table</span>
            </div>
            <div className="feature">
              <span className="feature-icon">&#128190;</span>
              <span>Export CSV &amp; XLSX</span>
            </div>
          </div>
        </main>
      )}

      {state.stage === 'processing' && (
        <main className="processing-screen">
          <ProcessingState
            fileName={state.fileName}
            message={state.message}
            progress={state.progress}
          />
        </main>
      )}

      {state.stage === 'review' && (
        <main className="review-screen">
          <div className="review-toolbar">
            <div className="review-toolbar-left">
              <span className="review-filename">{state.fileName}</span>
              <span className="review-count">
                {state.transactions.length} transaction{state.transactions.length !== 1 ? 's' : ''} detected
              </span>
            </div>
            <ExportButtons transactions={state.transactions} baseName={state.fileName} />
          </div>
          <div className="review-panels">
            <div className="panel panel-left">
              <FilePreview
                fileType={state.fileType}
                fileUrl={state.fileUrl}
                rawText={state.rawText}
              />
            </div>
            <div className="panel panel-right">
              <div className="panel-header">
                <span>Transactions</span>
                <span className="panel-header-hint">Click any cell to edit</span>
              </div>
              <ReviewTable
                transactions={state.transactions}
                onChange={handleTransactionsChange}
              />
            </div>
          </div>
        </main>
      )}
    </div>
  )
}

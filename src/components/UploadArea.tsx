import { useRef, useState, useCallback } from 'react'

const ACCEPTED = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg']
const ACCEPTED_EXT = '.pdf,.png,.jpg,.jpeg'

interface Props {
  onFile: (file: File) => void
}

export function UploadArea({ onFile }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState('')

  const handleFile = useCallback((file: File) => {
    if (!ACCEPTED.includes(file.type)) {
      setError('Unsupported file type. Please upload a PDF, PNG, JPG, or JPEG.')
      return
    }
    setError('')
    onFile(file)
  }, [onFile])

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }, [handleFile])

  const onInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }, [handleFile])

  return (
    <div className="upload-wrapper">
      <div
        className={`upload-area ${dragging ? 'upload-area--dragging' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        aria-label="Upload bank statement"
      >
        <div className="upload-icon">&#128196;</div>
        <p className="upload-heading">Drop your bank statement here</p>
        <p className="upload-sub">or click to browse</p>
        <p className="upload-formats">PDF &bull; PNG &bull; JPG &bull; JPEG</p>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_EXT}
          style={{ display: 'none' }}
          onChange={onInputChange}
        />
      </div>
      {error && <p className="upload-error">{error}</p>}
    </div>
  )
}

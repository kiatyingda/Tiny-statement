interface Props {
  fileName: string
  message: string
  progress: number
}

export function ProcessingState({ fileName, message, progress }: Props) {
  return (
    <div className="processing-state">
      <div className="spinner" aria-label="Processing" />
      <p className="processing-file">{fileName}</p>
      <p className="processing-message">{message}</p>
      {progress > 0 && (
        <div className="progress-bar-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>
      )}
    </div>
  )
}

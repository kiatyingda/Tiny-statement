interface Props {
  fileType: 'pdf' | 'image'
  fileUrl: string
  rawText: string
}

export function FilePreview({ fileType, fileUrl, rawText }: Props) {
  return (
    <div className="file-preview">
      <div className="panel-header">
        <span>Original File</span>
      </div>
      <div className="file-preview-content">
        {fileType === 'image' ? (
          <img src={fileUrl} alt="Uploaded statement" className="preview-image" />
        ) : (
          <iframe
            src={fileUrl}
            title="PDF preview"
            className="preview-pdf"
          />
        )}
      </div>
      <div className="panel-header raw-text-header">
        <span>Extracted Text</span>
      </div>
      <pre className="raw-text">{rawText || 'No text extracted.'}</pre>
    </div>
  )
}

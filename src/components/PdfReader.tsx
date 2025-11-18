import { useState, useEffect } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import BackgroundCustomizer from './BackgroundCustomizer'
import type { BackgroundSettings } from '../App'
import 'react-pdf/dist/esm/Page/AnnotationLayer.css'
import 'react-pdf/dist/esm/Page/TextLayer.css'
import './PdfReader.css'

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`

interface PdfReaderProps {
  filePath: string
  onClose: () => void
  backgroundSettings: BackgroundSettings
  setBackgroundSettings: (settings: BackgroundSettings) => void
}

function PdfReader({
  filePath,
  onClose,
  backgroundSettings,
  setBackgroundSettings
}: PdfReaderProps) {
  const [numPages, setNumPages] = useState<number>(0)
  const [pageNumber, setPageNumber] = useState<number>(1)
  const [fileName, setFileName] = useState('')
  const [scale, setScale] = useState(1.0)

  useEffect(() => {
    setFileName(filePath.split('/').pop() || filePath.split('\\').pop() || 'Untitled')
  }, [filePath])

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages)
    setPageNumber(1)
  }

  const changePage = (offset: number) => {
    setPageNumber((prevPageNumber) => prevPageNumber + offset)
  }

  const previousPage = () => {
    changePage(-1)
  }

  const nextPage = () => {
    changePage(1)
  }

  const zoomIn = () => {
    setScale((prev) => Math.min(prev + 0.2, 3.0))
  }

  const zoomOut = () => {
    setScale((prev) => Math.max(prev - 0.2, 0.5))
  }

  const resetZoom = () => {
    setScale(1.0)
  }

  const getBackgroundStyle = () => {
    if (backgroundSettings.type === 'image' && backgroundSettings.imageUrl) {
      return {
        backgroundImage: `url(${backgroundSettings.imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }
    }
    return {
      backgroundColor: backgroundSettings.color || '#ffffff'
    }
  }

  return (
    <div className="pdf-reader">
      <div className="toolbar">
        <div className="toolbar-left">
          <button onClick={onClose}>← Back</button>
          <span className="toolbar-title">{fileName}</span>
        </div>
        <div className="toolbar-right">
          <BackgroundCustomizer
            backgroundSettings={backgroundSettings}
            setBackgroundSettings={setBackgroundSettings}
          />
          <div className="pdf-controls">
            <button onClick={zoomOut} disabled={scale <= 0.5}>
              🔍−
            </button>
            <button onClick={resetZoom}>
              {Math.round(scale * 100)}%
            </button>
            <button onClick={zoomIn} disabled={scale >= 3.0}>
              🔍+
            </button>
          </div>
          <div className="page-controls">
            <button onClick={previousPage} disabled={pageNumber <= 1}>
              ←
            </button>
            <span className="page-info">
              Page {pageNumber} of {numPages}
            </span>
            <button onClick={nextPage} disabled={pageNumber >= numPages}>
              →
            </button>
          </div>
        </div>
      </div>

      <div className="reader-container" style={getBackgroundStyle()}>
        <div className="reader-content pdf-content">
          <Document file={filePath} onLoadSuccess={onDocumentLoadSuccess}>
            <Page pageNumber={pageNumber} scale={scale} />
          </Document>
        </div>
      </div>
    </div>
  )
}

export default PdfReader

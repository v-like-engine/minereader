import { useEffect, useRef, useState } from 'react'
import ePub, { Book, Rendition } from 'epubjs'
import BackgroundCustomizer from './BackgroundCustomizer'
import type { BackgroundSettings } from '../App'
import './EpubReader.css'

const { ipcRenderer } = window.require('electron')

interface EpubReaderProps {
  filePath: string
  onClose: () => void
  backgroundSettings: BackgroundSettings
  setBackgroundSettings: (settings: BackgroundSettings) => void
}

function EpubReader({
  filePath,
  onClose,
  backgroundSettings,
  setBackgroundSettings
}: EpubReaderProps) {
  const viewerRef = useRef<HTMLDivElement>(null)
  const bookRef = useRef<Book | null>(null)
  const renditionRef = useRef<Rendition | null>(null)
  const [currentPage, setCurrentPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [bookTitle, setBookTitle] = useState('Loading...')

  useEffect(() => {
    const loadBook = async () => {
      if (!viewerRef.current) return

      try {
        const result = await ipcRenderer.invoke('read-file-buffer', filePath)
        if (!result.success) {
          console.error('Failed to read file:', result.error)
          return
        }

        const buffer = new Uint8Array(result.buffer)
        const book = ePub(buffer)
        bookRef.current = book

        const rendition = book.renderTo(viewerRef.current, {
          width: '100%',
          height: '100%',
          spread: 'none'
        })

        renditionRef.current = rendition

        await rendition.display()

        // Get book metadata
        const metadata = await book.loaded.metadata
        setBookTitle(metadata.title || 'Unknown Title')

        // Set up page tracking
        rendition.on('relocated', (location: any) => {
          const current = location.start.displayed.page
          const total = location.start.displayed.total
          setCurrentPage(current)
          setTotalPages(total)
        })
      } catch (error) {
        console.error('Error loading EPUB:', error)
      }
    }

    loadBook()

    return () => {
      if (renditionRef.current) {
        renditionRef.current.destroy()
      }
    }
  }, [filePath])

  const nextPage = () => {
    renditionRef.current?.next()
  }

  const prevPage = () => {
    renditionRef.current?.prev()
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
    <div className="epub-reader">
      <div className="toolbar">
        <div className="toolbar-left">
          <button onClick={onClose}>← Back</button>
          <span className="toolbar-title">{bookTitle}</span>
        </div>
        <div className="toolbar-right">
          <BackgroundCustomizer
            backgroundSettings={backgroundSettings}
            setBackgroundSettings={setBackgroundSettings}
          />
          <span className="page-info">
            Page {currentPage} of {totalPages}
          </span>
        </div>
      </div>

      <div className="reader-container" style={getBackgroundStyle()}>
        <button className="nav-button prev" onClick={prevPage}>
          ‹
        </button>

        <div ref={viewerRef} className="epub-viewer" />

        <button className="nav-button next" onClick={nextPage}>
          ›
        </button>
      </div>
    </div>
  )
}

export default EpubReader

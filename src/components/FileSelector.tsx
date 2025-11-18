import { useState } from 'react'
import './FileSelector.css'

const { ipcRenderer } = window.require('electron')

interface FileSelectorProps {
  onFileSelect: (filePath: string, type: 'epub' | 'markdown' | 'pdf') => void
}

function FileSelector({ onFileSelect }: FileSelectorProps) {
  const [dragging, setDragging] = useState(false)

  const openFileDialog = async (type: 'epub' | 'markdown' | 'pdf') => {
    const filters = {
      epub: [{ name: 'EPUB Files', extensions: ['epub'] }],
      markdown: [{ name: 'Markdown Files', extensions: ['md', 'markdown'] }],
      pdf: [{ name: 'PDF Files', extensions: ['pdf'] }]
    }

    const filePath = await ipcRenderer.invoke('open-file-dialog', filters[type])
    if (filePath) {
      onFileSelect(filePath, type)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)

    const file = e.dataTransfer.files[0]
    if (!file) return

    const ext = file.path.split('.').pop()?.toLowerCase()
    if (ext === 'epub') {
      onFileSelect(file.path, 'epub')
    } else if (ext === 'md' || ext === 'markdown') {
      onFileSelect(file.path, 'markdown')
    } else if (ext === 'pdf') {
      onFileSelect(file.path, 'pdf')
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(true)
  }

  const handleDragLeave = () => {
    setDragging(false)
  }

  return (
    <div
      className={`file-selector ${dragging ? 'dragging' : ''}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <div className="file-selector-content">
        <h1>MineReader</h1>
        <p className="subtitle">Multi-format Document Reader</p>

        <div className="file-types">
          <div className="file-type-card" onClick={() => openFileDialog('epub')}>
            <div className="icon">📚</div>
            <h3>EPUB</h3>
            <p>Read e-books with page flipping</p>
          </div>

          <div className="file-type-card" onClick={() => openFileDialog('markdown')}>
            <div className="icon">📝</div>
            <h3>Markdown</h3>
            <p>View and edit markdown files</p>
          </div>

          <div className="file-type-card" onClick={() => openFileDialog('pdf')}>
            <div className="icon">📄</div>
            <h3>PDF</h3>
            <p>View PDF documents</p>
          </div>
        </div>

        <p className="drag-text">or drag and drop a file here</p>
      </div>
    </div>
  )
}

export default FileSelector

import { useState } from 'react'
import EpubReader from './components/EpubReader'
import MarkdownReader from './components/MarkdownReader'
import PdfReader from './components/PdfReader'
import FileSelector from './components/FileSelector'
import './App.css'

export type BackgroundSettings = {
  type: 'color' | 'image'
  color?: string
  imageUrl?: string
}

function App() {
  const [currentFile, setCurrentFile] = useState<string | null>(null)
  const [fileType, setFileType] = useState<'epub' | 'markdown' | 'pdf' | null>(null)
  const [backgroundSettings, setBackgroundSettings] = useState<BackgroundSettings>({
    type: 'color',
    color: '#ffffff'
  })

  const handleFileSelect = (filePath: string, type: 'epub' | 'markdown' | 'pdf') => {
    setCurrentFile(filePath)
    setFileType(type)
  }

  const handleClose = () => {
    setCurrentFile(null)
    setFileType(null)
  }

  const renderReader = () => {
    if (!currentFile || !fileType) {
      return <FileSelector onFileSelect={handleFileSelect} />
    }

    const commonProps = {
      filePath: currentFile,
      onClose: handleClose,
      backgroundSettings,
      setBackgroundSettings
    }

    switch (fileType) {
      case 'epub':
        return <EpubReader {...commonProps} />
      case 'markdown':
        return <MarkdownReader {...commonProps} />
      case 'pdf':
        return <PdfReader {...commonProps} />
      default:
        return <FileSelector onFileSelect={handleFileSelect} />
    }
  }

  return <div className="app">{renderReader()}</div>
}

export default App

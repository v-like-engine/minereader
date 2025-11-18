import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import CodeMirror from '@uiw/react-codemirror'
import { markdown } from '@codemirror/lang-markdown'
import { githubLight } from '@uiw/codemirror-theme-github'
import BackgroundCustomizer from './BackgroundCustomizer'
import type { BackgroundSettings } from '../App'
import './MarkdownReader.css'

const { ipcRenderer } = window.require('electron')

interface MarkdownReaderProps {
  filePath: string
  onClose: () => void
  backgroundSettings: BackgroundSettings
  setBackgroundSettings: (settings: BackgroundSettings) => void
}

function MarkdownReader({
  filePath,
  onClose,
  backgroundSettings,
  setBackgroundSettings
}: MarkdownReaderProps) {
  const [content, setContent] = useState('')
  const [editContent, setEditContent] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [fileName, setFileName] = useState('')

  useEffect(() => {
    loadFile()
  }, [filePath])

  const loadFile = async () => {
    const result = await ipcRenderer.invoke('read-file', filePath)
    if (result.success) {
      setContent(result.content)
      setEditContent(result.content)
      setFileName(filePath.split('/').pop() || filePath.split('\\').pop() || 'Untitled')
    } else {
      console.error('Failed to read file:', result.error)
    }
  }

  const handleEdit = () => {
    setEditContent(content)
    setIsEditing(true)
  }

  const handleSave = async () => {
    const result = await ipcRenderer.invoke('write-file', filePath, editContent)
    if (result.success) {
      setContent(editContent)
      setIsEditing(false)
    } else {
      console.error('Failed to save file:', result.error)
      alert('Failed to save file: ' + result.error)
    }
  }

  const handleDiscard = () => {
    setEditContent(content)
    setIsEditing(false)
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
    <div className="markdown-reader">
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
          {isEditing ? (
            <>
              <button className="success" onClick={handleSave}>
                💾 Save
              </button>
              <button className="danger" onClick={handleDiscard}>
                ✖ Discard
              </button>
            </>
          ) : (
            <button className="primary" onClick={handleEdit}>
              ✏️ Edit
            </button>
          )}
        </div>
      </div>

      <div className="reader-container" style={getBackgroundStyle()}>
        <div className="reader-content">
          {isEditing ? (
            <div className="editor-container">
              <CodeMirror
                value={editContent}
                height="100%"
                extensions={[markdown()]}
                theme={githubLight}
                onChange={(value) => setEditContent(value)}
                basicSetup={{
                  lineNumbers: true,
                  highlightActiveLineGutter: true,
                  foldGutter: true
                }}
              />
            </div>
          ) : (
            <div className="markdown-content">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MarkdownReader

import { useState } from 'react'
import { ChromePicker } from 'react-color'
import type { BackgroundSettings } from '../App'

interface BackgroundCustomizerProps {
  backgroundSettings: BackgroundSettings
  setBackgroundSettings: (settings: BackgroundSettings) => void
}

function BackgroundCustomizer({
  backgroundSettings,
  setBackgroundSettings
}: BackgroundCustomizerProps) {
  const [showColorPicker, setShowColorPicker] = useState(false)

  const handleColorChange = (color: any) => {
    setBackgroundSettings({
      type: 'color',
      color: color.hex
    })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setBackgroundSettings({
          type: 'image',
          imageUrl: event.target?.result as string
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const resetBackground = () => {
    setBackgroundSettings({
      type: 'color',
      color: '#ffffff'
    })
  }

  return (
    <>
      <button onClick={() => setShowColorPicker(!showColorPicker)}>
        🎨 Color
      </button>

      <label htmlFor="bg-image-upload">
        <button onClick={() => document.getElementById('bg-image-upload')?.click()}>
          🖼️ Image
        </button>
      </label>
      <input
        id="bg-image-upload"
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        style={{ display: 'none' }}
      />

      <button onClick={resetBackground}>
        🔄 Reset BG
      </button>

      {showColorPicker && (
        <div className="color-picker-popover">
          <div
            className="color-picker-cover"
            onClick={() => setShowColorPicker(false)}
          />
          <ChromePicker
            color={backgroundSettings.color || '#ffffff'}
            onChange={handleColorChange}
          />
        </div>
      )}
    </>
  )
}

export default BackgroundCustomizer

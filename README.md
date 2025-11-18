# MineReader

A beautiful, cross-platform desktop application for reading EPUB, Markdown, and PDF files with advanced customization options.

![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Windows-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

### 📚 EPUB Reader
- Beautiful page-by-page reading experience
- Page flipping navigation (keyboard arrows or on-screen buttons)
- Track reading progress with page numbers
- Custom background colors
- Custom background images
- Responsive design that adapts to window size

### 📝 Markdown Reader
- Live markdown rendering with GitHub Flavored Markdown (GFM) support
- Built-in editor with syntax highlighting
- Edit mode with **Save** and **Discard** functionality
- Support for tables, code blocks, and inline formatting
- Custom background colors and images
- Clean, readable typography

### 📄 PDF Reader
- Smooth PDF viewing experience
- Page navigation (previous/next)
- Zoom controls (50% - 300%)
- Page tracking
- Custom background colors and images

### 🎨 Customization
All readers support:
- **Color Picker**: Choose any background color
- **Background Images**: Upload and set custom background images
- **Responsive Backgrounds**: Images automatically resize to fit window proportions
- **Quick Reset**: Restore default white background instantly

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/minereader.git
   cd minereader
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run in development mode**
   ```bash
   npm run electron:dev
   ```

## Building for Production

### Build for macOS
```bash
npm run build:mac
```
This creates:
- DMG installer in `release/` directory
- ZIP archive for distribution

### Build for Windows
```bash
npm run build:win
```
This creates:
- NSIS installer (.exe)
- Portable executable

### Build for both platforms
```bash
npm run build
```

The built applications will be in the `release/` directory.

## Usage

### Opening Files

1. **Launch the application** - You'll see the main screen with three file type options
2. **Select a format**:
   - Click on **EPUB**, **Markdown**, or **PDF** card
   - Or drag and drop a file directly onto the window
3. **Browse** for your file in the file picker dialog

### Reading EPUB Files

- **Navigate pages**:
  - Click the left/right arrow buttons on screen
  - Use keyboard arrow keys (← →)
- **Customize background**:
  - Click "🎨 Color" to pick a background color
  - Click "🖼️ Image" to upload a background image
  - Click "🔄 Reset BG" to restore default
- **Track progress**: View current page number in the toolbar
- **Close file**: Click "← Back" to return to file selection

### Reading Markdown Files

- **View mode** (default):
  - Rendered markdown with full formatting
  - Click "✏️ Edit" to switch to edit mode
- **Edit mode**:
  - Full-featured code editor with syntax highlighting
  - Click "💾 Save" to save changes to file
  - Click "✖ Discard" to cancel and return to view mode
- **Customize background**: Same as EPUB reader

### Reading PDF Files

- **Navigate pages**:
  - Click ← → buttons in toolbar
  - Shows current page / total pages
- **Zoom controls**:
  - Click "🔍−" to zoom out
  - Click "🔍+" to zoom in
  - Click percentage button to reset zoom to 100%
  - Zoom range: 50% to 300%
- **Customize background**: Same as EPUB reader

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Next page (EPUB) | → or Right Arrow |
| Previous page (EPUB) | ← or Left Arrow |
| Close file | Esc (coming soon) |

## Technology Stack

- **Electron** - Desktop app framework
- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **epub.js** - EPUB rendering
- **react-markdown** - Markdown rendering
- **react-pdf** - PDF rendering
- **CodeMirror** - Code/text editor
- **react-color** - Color picker

## Project Structure

```
minereader/
├── electron/           # Electron main process
│   └── main.ts        # Main process entry point
├── src/               # React application
│   ├── components/    # React components
│   │   ├── EpubReader.tsx
│   │   ├── MarkdownReader.tsx
│   │   ├── PdfReader.tsx
│   │   ├── FileSelector.tsx
│   │   └── BackgroundCustomizer.tsx
│   ├── App.tsx        # Main app component
│   ├── main.tsx       # React entry point
│   └── index.css      # Global styles
├── package.json       # Dependencies and scripts
├── vite.config.ts     # Vite configuration
└── tsconfig.json      # TypeScript configuration
```

## Development

### Available Scripts

- `npm run dev` - Start Vite dev server
- `npm run electron:dev` - Run app in development mode
- `npm run build` - Build for production (all platforms)
- `npm run build:mac` - Build for macOS only
- `npm run build:win` - Build for Windows only
- `npm run preview` - Preview production build

### Adding New Features

1. **Create new component** in `src/components/`
2. **Import and use** in `App.tsx`
3. **Add styles** in corresponding `.css` file
4. **Update README** with new features

## Troubleshooting

### EPUB files not loading
- Ensure the EPUB file is not corrupted
- Check browser console for errors
- Try a different EPUB file to verify functionality

### PDF rendering issues
- Large PDFs may take time to load
- Reduce zoom level if rendering is slow
- Check that PDF is not password-protected

### Markdown editor not saving
- Verify file permissions
- Check that file path is correct
- Ensure disk has write permissions

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [epub.js](https://github.com/futurepress/epub.js/) for EPUB rendering
- [react-pdf](https://github.com/wojtekmaj/react-pdf) for PDF support
- [CodeMirror](https://codemirror.net/) for the excellent editor
- [react-color](https://casesandberg.github.io/react-color/) for color picker

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

Made with ❤️ for readers everywhere

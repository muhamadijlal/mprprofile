import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/barlow-condensed/500.css'
import '@fontsource/barlow-condensed/600.css'
import '@fontsource/barlow-condensed/700.css'
import '@fontsource/barlow/400.css'
import '@fontsource/barlow/500.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import './index.css'
import App from './App.jsx'
import { ASSET_BASE } from './data/assets.js'

// Jika gambar dari situs sumber gagal dimuat (offline / diblokir), pakai salinan lokal di public/img.
window.addEventListener('error', (e) => {
  const el = e.target
  if (el instanceof HTMLImageElement && el.src.startsWith(ASSET_BASE) && !el.dataset.fallback) {
    el.dataset.fallback = '1'
    el.src = el.src.slice(ASSET_BASE.length)
  }
}, true)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

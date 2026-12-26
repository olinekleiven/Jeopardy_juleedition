import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/limelight/index.css'
import '@fontsource-variable/antonio/index.css'
import '@fontsource-variable/figtree/index.css'
import './stil.css'
import App from './App'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)

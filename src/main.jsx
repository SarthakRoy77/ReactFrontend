import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../exerciseApp/exercise.css'
import App from '../exerciseApp/exerciseApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

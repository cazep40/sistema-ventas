import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// Importamos correctamente tu Enrutador desde la carpeta router
import Enrutador from './router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Enrutador />
  </StrictMode>,
)
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './estilos.css'
import Aplicacion from './Aplicacion'

createRoot(document.getElementById('raiz')).render(
  <StrictMode>
    <Aplicacion />
  </StrictMode>,
)

// Service worker: solo en producción (en desarrollo estorba al recargar).
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/trabajador-servicio.js').catch(() => {})
  })
}

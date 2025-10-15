import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Registrasi from './frontend/src/Registrasi.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Registrasi />
  </StrictMode>,
)

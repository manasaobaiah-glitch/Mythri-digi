import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './pages/App'
import './css/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App pathname={window.location.pathname} />
  </StrictMode>,
)

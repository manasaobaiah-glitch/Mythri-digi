import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './pages/App'
import './css/index.css'

const { pathname, search, hash } = window.location
if (pathname !== '/') window.history.replaceState(null, '', '/' + search + hash)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

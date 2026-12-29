import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production page is prerendered; the dev page is not.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)

import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The build fills #root with HTML (scripts/prerender.mjs). The dev server leaves it empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)

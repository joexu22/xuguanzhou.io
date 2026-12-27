import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { matchRoute } from './routes'
import './styles/site.css'
import './styles/resume.css'
import './styles/project.css'
import './styles/blog.css'

const root = document.getElementById('root')!
const route = matchRoute(window.location.pathname)
const app = <StrictMode>{route.element}</StrictMode>

if (import.meta.env.DEV) {
  document.title = route.title
  createRoot(root).render(app)
} else {
  hydrateRoot(root, app)
}

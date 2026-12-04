import { createElement } from 'react'
import { createRoot } from 'react-dom/client'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('The application root element was not found.')
}

createRoot(rootElement).render(
  createElement('main', null, createElement('h1', null, 'CRM frontend is running — live update confirmed')),
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import './styles/tokens.css'

const conteneur = document.getElementById('root')
if (!conteneur) {
  throw new Error("Element #root introuvable : index.html a ete modifie ?")
}

createRoot(conteneur).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

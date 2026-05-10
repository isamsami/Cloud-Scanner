// main.jsx
// The entry point. React mounts the entire app into the <div id="root"> 
// that lives in index.html. StrictMode runs each component twice in dev
// to catch side effects early — it has no effect in production.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

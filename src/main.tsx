import React from 'react'
import ReactDOM from 'react-dom/client'
import { ReactLenis } from 'lenis/react'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ReactLenis root options={{ lerp: 0.02, wheelMultiplier: 0.35, smoothWheel: true }}>
      <App />
    </ReactLenis>
  </React.StrictMode>,
)

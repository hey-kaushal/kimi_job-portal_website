import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'sonner'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Toaster 
      position="top-right" 
      toastOptions={{
        style: {
          background: '#fff',
          border: '1px solid rgba(17,17,20,0.1)',
          borderRadius: '12px',
          fontSize: '14px',
        },
      }}
    />
  </StrictMode>,
)

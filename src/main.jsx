import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import SeccionContacto from './components/organisms/SeccionContacto.js'



createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
        
          <SeccionContacto />
        
      </BrowserRouter>
  </StrictMode>,
)

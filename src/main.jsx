import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.js'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './styles/theme.css'



ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider> 
      
      <BrowserRouter>
      
        
          <App />
        
      </BrowserRouter>

    </AuthProvider>
  </StrictMode>,
)

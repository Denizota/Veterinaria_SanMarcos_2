import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../../context/AuthContext'

function RutaProtegida() {
  const { usuario } = useAuth()

  // Si no hay usuario logueado o su rol no es 'admin', redirige al login
  if (!usuario || usuario.rol !== 'admin') {
    return <Navigate to="/login" replace />
  }

  // Si cumple los requisitos, permite el acceso a las rutas hijas
  return <Outlet />
}

export default RutaProtegida
import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../../context/AuthContext'
import { Rol } from '../../types'

interface Props {
  rolesPermitidos?: Rol[]
}

function RutaProtegida({ rolesPermitidos }: Props) {
  const { usuario } = useAuth()

  // 1. Si no hay usuario logueado, redirige al login
  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  // 2. Si se especifican roles permitidos y el usuario no tiene uno de ellos, redirige al inicio
  if (rolesPermitidos && !rolesPermitidos.includes(usuario.rol)) {
    return <Navigate to="/" replace />
  }

  // 3. Si todo está correcto, renderiza las rutas hijas
  return <Outlet />
}

export default RutaProtegida
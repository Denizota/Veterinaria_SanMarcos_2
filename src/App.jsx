import { Navigate, Outlet, Route, Routes } from "react-router"
import Navbar from "./components/organisms/Navbar"
import Contacto from "./pages/Contacto"
import Inicio from "./pages/Inicio"
import Nosotros from "./pages/Nosotros"
import Footer from "./components/organisms/Footer"
import DetalleServicio from "./pages/DetalleServicio"
import Auth from "./pages/Auth"
import Reservar from "./pages/Reservar"
import Farmacia from "./pages/Farmacia"
import Servicios from "./pages/Servicios"
import MisCitas from "./pages/MisCitas"
import Admin from "./pages/admin/Admin"
import MantenedorServicios from "./pages/admin/MantenedorServicios"
import MantenedorMedicamentos from "./pages/admin/MantenedorMedicamentos"
import AdminReservas from "./pages/admin/AdminReservas"
import MantenedorUsuarios from "./pages/admin/MantenedorUsuarios"
import AdminSeccion from "./pages/admin/AdminSeccion"
import { useAuth } from "./context/AuthContext"

function Layout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}


function RutaAdmin() {
  const { esAdmin } = useAuth()
  return esAdmin ? <Outlet /> : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/servicios/:id" element={<DetalleServicio />} />
        <Route path="/farmacia" element={<Farmacia />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/reservar" element={<Reservar />} />
        <Route path="/mis-citas" element={<MisCitas />} />
        <Route path="/login" element={<Auth />} />

        <Route path="/admin" element={<RutaAdmin />}>
          <Route index element={<Admin />} />
          <Route
            path="reservas"
            element={<AdminSeccion titulo="Agenda de citas"><AdminReservas /></AdminSeccion>}
          />
          <Route
            path="servicios"
            element={<AdminSeccion titulo="Servicios"><MantenedorServicios /></AdminSeccion>}
          />
          <Route
            path="medicamentos"
            element={<AdminSeccion titulo="Farmacia"><MantenedorMedicamentos /></AdminSeccion>}
          />
          <Route
            path="usuarios"
            element={<AdminSeccion titulo="Usuarios"><MantenedorUsuarios /></AdminSeccion>}
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}


/*
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
       
        {/* RUTA PBLICA     /}
        {/* Accesibles por cualquier visitante          /}     
        <Route path="/" element={<Inicio />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/servicios/:id" element={<DetalleServicio />} />
        <Route path="/farmacia" element={<Farmacia />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/reservar" element={<Reservar />} />
        <Route path="/login" element={<Auth />} />

        {/* RUTA (ADMIN Y VETERINARIO) /}
        {/* NOTA: Permite a ambos roles acceder al /}
        {/* panel principal y a la agenda de reservas.  /}
      
        <Route element={<RutaProtegida rolesPermitidos={['admin', 'veterinario']} />}>
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/reservas" element={<AdminReservas />} />
        </Route>

        {/* RUTA EXCLUSIVAS PARA ADMINISTRADOR     /}
        {/* NOTA: Mantenedores CRUD. Si intenta entrar /}
        {/* un veterinario o cliente, los rebota.      /}
        {/* ========================================== /}
        <Route element={<RutaProtegida rolesPermitidos={['admin']} />}>
          <Route path="/admin/servicios" element={<MantenedorServicios />} />
          <Route path="/admin/medicamentos" element={<MantenedorMedicamentos />} />
        </Route>
67
        {/* Rutas para clientes logueados y administradores /}
<Route element={<RutaProtegida rolesPermitidos={['admin', 'veterinario', 'dueno']} />}>
  <Route path="/admin" element={<Admin />} />
  <Route path="/admin/reservas" element={<AdminReservas />} />
  <Route path="/mis-citas" element={<MisCitas />} />
</Route>

        {/* Redirección por defecto para rutas no encontradas /}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
*/
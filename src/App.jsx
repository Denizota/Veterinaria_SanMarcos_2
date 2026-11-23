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
import Perfil from "./pages/Perfil"
import Admin from "./pages/admin/Admin"
import MantenedorServicios from "./pages/admin/MantenedorServicios"
import MantenedorMedicamentos from "./pages/admin/MantenedorMedicamentos"
import AdminReservas from "./pages/admin/AdminReservas"
import MantenedorUsuarios from "./pages/admin/MantenedorUsuarios"
import AdminSeccion from "./pages/admin/AdminSeccion"
import { useAuth } from "./context/AuthContext"
import CarritoFarmacia from "./pages/CarritoFarmacia"
import AdminSolicitudes from "./pages/admin/AdminSolicitudes"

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
        <Route path="/carrito-farmacia" element={<CarritoFarmacia />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/reservar" element={<Reservar />} />
        <Route path="/mis-citas" element={<MisCitas />} />
        <Route path="/perfil" element={<Perfil />} />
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
          <Route
  path="solicitudes"
  element={<AdminSeccion titulo="Solicitudes de Contacto"><AdminSolicitudes /></AdminSeccion>}
/>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
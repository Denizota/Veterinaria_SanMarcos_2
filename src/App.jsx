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
import MantenedorServicios from "./pages/admin/MantenedorServicios"
import MantenedorMedicamentos from "./pages/admin/MantenedorMedicamentos"

// Importaciones de Administración
import RutaProtegida from "./components/organisms/RutaProtegida"
import Admin from "./pages/admin/Admin"

function Layout(){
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

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Rutas Públicas */}
        <Route path="/" element={<Inicio />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/servicios/:id" element={<DetalleServicio />} />
        <Route path="/farmacia" element={<Farmacia />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/reservar" element={<Reservar />} />
        <Route path="/login" element={<Auth />} />
        <Route element={<RutaProtegida />}>
  <Route path="/admin" element={<Admin />} />
  <Route path="/admin/servicios" element={<MantenedorServicios />} />
</Route>
<Route element={<RutaProtegida />}>
  <Route path="/admin" element={<Admin />} />
  <Route path="/admin/servicios" element={<MantenedorServicios />} />
  <Route path="/admin/medicamentos" element={<MantenedorMedicamentos />} />
</Route>

        {/* Rutas Protegidas de Administración */}
        <Route element={<RutaProtegida />}>
          <Route path="/admin" element={<Admin />} />
          {/* Aquí agregaremos MantenedorServicios y MantenedorMedicamentos */}
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
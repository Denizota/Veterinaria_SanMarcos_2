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
        <Route path="/" element={<Inicio />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/servicios/:id" element={<DetalleServicio />} />
        <Route path="/farmacia" element={<Farmacia />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/reservar" element={<Reservar />} />
        <Route path="/login" element={<Auth />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
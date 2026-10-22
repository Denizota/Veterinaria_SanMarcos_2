import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { NavLink, useNavigate } from 'react-router'

const enlaces = [
  { to: '/', texto: 'Inicio' },
  { to: '/servicios', texto: 'Servicios' },
  { to: '/farmacia', texto: 'Farmacia' },
  { to: '/nosotros', texto: 'Nosotros' },
  { to: '/contacto', texto: 'Contacto' },
]

function Navbar() {
  const { usuario, esAdmin, cerrarSesion } = useAuth()
  const [abierto, setAbierto] = useState(false)
  const navegar = useNavigate()

  // Evaluamos el rol del usuario logueado
  const esPersonalMedico = usuario?.rol === 'admin' || usuario?.rol === 'veterinario'
  const esCliente = usuario?.rol === 'dueno'

  const salir = () => {
    cerrarSesion()
    setAbierto(false)
    navegar('/')
  }

  return (
    <nav className={`nav-sm ${esAdmin ? 'nav-admin' : ''}`}>
      <div className="container nav-inner d-flex align-items-center gap-4">
        <NavLink to="/" className="brand d-flex align-items-center gap-2 me-auto">
          <img
            src="/img/logo.png"
            alt="Veterinaria San Marcos"
            style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover' }}
          />
          <span className="brand-text">
            Veterinaria<b>San Marcos</b>
          </span>
        </NavLink>

        <button
          className="nav-toggle"
          aria-label="Abrir menú"
          aria-expanded={abierto}
          onClick={() => setAbierto((v) => !v)}
        >
          <i className="bi bi-list" />
        </button>

        <div className={`nav-collapse ${abierto ? 'open' : ''}`}>
          <div className="nav-links d-flex align-items-center gap-1">
            {enlaces.map((e) => (
              <NavLink
                key={e.to}
                to={e.to}
                end={e.to === '/'}
                className={({ isActive }) => `nav-link-sm ${isActive ? 'active' : ''}`}
                onClick={() => setAbierto(false)}
              >
                {e.texto}
              </NavLink>
            ))}

            {/* NOTA APRENDIZAJE: Enlace al Panel para Admin o Veterinario */}
            {esPersonalMedico && (
              <NavLink
                to="/admin"
                className={({ isActive }) => `nav-link-sm ${isActive ? 'active' : ''}`}
                onClick={() => setAbierto(false)}
              >
                Panel
              </NavLink>
            )}

            {/* NOTA APRENDIZAJE: Enlace a Mis Citas exclusivo para el cliente/dueño */}
            {esCliente && (
              <NavLink
                to="/mis-citas"
                className={({ isActive }) => `nav-link-sm ${isActive ? 'active' : ''}`}
                onClick={() => setAbierto(false)}
              >
                Mis Citas
              </NavLink>
            )}
          </div>

          <div className="d-flex align-items-center gap-2">
            {/* Botón directo a la Agenda para Admin o Vet */}
            {esPersonalMedico && (
              <NavLink
                to="/admin/reservas"
                className="btn btn-soft py-1 px-3"
                onClick={() => setAbierto(false)}
              >
                Ver Citas
              </NavLink>
            )}

            {usuario ? (
              <>
                <span className={esAdmin ? 'badge rounded-pill d-inline-flex align-items-center admin-badge' : 'small fw-bold'}>
                  {esAdmin && <i className="bi bi-shield-fill-check" aria-hidden="true" />} {usuario.nombre}
                </span>
                <button className="btn btn-soft py-1 px-3" onClick={salir}>
                  Salir
                </button>
              </>
            ) : (
              <NavLink to="/login" className="nav-link-sm" onClick={() => setAbierto(false)}>
                Ingresar
              </NavLink>
            )}

            <NavLink to="/reservar" className="btn btn-brand" onClick={() => setAbierto(false)}>
              Reservar hora
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
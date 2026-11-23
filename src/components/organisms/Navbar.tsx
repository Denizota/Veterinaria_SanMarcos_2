import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { NavLink, useNavigate } from 'react-router'
import { obtenerCarritoFarmacia } from '../../services/dataService'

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
  const [cantidadFarmacia, setCantidadFarmacia] = useState<number>(() =>
    obtenerCarritoFarmacia().reduce((acc, item) => acc + item.cantidad, 0),
  )
  const navegar = useNavigate()

  // Escucha cambios en el carrito de farmacia para actualizar el contador al instante
  useEffect(() => {
    const actualizarContador = () => {
      const total = obtenerCarritoFarmacia().reduce((acc, item) => acc + item.cantidad, 0)
      setCantidadFarmacia(total)
    }

    window.addEventListener('carritoFarmaciaActualizado', actualizarContador)
    return () => window.removeEventListener('carritoFarmaciaActualizado', actualizarContador)
  }, [])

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
            {/* Acceso directo al Carrito de Farmacia */}
            <NavLink
              to="/carrito-farmacia"
              className="btn btn-soft py-1 px-3 position-relative"
              aria-label="Carrito de Farmacia"
              onClick={() => setAbierto(false)}
            >
              <i className="bi bi-cart3" />
              {cantidadFarmacia > 0 && (
                <span className="badge rounded-pill bg-success ms-1">
                  {cantidadFarmacia}
                </span>
              )}
            </NavLink>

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
                <NavLink
                  to="/perfil"
                  title="Ver mi perfil, compras y citas"
                  className={
                    esAdmin
                      ? 'badge rounded-pill d-inline-flex align-items-center admin-badge text-decoration-none'
                      : 'btn btn-soft rounded-pill py-1 px-3 small fw-bold'
                  }
                  onClick={() => setAbierto(false)}
                >
                  {esAdmin ? (
                    <i className="bi bi-shield-fill-check me-1" aria-hidden="true" />
                  ) : (
                    <i className="bi bi-person-circle me-1" aria-hidden="true" />
                  )}
                  {usuario.nombre}
                </NavLink>
                <button className="btn btn-soft rounded-pill py-1 px-3" onClick={salir}>
                  Salir
                </button>
              </>
            ) : (
              <NavLink to="/login" className="nav-link-sm" onClick={() => setAbierto(false)}>
                Ingresar
              </NavLink>
              )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
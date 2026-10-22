import { Link } from 'react-router'
import { useAuth } from '../../context/AuthContext'

function Admin() {
  const { usuario } = useAuth()

  return (
    <section className="section-pad">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div>
            <p className="eyebrow mb-1">Panel de Control</p>
            <h1 className="h2 fw-bold mb-0">Administración de la Clínica</h1>
          </div>
          <span className="badge bg-mint text-dark px-3 py-2 rounded-pill fw-bold">
            Sesión activa: {usuario?.nombre} ({usuario?.rol})
          </span>
        </div>

        <div className="row g-4">
          {/* Tarjeta 1: Mantenedor de Servicios */}
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 p-4 rounded-4 text-center">
              <div className="fs-1 text-teal mb-3">
                <i className="bi bi-bandaid" />
              </div>
              <h3 className="h5 fw-bold">Gestión de Servicios</h3>
              <p className="small text-muted mb-4">
                Crear, editar, actualizar precios y eliminar servicios veterinarios del catálogo.
              </p>
              <Link to="/admin/servicios" className="btn btn-brand w-100 mt-auto">
                Administrar Servicios
              </Link>
            </div>
          </div>

          {/* Tarjeta 2: Mantenedor de Medicamentos */}
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 p-4 rounded-4 text-center">
              <div className="fs-1 text-teal mb-3">
                <i className="bi bi-capsule" />
              </div>
              <h3 className="h5 fw-bold">Gestión de Farmacia</h3>
              <p className="small text-muted mb-4">
                Administrar inventario de medicamentos, controlar stock y actualizar precios.
              </p>
              <Link to="/admin/medicamentos" className="btn btn-brand w-100 mt-auto">
                Administrar Farmacia
              </Link>
            </div>
          </div>

          {/* Tarjeta 3: Gestión de Reservas */}
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 p-4 rounded-4 text-center">
              <div className="fs-1 text-teal mb-3">
                <i className="bi bi-calendar-check" />
              </div>
              <h3 className="h5 fw-bold">Citas Agendadas</h3>
              <p className="small text-muted mb-4">
                Revisar las reservas registradas por los usuarios desde el formulario público.
              </p>
              <Link to="/admin/reservas" className="btn btn-soft w-100 mt-auto">
                Ver Reservas
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Admin
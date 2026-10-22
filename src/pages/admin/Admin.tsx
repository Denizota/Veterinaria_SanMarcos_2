import { Link } from 'react-router'
import { useAuth } from '../../context/AuthContext'

function Admin() {
  const { usuario } = useAuth()

  // NOTA APRENDIZAJE: Evaluamos el rol del usuario autenticado
  const esAdmin = usuario?.rol === 'admin'
  const esVet = usuario?.rol === 'veterinario'

  return (
    <section className="section-pad">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div>
            <p className="eyebrow mb-1">Panel de Gestión</p>
            <h1 className="h2 fw-bold mb-0">
              {esVet ? 'Panel del Veterinario' : 'Panel de Administración'}
            </h1>
          </div>
          <span className="badge bg-light text-dark border px-3 py-2 rounded-pill fw-bold">
            {usuario?.nombre} ({usuario?.rol})
          </span>
        </div>

        <div className="row g-4">
          {/* NOTA APRENDIZAJE: Módulo visible para VETERINARIO y ADMINISTRADOR */}
          {(esVet || esAdmin) && (
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100 p-4 rounded-4 text-center">
                <h3 className="h5 fw-bold mt-2">Agenda de Citas</h3>
                <p className="small text-muted mb-4">
                  Revisar las reservas médicas solicitadas por los clientes y pacientes.
                </p>
                <Link to="/admin/reservas" className="btn btn-primary w-100 mt-auto fw-bold">
                  Ver Citas Agendadas
                </Link>
              </div>
            </div>
          )}

          {/* NOTA APRENDIZAJE: Módulos visibles ÚNICAMENTE para ADMINISTRADOR */}
          {esAdmin && (
            <>
              <div className="col-md-4">
                <div className="card border-0 shadow-sm h-100 p-4 rounded-4 text-center">
                  <h3 className="h5 fw-bold mt-2">Gestión de Servicios</h3>
                  <p className="small text-muted mb-4">
                    Crear, editar, actualizar precios y eliminar servicios del catálogo.
                  </p>
                  <Link to="/admin/servicios" className="btn btn-outline-primary w-100 mt-auto fw-bold">
                    Administrar Servicios
                  </Link>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card border-0 shadow-sm h-100 p-4 rounded-4 text-center">
                  <h3 className="h5 fw-bold mt-2">Gestión de Farmacia</h3>
                  <p className="small text-muted mb-4">
                    Administrar inventario, stock y medicamentos de la clínica.
                  </p>
                  <Link to="/admin/medicamentos" className="btn btn-outline-primary w-100 mt-auto fw-bold">
                    Administrar Farmacia
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default Admin
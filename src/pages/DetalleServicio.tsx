import { useParams, Link, useNavigate } from 'react-router'
import { obtenerServicioPorId } from '../services/dataService'
import Imagen from '../components/atoms/Imagen'

function DetalleServicio() {
  // HOOK useParams: Captura los parámetros dinámicos de la URL (ej: si la URL es /servicios/5, id valdrá "5")
  const { id } = useParams<{ id: string }>()
  
  // HOOK useNavigate: Permite redirigir al usuario por código
  const navegar = useNavigate()

  // Buscamos el servicio correspondiente convirtiendo la id de string a number.
  // Si id existe, ejecuta obtenerServicioPorId(Number(id))
  const servicio = id ? obtenerServicioPorId(Number(id)) : undefined

  // CONTROL DE ERRORES / FALLBACK: Si escriben una URL con una ID que no existe (ej: /servicios/999)
  if (!servicio) {
    return (
      <div className="container py-5 text-center">
        <h2>Servicio no encontrado</h2>
        <p className="text-muted">El servicio que estás buscando no existe o fue removido.</p>
        <button className="btn btn-brand mt-3" onClick={() => navegar('/servicios')}>
          Volver al catálogo
        </button>
      </div>
    )
  }

  // RENDERIZADO PRINCIPAL CUANDO EL SERVICIO SÍ EXISTE
  return (
    <section className="section-pad">
      <div className="container">
        {/* Breadcrumbs (Miga de pan) para navegación */}
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/servicios">Servicios</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {servicio.nombre}
            </li>
          </ol>
        </nav>

        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <Imagen
              imagen={servicio.imagen}
              alt={servicio.nombre}
              className="img-fluid rounded-4 shadow-sm w-100"
            />
          </div>

          <div className="col-lg-6">
            {/* Categoría y especie */}
            <span className="badge bg-mint text-dark mb-2 px-3 py-2 rounded-pill fw-bold">
              {servicio.categoria} · {servicio.especie}
            </span>

            <h1 className="display-6 fw-bold mb-3">{servicio.nombre}</h1>
            <p className="lead text-muted mb-4">{servicio.descripcion}</p>

            {/* Ficha técnica del servicio */}
            <div className="card border-0 bg-light p-3 mb-4 rounded-3">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="text-muted">Código de servicio:</span>
                <span className="fw-bold">{servicio.codigo}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="text-muted">Duración estimada:</span>
                <span className="fw-bold">{servicio.duracion}</span>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <span className="text-muted">Precio:</span>
                <span className="fs-3 fw-bold text-success">
                  ${servicio.precio.toLocaleString('es-CL')}
                </span>
              </div>
            </div>

            <div className="d-flex gap-3">
              <Link to="/reservar" className="btn btn-brand btn-lg flex-grow-1">
                Reservar Hora
              </Link>
              <Link to="/servicios" className="btn btn-soft btn-lg">
                Volver
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DetalleServicio
import { useState } from 'react'
import { Navigate, Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import {
  obtenerComprasFarmacia,
  obtenerReservas,
  obtenerSolicitudes,
  cancelarReserva,
  CompraFarmacia,
  SolicitudContacto,
} from '../services/dataService'
import { Reserva } from '../types'

type TabPerfil = 'compras' | 'citas' | 'solicitudes'
type ReservaConCorreo = Reserva & { propietarioCorreo?: string }

function Perfil() {
  const { usuario } = useAuth()
  const [tabActiva, setTabActiva] = useState<TabPerfil>('compras')

  const correoUsuario = (usuario?.correo ?? '').toLowerCase()

  const [compras] = useState<CompraFarmacia[]>(() =>
    obtenerComprasFarmacia().filter(
      (c) => (c.correoUsuario ?? '').toLowerCase() === correoUsuario,
    ),
  )

  const [reservas, setReservas] = useState<Reserva[]>(() =>
    obtenerReservas().filter((r) => {
      const res = r as ReservaConCorreo
      const correoCita = (res.correoDuenio ?? res.propietarioCorreo ?? '').toLowerCase()
      return correoCita === correoUsuario
    }),
  )

  const [solicitudes] = useState<SolicitudContacto[]>(() =>
    obtenerSolicitudes().filter(
      (s) => (s.correo ?? '').toLowerCase() === correoUsuario,
    ),
  )

  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  const handleCancelarCita = (id: number, servicioNombre: string) => {
    if (window.confirm(`¿Deseas cancelar tu cita para "${servicioNombre}"?`)) {
      if (cancelarReserva(id)) {
        setReservas(
          obtenerReservas().filter((r) => {
            const res = r as ReservaConCorreo
            const correoCita = (res.correoDuenio ?? res.propietarioCorreo ?? '').toLowerCase()
            return correoCita === correoUsuario
          }),
        )
      }
    }
  }

  return (
    <section className="section-pad section-mint">
      <div className="container">
        {/* Tarjeta superior con datos del usuario */}
        <div className="card border-0 shadow-sm p-4 rounded-4 mb-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div className="d-flex align-items-center gap-3">
              <div
                className="rounded-circle bg-info text-white d-flex align-items-center justify-content-center fw-bold fs-4"
                style={{ width: 56, height: 56 }}
              >
                {(usuario.nombre ?? 'U').charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="h4 fw-bold mb-0">
                  {usuario.nombre ?? ''} {usuario.apellidos ?? ''}
                </h1>
                <div className="small text-muted">
                  <span>{usuario.correo ?? ''}</span>
                  {usuario.run && <span> · RUN: {usuario.run}</span>}
                </div>
              </div>
            </div>

            <div className="d-flex gap-2">
              <Link to="/farmacia" className="btn btn-soft rounded-pill px-3 btn-sm">
                <i className="bi bi-capsule me-1" />
                Ir a Farmacia
              </Link>
              <Link to="/reservar" className="btn btn-brand rounded-pill px-3 btn-sm">
                + Reservar Cita
              </Link>
            </div>
          </div>
        </div>

        {/* Pestañas de navegación */}
        <div className="d-flex flex-wrap gap-2 mb-4">
          <button
            type="button"
            className={`tab ${tabActiva === 'compras' ? 'active' : ''}`}
            onClick={() => setTabActiva('compras')}
          >
            <i className="bi bi-bag-check me-2" />
            Mis Compras ({compras.length})
          </button>
          <button
            type="button"
            className={`tab ${tabActiva === 'citas' ? 'active' : ''}`}
            onClick={() => setTabActiva('citas')}
          >
            <i className="bi bi-calendar-heart me-2" />
            Mis Citas ({reservas.length})
          </button>
          <button
            type="button"
            className={`tab ${tabActiva === 'solicitudes' ? 'active' : ''}`}
            onClick={() => setTabActiva('solicitudes')}
          >
            <i className="bi bi-chat-dots me-2" />
            Mis Solicitudes ({solicitudes.length})
          </button>
        </div>

        {/* Contenido Tab 1: Compras de Farmacia */}
        {tabActiva === 'compras' && (
          <div className="card border-0 shadow-sm p-4 rounded-4">
            <h2 className="h5 fw-bold mb-3">Historial de Compras en Farmacia</h2>
            {compras.length === 0 ? (
              <div className="text-center py-4 text-muted">
                <p className="mb-3">Aún no has realizado compras con este correo.</p>
                <Link to="/farmacia" className="btn btn-info text-white rounded-pill px-4 btn-sm">
                  Explorar medicamentos
                </Link>
              </div>
            ) : (
              <div className="row g-3">
                {compras.map((compra) => (
                  <div key={compra.id} className="col-12">
                    <div className="border rounded-3 p-3">
                      <div className="d-flex flex-wrap justify-content-between align-items-center mb-2 pb-2 border-bottom">
                        <div>
                          <span className="fw-bold text-info me-2">Orden #{compra.numeroOrden}</span>
                          <span className="small text-muted">Fecha: {compra.fecha}</span>
                        </div>
                        <span className="badge bg-success rounded-pill">
                          Listo para retiro en clínica
                        </span>
                      </div>
                      <ul className="list-unstyled small mb-2">
                        {compra.items.map(({ medicamento, cantidad }) => (
                          <li key={medicamento.id} className="d-flex justify-content-between py-1">
                            <span>
                              {medicamento.nombre} ({medicamento.presentacion}) <b>x{cantidad}</b>
                            </span>
                            <span>${(medicamento.precio * cantidad).toLocaleString('es-CL')}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="text-end fw-bold border-top pt-2">
                        Total pagado: ${compra.total.toLocaleString('es-CL')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Contenido Tab 2: Citas y Reservas */}
        {tabActiva === 'citas' && (
          <div className="card border-0 shadow-sm p-4 rounded-4">
            <h2 className="h5 fw-bold mb-3">Mis Citas y Reservas</h2>
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Fecha y Hora</th>
                    <th>Mascota</th>
                    <th>Servicio</th>
                    <th>Estado</th>
                    <th className="text-end">Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {reservas.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-4 text-muted">
                        No tienes citas registradas con tu correo actualmente.
                      </td>
                    </tr>
                  ) : (
                    reservas.map((r) => (
                      <tr key={r.id}>
                        <td className="fw-bold">
                          {r.fecha} <br />
                          <span className="small text-muted">{r.hora} hrs</span>
                        </td>
                        <td>
                          <b>{r.nombreMascota}</b> ({r.especieMascota})
                        </td>
                        <td>{r.servicioNombre}</td>
                        <td>
                          {r.estado === 'cancelada' ? (
                            <span className="badge bg-danger">Cancelada</span>
                          ) : (
                            <span className="badge bg-success">Confirmada</span>
                          )}
                        </td>
                        <td className="text-end">
                          {r.estado !== 'cancelada' ? (
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger rounded-pill"
                              onClick={() => handleCancelarCita(r.id, r.servicioNombre)}
                            >
                              Cancelar
                            </button>
                          ) : (
                            <span className="small text-muted">Sin acciones</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Contenido Tab 3: Solicitudes de Contacto */}
        {tabActiva === 'solicitudes' && (
          <div className="card border-0 shadow-sm p-4 rounded-4">
            <h2 className="h5 fw-bold mb-3">Mis Solicitudes y Consultas</h2>
            {solicitudes.length === 0 ? (
              <div className="text-center py-4 text-muted">
                <p className="mb-3">No has enviado consultas desde el formulario de contacto.</p>
                <Link to="/contacto" className="btn btn-soft rounded-pill px-4 btn-sm">
                  Enviar una consulta
                </Link>
              </div>
            ) : (
              <div className="row g-3">
                {solicitudes.map((sol) => (
                  <div key={sol.id} className="col-12">
                    <div className="border rounded-3 p-3">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className="fw-bold">{sol.motivo}</span>
                        <span
                          className={`badge rounded-pill ${
                            sol.estado === 'respondida' ? 'bg-success' : 'bg-warning text-dark'
                          }`}
                        >
                          {sol.fecha} · {sol.estado === 'respondida' ? 'Respondida' : 'Pendiente'}
                        </span>
                      </div>
                      <p className="small text-secondary mb-0">{sol.mensaje}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default Perfil
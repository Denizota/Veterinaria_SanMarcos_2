import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { obtenerReservas, cancelarReserva } from '../services/dataService'
import { Reserva } from '../types'

type ReservaApi = Reserva & {
  propietarioCorreo?: string
  mascotaNombre?: string
  mascotaEspecie?: string
}

function MisCitas() {
  const { usuario } = useAuth()
  const correoActual = (usuario?.correo ?? '').trim().toLowerCase()

  const filtrarPorCorreo = (lista: Reserva[]) =>
    lista.filter((item) => {
      const r = item as ReservaApi
      const correoCita = (r.correoDuenio ?? r.propietarioCorreo ?? '').trim().toLowerCase()
      return correoActual !== '' && correoCita === correoActual
    })

  const [reservas, setReservas] = useState<Reserva[]>(() =>
    filtrarPorCorreo(obtenerReservas()),
  )

  const [mensaje, setMensaje] = useState<string | null>(null)

  const handleCancelar = (id: number, servicioNombre: string) => {
    const confirmacion = window.confirm(
      `¿Estás seguro de que deseas cancelar tu cita para "${servicioNombre}"?`
    )

    if (confirmacion) {
      const exito = cancelarReserva(id)

      if (exito) {
        setReservas(filtrarPorCorreo(obtenerReservas()))
        setMensaje('La cita ha sido cancelada exitosamente.')
      }
    }
  }

  return (
    <section className="section-pad">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="h2 fw-bold mb-1">Mis Citas Agendadas</h1>
            <p className="text-muted small mb-0">
              Historial de atenciones de tus mascotas asociadas al correo: <b>{usuario?.correo}</b>
            </p>
          </div>
          <Link to="/reservar" className="btn btn-brand fw-bold">
            + Agendar Nueva Cita
          </Link>
        </div>

        {mensaje && (
          <div className="alert alert-info alert-dismissible fade show mb-4" role="alert">
            {mensaje}
            <button type="button" className="btn-close" onClick={() => setMensaje(null)} />
          </div>
        )}

        <div className="card border-0 shadow-sm p-4 rounded-4">
          <div className="table-responsive">
            <table className="table align-middle">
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
                  reservas.map((item) => {
                    const r = item as ReservaApi
                    const nombreMascota = r.nombreMascota ?? r.mascotaNombre ?? 'Mascota'
                    const especieMascota = r.especieMascota ?? r.mascotaEspecie ?? ''
                    const estadoUpper = (r.estado ?? '').toUpperCase()
                    const estaCancelada = estadoUpper === 'CANCELADA'

                    return (
                      <tr key={r.id}>
                        <td className="fw-bold">
                          {r.fecha} <br />
                          <span className="small text-muted">{r.hora} hrs</span>
                        </td>
                        <td>
                          <b>{nombreMascota}</b>
                          {especieMascota ? ` (${especieMascota})` : ''}
                        </td>
                        <td>
                          <span className="badge bg-light text-dark border">
                            {r.servicioNombre}
                          </span>
                        </td>
                        <td>
                          {estaCancelada ? (
                            <span className="badge bg-danger">Cancelada</span>
                          ) : (
                            <span className="badge bg-success">
                              {estadoUpper === 'PENDIENTE' ? 'Pendiente' : 'Confirmada'}
                            </span>
                          )}
                        </td>
                        <td className="text-end">
                          {!estaCancelada ? (
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleCancelar(r.id, r.servicioNombre)}
                            >
                              Cancelar Cita
                            </button>
                          ) : (
                            <span className="small text-muted italic">Sin acciones</span>
                          )}
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MisCitas
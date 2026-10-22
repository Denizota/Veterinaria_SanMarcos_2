import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { obtenerReservas, cancelarReserva } from '../services/dataService'
import { Reserva } from '../types'

function MisCitas() {
  const { usuario } = useAuth()

  // NOTA APRENDIZAJE: Filtramos en la carga inicial solo las reservas que pertenezcan al correo del cliente conectado
  const [reservas, setReservas] = useState<Reserva[]>(() => {
    const todas = obtenerReservas()
    return todas.filter((r) => r.correoDuenio === usuario?.correo)
  })

  const [mensaje, setMensaje] = useState<string | null>(null)

  const handleCancelar = (id: number, servicioNombre: string) => {
    const confirmacion = window.confirm(
      `¿Estás seguro de que deseas cancelar tu cita para "${servicioNombre}"?`
    )

    if (confirmacion) {
      // NOTA APRENDIZAJE: Llamamos a la función de dataService que actualiza el estado a 'cancelada'
      const exito = cancelarReserva(id)

      if (exito) {
        // Volvemos a leer de localStorage para actualizar el estado del componente con los datos frescos
        const actualizadas = obtenerReservas().filter((r) => r.correoDuenio === usuario?.correo)
        setReservas(actualizadas)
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
                  reservas.map((r) => (
                    <tr key={r.id}>
                      <td className="fw-bold">
                        {r.fecha} <br />
                        <span className="small text-muted">{r.hora} hrs</span>
                      </td>
                      <td>
                        <b>{r.nombreMascota}</b> ({r.especieMascota})
                      </td>
                      <td>
                        <span className="badge bg-light text-dark border">
                          {r.servicioNombre}
                        </span>
                      </td>
                      <td>
                        {/* NOTA APRENDIZAJE: Evaluación condicional de la propiedad estado */}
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
                  ))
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
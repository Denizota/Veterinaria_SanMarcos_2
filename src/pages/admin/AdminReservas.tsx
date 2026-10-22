import { useState } from 'react'
import { Link } from 'react-router'
import { obtenerReservas } from '../../services/dataService'
import { Reserva } from '../../types'

function AdminReservas() {
  // NOTA APRENDIZAJE: Cargamos las reservas guardadas en localStorage usando dataService
  const [reservas] = useState<Reserva[]>(() => obtenerReservas())

  return (
    <section className="section-pad">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <Link to="/admin" className="text-decoration-none small text-muted">
              ← Volver al Panel
            </Link>
            <h1 className="h2 fw-bold mt-1">Agenda de Citas Médicas</h1>
          </div>
          <span className="badge bg-secondary px-3 py-2 rounded-pill fw-bold">
            Total agendadas: {reservas.length}
          </span>
        </div>

        <div className="card border-0 shadow-sm p-4 rounded-4">
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Fecha y Hora</th>
                  <th>Mascota / Especie</th>
                  <th>Dueño / Contacto</th>
                  <th>Servicio</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {reservas.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-4 text-muted">
                      No hay citas agendadas por los clientes aún.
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
                        <div>{r.nombreDuenio}</div>
                        <span className="small text-muted">{r.telefonoDuenio}</span>
                      </td>
                      <td>
                        <span className="badge bg-light text-dark border">
                          {r.servicioNombre}
                        </span>
                      </td>
                      <td>
                        <span className="badge bg-success">
                          {r.estado}
                        </span>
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

export default AdminReservas
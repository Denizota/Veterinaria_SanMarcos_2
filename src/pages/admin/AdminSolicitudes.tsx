import { useState } from 'react'
import {
  obtenerSolicitudes,
  marcarSolicitudRespondida,
  SolicitudContacto,
} from '../../services/dataService'

function AdminSolicitudes() {
  const [solicitudes, setSolicitudes] = useState<SolicitudContacto[]>(() => obtenerSolicitudes())
  const [filtro, setFiltro] = useState<'todas' | 'pendiente' | 'respondida'>('todas')

  const filtradas = solicitudes.filter((s) =>
    filtro === 'todas' ? true : s.estado === filtro,
  )

  const handleMarcarRespondida = (id: number) => {
    if (marcarSolicitudRespondida(id)) {
      setSolicitudes(obtenerSolicitudes())
    }
  }

  return (
    <div>
      {/* Filtros superiores */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div className="d-flex gap-2">
          <button
            type="button"
            className={`tab ${filtro === 'todas' ? 'active' : ''}`}
            onClick={() => setFiltro('todas')}
          >
            Todas ({solicitudes.length})
          </button>
          <button
            type="button"
            className={`tab ${filtro === 'pendiente' ? 'active' : ''}`}
            onClick={() => setFiltro('pendiente')}
          >
            Pendientes ({solicitudes.filter((s) => s.estado === 'pendiente').length})
          </button>
          <button
            type="button"
            className={`tab ${filtro === 'respondida' ? 'active' : ''}`}
            onClick={() => setFiltro('respondida')}
          >
            Respondidas ({solicitudes.filter((s) => s.estado === 'respondida').length})
          </button>
        </div>
      </div>

      {/* Tabla de solicitudes */}
      <div className="card border-0 shadow-sm p-3 rounded-4">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Remitente</th>
                <th>Motivo</th>
                <th>Mensaje</th>
                <th>Estado</th>
                <th className="text-end">Acción</th>
              </tr>
            </thead>
            <tbody>
              {filtradas.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-4 text-muted">
                    No hay solicitudes de contacto registradas en esta vista.
                  </td>
                </tr>
              ) : (
                filtradas.map((sol) => (
                  <tr key={sol.id}>
                    <td className="small text-muted">{sol.fecha}</td>
                    <td>
                      <div className="fw-bold">{sol.nombre}</div>
                      <div className="small text-muted">{sol.correo}</div>
                      {sol.telefono && (
                        <div className="small text-muted">{sol.telefono}</div>
                      )}
                    </td>
                    <td>
                      <span className="badge bg-light text-dark border">{sol.motivo}</span>
                    </td>
                    <td style={{ maxWidth: 320 }}>
                      <p className="small mb-0">{sol.mensaje}</p>
                    </td>
                    <td>
                      {sol.estado === 'respondida' ? (
                        <span className="badge bg-success rounded-pill">Respondida</span>
                      ) : (
                        <span className="badge bg-warning text-dark rounded-pill">Pendiente</span>
                      )}
                    </td>
                    <td className="text-end">
                      {sol.estado === 'pendiente' ? (
                        <button
                          type="button"
                          className="btn btn-sm btn-info text-white rounded-pill px-3"
                          onClick={() => handleMarcarRespondida(sol.id)}
                        >
                          <i className="bi bi-check2-circle me-1" />
                          Marcar respondida
                        </button>
                      ) : (
                        <span className="small text-muted">Atendida</span>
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
  )
}

export default AdminSolicitudes
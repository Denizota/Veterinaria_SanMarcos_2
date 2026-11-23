import { useState, useMemo, FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { obtenerServicios, crearReserva } from '../services/dataService'
import { doctores } from '../data/seed'
import { useAuth } from '../context/AuthContext'
import Mensaje from '../components/atoms/Mensaje'

function Reservar() {
  const navegar = useNavigate()
  const { usuario } = useAuth()
  
  // 1. Cargamos la lista de servicios desde la base simulada
  const servicios = useMemo(() => obtenerServicios(), [])

 // 2. Estados del Formulario (Inputs controlados)
  const [nombreDuenio, setNombreDuenio] = useState(
    usuario ? `${usuario.nombre} ${usuario.apellidos}`.trim() : '',
  )
  const [correoDuenio, setCorreoDuenio] = useState(usuario?.correo ?? '')
  const [telefonoDuenio, setTelefonoDuenio] = useState('')
  const [nombreMascota, setNombreMascota] = useState('')
  const [especieMascota, setEspecieMascota] = useState('Perro')
  const [servicioId, setServicioId] = useState<number>(servicios[0]?.id || 1)
  const [doctorId, setDoctorId] = useState<number>(doctores[0]?.id || 1)
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('')

  // 3. Estados para mensajes de feedback
  const [error, setError] = useState<string | null>(null)
  const [exito, setExito] = useState(false)

  // 4. Función onSubmit para enviar el formulario
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    // Validar campos requeridos
    if (!nombreDuenio.trim() || !correoDuenio.trim() || !telefonoDuenio.trim() || !nombreMascota.trim() || !fecha || !hora) {
      setError('Por favor completa todos los campos obligatorios.')
      return
    }

    const servicioSeleccionado = servicios.find((s) => s.id === Number(servicioId))
    if (!servicioSeleccionado) {
      setError('Servicio no válido seleccionado.')
      return
    }

    // Guardar en localStorage a través del servicio
    crearReserva({
      nombreDuenio,
      correoDuenio,
      telefonoDuenio,
      nombreMascota,
      especieMascota,
      servicioId: Number(servicioId),
      servicioNombre: servicioSeleccionado.nombre,
      doctorId: Number(doctorId),
      fecha,
      hora,
    })

    setExito(true)

    // Redirigir después de 2 segundos
    setTimeout(() => {
      navegar('/servicios')
    }, 2000)
  }

  return (
    <section className="section-pad">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm p-4 p-md-5 rounded-4">
              <div className="text-center mb-4">
                <p className="eyebrow">Agenda tu cita</p>
                <h1 className="h2 fw-bold">Reserva de Hora Médica</h1>
                <p className="text-muted">
                  Selecciona el servicio veterinario y el horario de tu preferencia.
                </p>
              </div>

              {/* RENDERIZADO CONDICIONAL DE MENSAJES (envueltos en div para evitar error de className prop) */}
              {error && (
                <div className="mb-4">
                  <Mensaje tipo="error" texto={error} />
                </div>
              )}
              {exito && (
                <div className="mb-4">
                  <Mensaje
                    tipo="exito"
                    texto="¡Reserva confirmada con éxito! Redirigiendo a servicios..."
                  />
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <h2 className="h5 fw-bold mb-3 text-secondary">1. Datos del Dueño</h2>
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label fw-bold small text-muted">Nombre Completo</label>
                    <input
                      type="text"
                      className="form-control"
                      value={nombreDuenio}
                      onChange={(e) => setNombreDuenio(e.target.value)}
                      placeholder="Ej: Juan Pérez"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold small text-muted">Correo Electrónico</label>
                    <input
                      type="email"
                      className="form-control"
                      value={correoDuenio}
                      onChange={(e) => setCorreoDuenio(e.target.value)}
                      placeholder="juan@ejemplo.com"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold small text-muted">Teléfono de Contacto</label>
                    <input
                      type="tel"
                      className="form-control"
                      value={telefonoDuenio}
                      onChange={(e) => setTelefonoDuenio(e.target.value)}
                      placeholder="+56 9 1234 5678"
                    />
                  </div>
                </div>

                <h2 className="h5 fw-bold mb-3 text-secondary">2. Datos de la Mascota</h2>
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label fw-bold small text-muted">Nombre de la Mascota</label>
                    <input
                      type="text"
                      className="form-control"
                      value={nombreMascota}
                      onChange={(e) => setNombreMascota(e.target.value)}
                      placeholder="Ej: Cachupín"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="especieMascota" className="form-label fw-bold small text-muted">
                      Especie
                    </label>
                    <select
                      id="especieMascota"
                      className="form-select"
                      value={especieMascota}
                      onChange={(e) => setEspecieMascota(e.target.value)}
                    >
                      <option value="Perro">Perro</option>
                      <option value="Gato">Gato</option>
                      <option value="Conejo">Conejo</option>
                      <option value="Ave">Ave</option>
                      <option value="Exótico">Exótico / Otro</option>
                    </select>
                  </div>
                </div>

                <h2 className="h5 fw-bold mb-3 text-secondary">3. Servicio y Fecha</h2>
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label htmlFor="servicioId" className="form-label fw-bold small text-muted">
                      Servicio Requerido
                    </label>
                    <select
                      id="servicioId"
                      className="form-select"
                      value={servicioId}
                      onChange={(e) => setServicioId(Number(e.target.value))}
                    >
                      {servicios.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.nombre} — ${s.precio.toLocaleString('es-CL')}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="doctorId" className="form-label fw-bold small text-muted">
                      Veterinario de Preferencia
                    </label>
                    <select
                      id="doctorId"
                      className="form-select"
                      value={doctorId}
                      onChange={(e) => setDoctorId(Number(e.target.value))}
                    >
                      {doctores.map((doc) => (
                        <option key={doc.id} value={doc.id}>
                          {doc.nombre} ({doc.especialidad})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-bold small text-muted">Fecha de Atención</label>
                    <input
                      type="date"
                      className="form-control"
                      value={fecha}
                      onChange={(e) => setFecha(e.target.value)}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-bold small text-muted">Hora de Atención</label>
                    <input
                      type="time"
                      className="form-control"
                      value={hora}
                      onChange={(e) => setHora(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-brand w-100 py-3 mt-3 fw-bold fs-5">
                  Confirmar Reserva
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Reservar
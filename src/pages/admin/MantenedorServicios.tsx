import { useState, FormEvent } from 'react'
import { Link } from 'react-router'
import {
  obtenerServicios,
  crearServicio,
  actualizarServicio,
  eliminarServicio,
} from '../../services/dataService'
import { Servicio } from '../../types'
import { categoriasServicio } from '../../data/seed'
import Mensaje from '../../components/atoms/Mensaje'

function MantenedorServicios() {
  // ESTADO 1: Lista de servicios traída del servicio de datos (localStorage)
  const [servicios, setServicios] = useState<Servicio[]>(() => obtenerServicios())

  // ESTADO 2: Controla si estamos en modo edición (almacena el ID) o en modo creación (null)
  const [editandoId, setEditandoId] = useState<number | null>(null)

  // ESTADOS 3: Campos del formulario
  const [codigo, setCodigo] = useState('')
  const [nombre, setNombre] = useState('')
  const [categoria, setCategoria] = useState(categoriasServicio[0] || 'Consulta')
  const [especie, setEspecie] = useState('Perro')
  const [descripcion, setDescripcion] = useState('')
  const [duracion, setDuracion] = useState('30 min')
  const [precio, setPrecio] = useState<number>(10000)
  const [imagen, setImagen] = useState('')

  // ESTADOS 4: Mensajes de retroalimentación (éxito/error)
  const [mensajeExito, setMensajeExito] = useState<string | null>(null)
  const [mensajeError, setMensajeError] = useState<string | null>(null)

  // Limpia el formulario y resetea el modo edición
  const limpiarFormulario = () => {
    setEditandoId(null)
    setCodigo('')
    setNombre('')
    setCategoria(categoriasServicio[0] || 'Consulta')
    setEspecie('Perro')
    setDescripcion('')
    setDuracion('30 min')
    setPrecio(10000)
    setImagen('')
  }

  // Carga los datos de un servicio existente en el formulario para editarlo
  const prepararEdicion = (servicio: Servicio) => {
    setEditandoId(servicio.id)
    setCodigo(servicio.codigo)
    setNombre(servicio.nombre)
    setCategoria(servicio.categoria)
    setEspecie(servicio.especie)
    setDescripcion(servicio.descripcion)
    setDuracion(servicio.duracion)
    setPrecio(servicio.precio)
    setImagen(servicio.imagen)
    setMensajeError(null)
    setMensajeExito(null)
  }

  // Manejo del submit (Crear o Editar según editandoId)
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setMensajeError(null)
    setMensajeExito(null)

    // Validaciones básicas de campos vacíos
    if (!codigo.trim() || !nombre.trim() || !descripcion.trim()) {
      setMensajeError('Por favor completa todos los campos requeridos.')
      return
    }

    const imagenFinal = imagen.trim() || 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80'

    if (editandoId !== null) {
      // ACTUALIZAR (UPDATE)
      const actualizado = actualizarServicio(editandoId, {
        codigo,
        nombre,
        categoria,
        especie,
        descripcion,
        duracion,
        precio: Number(precio),
        imagen: imagenFinal,
      })

      if (actualizado) {
        setServicios(obtenerServicios()) // Recarga la lista desde localStorage
        setMensajeExito('¡Servicio actualizado con éxito!')
        limpiarFormulario()
      } else {
        setMensajeError('Error al actualizar el servicio.')
      }
    } else {
      // CREAR (CREATE)
      crearServicio({
        codigo,
        nombre,
        categoria,
        especie,
        descripcion,
        duracion,
        precio: Number(precio),
        imagen: imagenFinal,
      })

      setServicios(obtenerServicios())
      setMensajeExito('¡Servicio creado con éxito!')
      limpiarFormulario()
    }
  }

  // ELIMINAR (DELETE)
  const handleEliminar = (id: number, nombreServicio: string) => {
    if (window.confirm(`¿Estás seguro de eliminar el servicio "${nombreServicio}"?`)) {
      const exito = eliminarServicio(id)
      if (exito) {
        setServicios(obtenerServicios())
        setMensajeExito('Servicio eliminado correctamente.')
      } else {
        setMensajeError('No se pudo eliminar el servicio.')
      }
    }
  }

  return (
    <section className="section-pad">
      <div className="container">
        {/* Encabezado y Navegación de Regreso */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <Link to="/admin" className="text-decoration-none small text-muted">
              ← Volver al Panel
            </Link>
            <h1 className="h2 fw-bold mt-1">Mantenedor de Servicios</h1>
          </div>
        </div>

        {/* Mensajes de Alerta */}
        {mensajeExito && (
          <div className="mb-3">
            <Mensaje tipo="exito" texto={mensajeExito} />
          </div>
        )}
        {mensajeError && (
          <div className="mb-3">
            <Mensaje tipo="error" texto={mensajeError} />
          </div>
        )}

        <div className="row g-4">
          {/* FORMULARIO DE CREACIÓN / EDICIÓN */}
          <div className="col-lg-5">
            <div className="card border-0 shadow-sm p-4 rounded-4">
              <h2 className="h5 fw-bold mb-3">
                {editandoId !== null ? 'Editar Servicio' : 'Crear Nuevo Servicio'}
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-bold text-muted">Código</label>
                  <input
                    type="text"
                    className="form-control"
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                    placeholder="Ej: SERV-001"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-bold text-muted">Nombre del Servicio</label>
                  <input
                    type="text"
                    className="form-control"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej: Ecografía Abdominal"
                  />
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <label className="form-label small fw-bold text-muted">Categoría</label>
                    <select
                      className="form-select"
                      value={categoria}
                      onChange={(e) => setCategoria(e.target.value)}
                    >
                      {categoriasServicio.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-6">
                    <label className="form-label small fw-bold text-muted">Especie</label>
                    <select
                      className="form-select"
                      value={especie}
                      onChange={(e) => setEspecie(e.target.value)}
                    >
                      <option value="Perro">Perro</option>
                      <option value="Gato">Gato</option>
                      <option value="Todas">Todas</option>
                      <option value="Exóticos">Exóticos</option>
                    </select>
                  </div>
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <label className="form-label small fw-bold text-muted">Duración</label>
                    <input
                      type="text"
                      className="form-control"
                      value={duracion}
                      onChange={(e) => setDuracion(e.target.value)}
                      placeholder="Ej: 45 min"
                    />
                  </div>

                  <div className="col-6">
                    <label className="form-label small fw-bold text-muted">Precio ($ CLP)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={precio}
                      onChange={(e) => setPrecio(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-bold text-muted">Descripción</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    placeholder="Detalles sobre la atención..."
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-bold text-muted">URL Imagen (Opcional)</label>
                  <input
                    type="text"
                    className="form-control"
                    value={imagen}
                    onChange={(e) => setImagen(e.target.value)}
                    placeholder="https://..."
                  />
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-brand flex-grow-1 fw-bold">
                    {editandoId !== null ? 'Guardar Cambios' : 'Crear Servicio'}
                  </button>
                  {editandoId !== null && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={limpiarFormulario}
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* TABLA DE LECTURA / GESTIÓN (READ, UPDATE, DELETE) */}
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm p-4 rounded-4">
              <h2 className="h5 fw-bold mb-3">Catálogo de Servicios ({servicios.length})</h2>

              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Nombre</th>
                      <th>Precio</th>
                      <th className="text-end">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {servicios.map((s) => (
                      <tr key={s.id}>
                        <td className="fw-bold small">{s.codigo}</td>
                        <td>
                          <div><b>{s.nombre}</b></div>
                          <span className="small text-muted">{s.categoria} · {s.especie}</span>
                        </td>
                        <td className="fw-bold text-success">
                          ${s.precio.toLocaleString('es-CL')}
                        </td>
                        <td className="text-end">
                          <button
                            type="button"
                            className="btn btn-sm btn-soft me-2"
                            onClick={() => prepararEdicion(s)}
                            title="Editar"
                          >
                            ✏️
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleEliminar(s.id, s.nombre)}
                            title="Eliminar"
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MantenedorServicios
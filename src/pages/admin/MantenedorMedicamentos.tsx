import { useState, FormEvent } from 'react'
import { Link } from 'react-router'
import {
  obtenerMedicamentos,
  crearMedicamento,
  actualizarMedicamento,
  eliminarMedicamento,
} from '../../services/dataService'
import { Medicamento } from '../../types'
import Mensaje from '../../components/atoms/Mensaje'

function MantenedorMedicamentos() {
  // 1. Estado para almacenar la lista de medicamentos desde localStorage
  const [medicamentos, setMedicamentos] = useState<Medicamento[]>(() => obtenerMedicamentos())

  // 2. Estado para distinguir entre modo Edición (ID) o Creación (null)
  const [editandoId, setEditandoId] = useState<number | null>(null)

  // 3. Estados para controlar el formulario
  const [codigo, setCodigo] = useState('')
  const [nombre, setNombre] = useState('')
  const [principioActivo, setPrincipioActivo] = useState('')
  const [categoria, setCategoria] = useState('Antibióticos')
  const [especie, setEspecie] = useState('Perro')
  const [presentacion, setPresentacion] = useState('Caja 10 comprimidos')
  const [stock, setStock] = useState<number>(20)
  const [precio, setPrecio] = useState<number>(5000)

  // 4. Estados de retroalimentación
  const [mensajeExito, setMensajeExito] = useState<string | null>(null)
  const [mensajeError, setMensajeError] = useState<string | null>(null)

  // Limpiar campos
  const limpiarFormulario = () => {
    setEditandoId(null)
    setCodigo('')
    setNombre('')
    setPrincipioActivo('')
    setCategoria('Antibióticos')
    setEspecie('Perro')
    setPresentacion('Caja 10 comprimidos')
    setStock(20)
    setPrecio(5000)
  }

  // Cargar datos en el formulario para editar
  const prepararEdicion = (med: Medicamento) => {
    setEditandoId(med.id)
    setCodigo(med.codigo)
    setNombre(med.nombre)
    setPrincipioActivo(med.principioActivo)
    setCategoria(med.categoria)
    setEspecie(med.especie)
    setPresentacion(med.presentacion)
    setStock(med.stock)
    setPrecio(med.precio)
    setMensajeError(null)
    setMensajeExito(null)
  }

  // Enviar formulario (Crear o Actualizar)
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setMensajeError(null)
    setMensajeExito(null)

    if (!codigo.trim() || !nombre.trim() || !principioActivo.trim()) {
      setMensajeError('Por favor completa los campos requeridos.')
      return
    }

    if (editandoId !== null) {
      // ACTUALIZAR (UPDATE)
      const actualizado = actualizarMedicamento(editandoId, {
        codigo,
        nombre,
        principioActivo,
        categoria,
        especie,
        presentacion,
        stock: Number(stock),
        precio: Number(precio),
      })

      if (actualizado) {
        setMedicamentos(obtenerMedicamentos())
        setMensajeExito('¡Medicamento actualizado con éxito!')
        limpiarFormulario()
      } else {
        setMensajeError('No se pudo actualizar el medicamento.')
      }
    } else {
      // CREAR (CREATE)
      crearMedicamento({
        codigo,
        nombre,
        principioActivo,
        categoria,
        especie,
        presentacion,
        stock: Number(stock),
        precio: Number(precio),
      })

      setMedicamentos(obtenerMedicamentos())
      setMensajeExito('¡Medicamento registrado con éxito!')
      limpiarFormulario()
    }
  }

  // ELIMINAR (DELETE)
  const handleEliminar = (id: number, nombreMed: string) => {
    if (window.confirm(`¿Estás seguro de eliminar el medicamento "${nombreMed}"?`)) {
      const exito = eliminarMedicamento(id)
      if (exito) {
        setMedicamentos(obtenerMedicamentos())
        setMensajeExito('Medicamento eliminado correctamente.')
      } else {
        setMensajeError('Error al eliminar el medicamento.')
      }
    }
  }

  return (
    <section className="section-pad">
      <div className="container">
        {/* Encabezado */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <Link to="/admin" className="text-decoration-none small text-muted">
              ← Volver al Panel
            </Link>
            <h1 className="h2 fw-bold mt-1">Mantenedor de Farmacia</h1>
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
          {/* FORMULARIO DE REGISTRO / EDICIÓN */}
          <div className="col-lg-5">
            <div className="card border-0 shadow-sm p-4 rounded-4">
              <h2 className="h5 fw-bold mb-3">
                {editandoId !== null ? ' Editar Medicamento' : 'Nuevo Medicamento'}
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-bold text-muted">Código</label>
                  <input
                    type="text"
                    className="form-control"
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                    placeholder="Ej: MED-001"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-bold text-muted">Nombre Comercial</label>
                  <input
                    type="text"
                    className="form-control"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej: Amoxival 500mg"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-bold text-muted">Principio Activo</label>
                  <input
                    type="text"
                    className="form-control"
                    value={principioActivo}
                    onChange={(e) => setPrincipioActivo(e.target.value)}
                    placeholder="Ej: Amoxicilina"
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
                      <option value="Antibióticos">Antibióticos</option>
                      <option value="Antiinflamatorios">Antiinflamatorios</option>
                      <option value="Antiparasitarios">Antiparasitarios</option>
                      <option value="Analgésicos">Analgésicos</option>
                      <option value="Suplementos">Suplementos</option>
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
                    </select>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-bold text-muted">Presentación</label>
                  <input
                    type="text"
                    className="form-control"
                    value={presentacion}
                    onChange={(e) => setPresentacion(e.target.value)}
                    placeholder="Ej: Frasco 60ml / Caja 10 comprimidos"
                  />
                </div>

                <div className="row g-2 mb-4">
                  <div className="col-6">
                    <label className="form-label small fw-bold text-muted">Stock Disponible</label>
                    <input
                      type="number"
                      className="form-control"
                      value={stock}
                      onChange={(e) => setStock(Number(e.target.value))}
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

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-brand flex-grow-1 fw-bold">
                    {editandoId !== null ? 'Guardar Cambios' : 'Registrar Medicamento'}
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

          {/* TABLA DE PRODUCTOS */}
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm p-4 rounded-4">
              <h2 className="h5 fw-bold mb-3">Inventario de Medicamentos ({medicamentos.length})</h2>

              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Producto</th>
                      <th>Stock</th>
                      <th>Precio</th>
                      <th className="text-end">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {medicamentos.map((med) => (
                      <tr key={med.id}>
                        <td className="fw-bold small">{med.codigo}</td>
                        <td>
                          <div><b>{med.nombre}</b></div>
                          <span className="small text-muted">{med.principioActivo}</span>
                        </td>
                        <td>
                          <span className={`badge ${med.stock < 20 ? 'bg-danger' : 'bg-success'}`}>
                            {med.stock} un.
                          </span>
                        </td>
                        <td className="fw-bold text-success">
                          ${med.precio.toLocaleString('es-CL')}
                        </td>
                        <td className="text-end">
                          <button
                            type="button"
                            className="btn btn-sm btn-soft me-2"
                            onClick={() => prepararEdicion(med)}
                            title="Editar"
                          >
                            ✏️
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleEliminar(med.id, med.nombre)}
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

export default MantenedorMedicamentos
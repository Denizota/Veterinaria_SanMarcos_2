import { useState, useMemo } from 'react'
import { 
  obtenerMedicamentos, 
  obtenerCarritoFarmacia, 
  eliminarDelCarritoFarmacia, 
  procesarPagoCarritoFarmacia 
} from '../services/dataService'
import CardMedicamento from '../components/molecules/CardMedicamento'
import { useAuth } from '../context/AuthContext'

function Farmacia() {
  const { usuario } = useAuth() // Verificación de sesión

  const [medicamentos, setMedicamentos] = useState(() => obtenerMedicamentos())
  const [carrito, setCarrito] = useState(() => obtenerCarritoFarmacia())
  const [busqueda, setBusqueda] = useState<string>('')
  const [categoriaSel, setCategoriaSel] = useState<string>('Todas')

  // Estados para el Modal de Pago
  const [mostrarModal, setMostrarModal] = useState<boolean>(false)
  const [nombreTarjeta, setNombreTarjeta] = useState<string>('')
  const [numeroTarjeta, setNumeroTarjeta] = useState<string>('')
  const [expiracion, setExpiracion] = useState<string>('')
  const [cvv, setCvv] = useState<string>('')

  const actualizarEstado = () => {
    setMedicamentos(obtenerMedicamentos())
    setCarrito(obtenerCarritoFarmacia())
  }

  const handleEliminarItem = (id: number) => {
    eliminarDelCarritoFarmacia(id)
    actualizarEstado()
  }

  // Validación de inicio de sesión antes de abrir el checkout
  const handleAbrirPago = () => {
    if (!usuario) {
      alert('Debes iniciar sesión para realizar compras en la farmacia.')
      return
    }
    setMostrarModal(true)
  }

  const handleConfirmarPago = (e: React.FormEvent) => {
    e.preventDefault()

    if (!numeroTarjeta || !nombreTarjeta || !expiracion || !cvv) {
      alert('Por favor completa todos los datos de la tarjeta.')
      return
    }

    const resultado = procesarPagoCarritoFarmacia()

    if (resultado.exito) {
      alert('¡Pago procesado con éxito!\n\nTu pedido ha sido registrado para RETIRO EN TIENDA en Veterinaria San Marcos.')
      setMostrarModal(false)
      // Limpiar campos del formulario
      setNombreTarjeta('')
      setNumeroTarjeta('')
      setExpiracion('')
      setCvv('')
      actualizarEstado()
    } else {
      alert(resultado.mensaje)
    }
  }

  const totalPagar = carrito.reduce((acc, item) => acc + item.medicamento.precio * item.cantidad, 0)

  const categoriasUnicas = useMemo(() => {
    const cats = medicamentos.map((m) => m.categoria)
    return Array.from(new Set(cats))
  }, [medicamentos])

  const medicamentosFiltrados = useMemo(() => {
    return medicamentos.filter((m) => {
      const coincideCat = categoriaSel === 'Todas' || m.categoria === categoriaSel
      const coincideTexto =
        m.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        m.principioActivo.toLowerCase().includes(busqueda.toLowerCase()) ||
        m.especie.toLowerCase().includes(busqueda.toLowerCase())

      return coincideCat && coincideTexto
    })
  }, [medicamentos, categoriaSel, busqueda])

  return (
    <section className="section-pad section-mint">
      <div className="container">
        <div className="text-center mb-5">
          <p className="eyebrow">Farmacia Veterinaria</p>
          <h1 className="section-title">Medicamentos e Insumos</h1>
          <p className="lead-soft">Catálogo completo de tratamientos prescritos y venta autorizada.</p>
        </div>

        {/* RESUMEN DEL CARRITO */}
        <div className="card shadow-sm border-0 p-4 mb-5 rounded-4 bg-white">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="h5 fw-bold mb-0">
              <i className="bi bi-cart3 me-2 text-primary" />
              Carrito de Compras ({carrito.length} productos)
            </h3>
            {carrito.length > 0 && (
              <span className="fs-5 fw-bold text-success">
                Total: ${totalPagar.toLocaleString('es-CL')}
              </span>
            )}
          </div>

          {carrito.length > 0 ? (
            <div>
              <ul className="list-group list-group-flush mb-3">
                {carrito.map((item) => (
                  <li key={item.medicamento.id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                    <div>
                      <span className="fw-bold">{item.medicamento.nombre}</span> x {item.cantidad}
                    </div>
                    <div className="d-flex align-items-center gap-3">
                      <span className="fw-bold text-muted">
                        ${(item.medicamento.precio * item.cantidad).toLocaleString('es-CL')}
                      </span>
                      <button 
                        className="btn btn-outline-danger btn-sm border-0" 
                        onClick={() => handleEliminarItem(item.medicamento.id)}
                      >
                        <i className="bi bi-trash" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Indicador de Retiro en Tienda */}
              <div className="alert alert-info py-2 small mb-3 d-flex align-items-center gap-2">
                <i className="bi bi-shop fs-5" /> {/* Icono de tienda/casita para Retiro en Tienda (Bootstrap Icons: bi-shop) */}
                <div>
                  <strong>Método de Entrega:</strong> Retiro en Tienda (Av. Principal 123, Veterinaria San Marcos).
                </div>
              </div>

              <button className="btn btn-brand w-100 fw-bold py-2" onClick={handleAbrirPago}>
                Proceder al Pago (${totalPagar.toLocaleString('es-CL')})
              </button>
            </div>
          ) : (
            <p className="text-muted small mb-0">El carrito está vacío. Agrega medicamentos desde el catálogo.</p>
          )}
        </div>

        {/* BUSCADOR Y FILTROS */}
        <div className="row g-3 mb-4 justify-content-center">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-search text-muted" />
              </span>
              <input
                type="text"
                className="form-control border-start-0 ps-0"
                placeholder="Buscar por nombre, principio activo..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          <button
            type="button"
            className={`tab ${categoriaSel === 'Todas' ? 'active' : ''}`}
            onClick={() => setCategoriaSel('Todas')}
          >
            Todas
          </button>
          {categoriasUnicas.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`tab ${categoriaSel === cat ? 'active' : ''}`}
              onClick={() => setCategoriaSel(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* GRID DE MEDICAMENTOS */}
        {medicamentosFiltrados.length > 0 ? (
          <div className="row g-4">
            {medicamentosFiltrados.map((med) => (
              <div key={med.id} className="col-md-6 col-lg-4">
                <CardMedicamento medicamento={med} alAgregar={actualizarEstado} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <i className="bi bi-capsule fs-1 text-muted d-block mb-2" />
            <h3 className="h5 text-muted">No encontramos medicamentos que coincidan con tu búsqueda.</h3>
          </div>
        )}
      </div>

      {/* MODAL DE SIMULACIÓN DE PAGO */}
      {mostrarModal && (
        <div className="modal show d-block tab-index-1 bg-dark bg-opacity-50" style={{ backdropFilter: 'blur(4px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4 border-0 shadow-lg">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold">
                  <i className="bi bi-credit-card me-2 text-primary" />
                  Simulador de Pago
                </h5>
                <button type="button" className="btn-close" onClick={() => setMostrarModal(false)} />
              </div>

              <form onSubmit={handleConfirmarPago}>
                <div className="modal-body py-3">
                  <div className="alert alert-secondary py-2 small mb-3">
                    <i className="bi bi-geo-alt-fill me-1 text-danger" />
                    <strong>Modalidad:</strong> Solo Retiro en Tienda
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-bold text-muted">Nombre del Titular</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Juan Pérez"
                      value={nombreTarjeta}
                      onChange={(e) => setNombreTarjeta(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-bold text-muted">Número de Tarjeta</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      value={numeroTarjeta}
                      onChange={(e) => setNumeroTarjeta(e.target.value)}
                      required
                    />
                  </div>

                  <div className="row g-2">
                    <div className="col-6 mb-3">
                      <label className="form-label small fw-bold text-muted">Expiración</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="MM/AA"
                        maxLength={5}
                        value={expiracion}
                        onChange={(e) => setExpiracion(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-6 mb-3">
                      <label className="form-label small fw-bold text-muted">CVV</label>
                      <input
                        type="password"
                        className="form-control"
                        placeholder="123"
                        maxLength={4}
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="bg-light p-3 rounded-3 d-flex justify-content-between align-items-center">
                    <span className="fw-bold text-muted">Monto Total:</span>
                    <span className="fw-bold fs-5 text-success">${totalPagar.toLocaleString('es-CL')}</span>
                  </div>
                </div>

                <div className="modal-footer border-0 pt-0">
                  <button type="button" className="btn btn-light rounded-3" onClick={() => setMostrarModal(false)}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-brand px-4 fw-bold">
                    Pagar Ahora
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Farmacia
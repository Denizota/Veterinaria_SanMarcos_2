import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import {
  obtenerCarritoFarmacia,
  actualizarCantidadCarritoFarmacia,
  eliminarDelCarritoFarmacia,
  vaciarCarritoFarmacia,
  descontarStockMedicamento,
  registrarCompraFarmacia,
  ItemCarritoFarmacia,
} from '../services/dataService'
import Boton from '../components/atoms/Boton'

function CarritoFarmacia() {
  const { usuario } = useAuth()
  const [items, setItems] = useState<ItemCarritoFarmacia[]>(() => obtenerCarritoFarmacia())
  const [pasoPago, setPasoPago] = useState(false)
  const [compraConfirmada, setCompraConfirmada] = useState(false)
  const [numeroOrden, setNumeroOrden] = useState('')

  // Estados para la simulación de tarjeta
  const [titular, setTitular] = useState('')
  const [numeroTarjeta, setNumeroTarjeta] = useState('')
  const [expiracion, setExpiracion] = useState('')
  const [cvv, setCvv] = useState('')
  const [errorPago, setErrorPago] = useState('')

  useEffect(() => {
    const sincronizar = () => setItems(obtenerCarritoFarmacia())
    window.addEventListener('carritoFarmaciaActualizado', sincronizar)
    return () => window.removeEventListener('carritoFarmaciaActualizado', sincronizar)
  }, [])

  const totalGeneral = items.reduce(
    (acc, item) => acc + item.medicamento.precio * item.cantidad,
    0,
  )

  const totalUnidades = items.reduce((acc, item) => acc + item.cantidad, 0)

  // Formatea número de tarjeta en bloques de 4 dígitos (ej: 4532 1234 5678 9010)
  const manejarCambioTarjeta = (valor: string) => {
    const soloNumeros = valor.replace(/\D/g, '').slice(0, 16)
    const formateado = soloNumeros.replace(/(\d{4})(?=\d)/g, '$1 ')
    setNumeroTarjeta(formateado)
  }

  // Formatea vencimiento como MM/AA
  const manejarCambioExpiracion = (valor: string) => {
    const soloNumeros = valor.replace(/\D/g, '').slice(0, 4)
    if (soloNumeros.length >= 3) {
      setExpiracion(`${soloNumeros.slice(0, 2)}/${soloNumeros.slice(2)}`)
    } else {
      setExpiracion(soloNumeros)
    }
  }

  const manejarConfirmarPago = (e: React.FormEvent) => {
    e.preventDefault()
    setErrorPago('')

    if (
      !titular.trim() ||
      numeroTarjeta.replace(/\s/g, '').length < 16 ||
      expiracion.length < 5 ||
      cvv.length < 3
    ) {
      setErrorPago('Por favor completa todos los datos de la tarjeta correctamente.')
      return
    }

    // Descontamos el stock de cada medicamento comprado
    items.forEach(({ medicamento, cantidad }) => {
      descontarStockMedicamento(medicamento.id, cantidad)
    })

    const codigoAleatorio = `SM-${Math.floor(100000 + Math.random() * 900000)}`

    registrarCompraFarmacia({
      numeroOrden: codigoAleatorio,
      correoUsuario: usuario?.correo ?? '',
      nombreUsuario: usuario?.nombre ?? titular.trim(),
      items,
      total: totalGeneral,
    })

    setNumeroOrden(codigoAleatorio)
    vaciarCarritoFarmacia()
    setPasoPago(false)
    setCompraConfirmada(true)
  }

  return (
    <section className="section-pad section-mint">
      <div className="container">
        {/* Encabezado */}
        <div className="text-center mb-5">
          <p className="eyebrow">Farmacia Veterinaria</p>
          <h1 className="section-title">
            {pasoPago ? 'Pago y Condiciones de Retiro' : 'Carrito de Medicamentos'}
          </h1>
          <p className="lead-soft">
            {pasoPago
              ? 'Completa los datos de pago simulado para reservar tus medicamentos en recepción.'
              : 'Revisa las cantidades de tus insumos y medicamentos antes de continuar.'}
          </p>
        </div>

        {/* ESTADO 1: Compra recién confirmada */}
        {compraConfirmada ? (
          <div className="card p-5 text-center shadow-sm mx-auto" style={{ maxWidth: '580px' }}>
            <i className="bi bi-check-circle-fill text-success fs-1 mb-3 d-block" />
            <h2 className="h4 fw-bold mb-2">¡Pago aprobado y pedido reservado!</h2>
            <p className="badge bg-light text-dark border fs-6 mb-3">
              Orden N° {numeroOrden}
            </p>
            <p className="text-muted mb-3">
              Tus medicamentos han sido descontados del inventario y están listos para retiro en nuestra clínica.
            </p>
            <div className="alert alert-warning small text-start mb-4">
              <i className="bi bi-exclamation-triangle-fill me-2" />
              Recuerda que por el momento solo contamos con <strong>retiro en clínica</strong>. Si alguno de tus medicamentos requiere <strong>receta médica</strong>, deberás presentarla obligatoriamente al momento de retirar.
            </div>
            <div className="d-flex justify-content-center gap-2">
              <Boton
                texto="Volver a Farmacia"
                to="/farmacia"
                className="btn btn-info text-white rounded-pill px-4"
              />
              <Boton
                texto="Ir al Inicio"
                to="/"
                className="btn btn-outline-secondary rounded-pill px-4"
              />
            </div>
          </div>
        ) : items.length === 0 ? (
          /* ESTADO 2: Carrito vacío */
          <div className="card p-5 text-center shadow-sm mx-auto" style={{ maxWidth: '560px' }}>
            <i className="bi bi-cart-x fs-1 text-muted mb-3 d-block" />
            <h2 className="h5 text-muted mb-3">Tu carrito de farmacia está vacío</h2>
            <p className="small text-secondary mb-4">
              Explora nuestro catálogo de antibióticos, antiparasitarios e insumos veterinarios.
            </p>
            <div>
              <Boton
                texto="Explorar Farmacia"
                to="/farmacia"
                className="btn btn-info text-white rounded-pill px-4"
              />
            </div>
          </div>
        ) : pasoPago ? (
          /* ESTADO 3: Simulación de Tarjeta + Advertencia de Retiro y Receta */
          <div className="row g-4 justify-content-center">
            <div className="col-lg-7">
              <div className="card shadow-sm p-4">
                {/* Advertencia destacada */}
                <div className="alert alert-warning d-flex align-items-start gap-3 mb-4" role="alert">
                  <i className="bi bi-exclamation-triangle-fill fs-4 mt-1" />
                  <div>
                    <h3 className="h6 fw-bold mb-1">Importante antes de finalizar tu compra</h3>
                    <p className="small mb-0">
                      Recuerda que solo tenemos <strong>retiro en clínica</strong> por el momento y, si tus pedidos requieren <strong>receta médica</strong>, tendrás que mostrarla al momento de retirar.
                    </p>
                  </div>
                </div>

                <h2 className="h5 fw-bold mb-3">
                  <i className="bi bi-credit-card me-2 text-info" />
                  Datos de Pago
                </h2>

                {errorPago && (
                  <div className="alert alert-danger py-2 small">{errorPago}</div>
                )}

                <form onSubmit={manejarConfirmarPago}>
                  <div className="mb-3">
                    <label className="form-label small fw-bold">Nombre del titular de la tarjeta</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Ej: Nicolas Maduro"
                      value={titular}
                      onChange={(e) => setTitular(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-bold">Número de tarjeta</label>
                    <div className="input-group">
                      <span className="input-group-text bg-white">
                        <i className="bi bi-credit-card-2-front text-muted" />
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="4532 0000 0000 0000"
                        value={numeroTarjeta}
                        onChange={(e) => manejarCambioTarjeta(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="row g-3 mb-4">
                    <div className="col-6">
                      <label className="form-label small fw-bold">Fecha de vencimiento</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="MM/AA"
                        value={expiracion}
                        onChange={(e) => manejarCambioExpiracion(e.target.value)}
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-bold">Código CVV</label>
                      <input
                        type="password"
                        className="form-control"
                        placeholder="123"
                        maxLength={4}
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      />
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center pt-3 border-top">
                    <button
                      type="button"
                      className="btn btn-outline-secondary rounded-pill px-4"
                      onClick={() => {
                        setErrorPago('')
                        setPasoPago(false)
                      }}
                    >
                      <i className="bi bi-arrow-left me-1" />
                      Volver al carrito
                    </button>

                    <button
                      type="submit"
                      className="btn btn-info text-white rounded-pill px-4 fw-bold"
                    >
                      <i className="bi bi-lock-fill me-1" />
                      Pagar ${totalGeneral.toLocaleString('es-CL')}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Resumen lateral durante el pago */}
            <div className="col-lg-4">
              <div className="card shadow-sm p-4">
                <h2 className="h6 fw-bold mb-3">Detalle de tu pedido</h2>
                <ul className="list-unstyled small mb-3">
                  {items.map(({ medicamento, cantidad }) => (
                    <li key={medicamento.id} className="d-flex justify-content-between mb-2">
                      <span>
                        {medicamento.nombre} <b>x{cantidad}</b>
                      </span>
                      <span>${(medicamento.precio * cantidad).toLocaleString('es-CL')}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-top pt-3 d-flex justify-content-between align-items-center">
                  <span className="fw-bold">Total</span>
                  <span className="fw-bold fs-5 text-info">
                    ${totalGeneral.toLocaleString('es-CL')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ESTADO 4: Tabla con productos y resumen */
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="card shadow-sm p-3">
                <div className="table-responsive">
                  <table className="table align-middle mb-0">
                    <thead>
                      <tr>
                        <th>Medicamento</th>
                        <th>Precio</th>
                        <th className="text-center">Cantidad</th>
                        <th className="text-end">Subtotal</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {items.map(({ medicamento, cantidad }) => (
                        <tr key={medicamento.id}>
                          <td>
                            <div className="fw-bold">{medicamento.nombre}</div>
                            <div className="small text-muted">
                              {medicamento.presentacion} · Cód: {medicamento.codigo}
                            </div>
                          </td>
                          <td>${medicamento.precio.toLocaleString('es-CL')}</td>
                          <td className="text-center">
                            <div className="btn-group btn-group-sm" role="group">
                              <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() =>
                                  actualizarCantidadCarritoFarmacia(medicamento.id, cantidad - 1)
                                }
                              >
                                -
                              </button>
                              <span className="btn btn-light disabled fw-bold">{cantidad}</span>
                              <button
                                type="button"
                                className="btn btn-outline-secondary"
                                disabled={cantidad >= medicamento.stock}
                                onClick={() =>
                                  actualizarCantidadCarritoFarmacia(medicamento.id, cantidad + 1)
                                }
                              >
                                +
                              </button>
                            </div>
                            <div className="small text-muted mt-1">
                              Máx: {medicamento.stock}
                            </div>
                          </td>
                          <td className="text-end fw-bold">
                            ${(medicamento.precio * cantidad).toLocaleString('es-CL')}
                          </td>
                          <td className="text-end">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger rounded-pill"
                              title="Quitar medicamento"
                              onClick={() => eliminarDelCarritoFarmacia(medicamento.id)}
                            >
                              <i className="bi bi-trash" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                  <Boton
                    texto="Seguir comprando"
                    to="/farmacia"
                    className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                  />
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm rounded-pill px-3"
                    onClick={vaciarCarritoFarmacia}
                  >
                    <i className="bi bi-trash3 me-1" />
                    Vaciar carrito
                  </button>
                </div>
              </div>
            </div>

            {/* Resumen del pedido */}
            <div className="col-lg-4">
              <div className="card shadow-sm p-4">
                <h2 className="h5 fw-bold mb-3">Resumen del Pedido</h2>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Productos ({totalUnidades} unid.)</span>
                  <span>${totalGeneral.toLocaleString('es-CL')}</span>
                </div>
                <div className="d-flex justify-content-between mb-3 pb-3 border-bottom">
                  <span className="text-muted">Modalidad</span>
                  <span className="badge bg-info text-white rounded-pill">Retiro en Clínica</span>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <span className="fw-bold fs-5">Total a pagar</span>
                  <span className="fw-bold fs-4 text-info">
                    ${totalGeneral.toLocaleString('es-CL')}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-info text-white w-100 rounded-pill fw-bold"
                  onClick={() => setPasoPago(true)}
                >
                  <i className="bi bi-credit-card me-2" />
                  Continuar al pago
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default CarritoFarmacia
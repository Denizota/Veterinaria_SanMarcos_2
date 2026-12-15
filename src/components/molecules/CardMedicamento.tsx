import { useState } from 'react'
import { Medicamento } from '../../types'
import { agregarAlCarritoFarmacia } from '../../services/dataService'

// 1. Props del componente: recibe un objeto de tipo Medicamento.
interface CardMedicamentoProps {
  medicamento: Medicamento
}

function CardMedicamento({ medicamento }: CardMedicamentoProps) {
  const [feedback, setFeedback] = useState<{ ok: boolean; texto: string } | null>(null)

  // Determina si el medicamento se está quedando sin stock (ej: menos de 20 unidades)
  const pocoStock = medicamento.stock < 20
  const agotado = medicamento.stock <= 0

  const manejarAgregar = () => {
    const resultado = agregarAlCarritoFarmacia(medicamento)
    setFeedback({
      ok: resultado.ok,
      texto: resultado.ok ? '¡Agregado!' : resultado.mensaje,
    })

    setTimeout(() => {
      setFeedback(null)
    }, 1800)
  }

  return (
    <div className="cart-card card h-100 d-flex flex-column justify-content-between">
      <div>
        {/* Encabezado con categoría y estado del stock */}
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="svc-species">{medicamento.categoria}</span>

          {/* Badge dinámico de stock: rojo si hay poco stock, verde si está bien */}
          <span className={`badge ${pocoStock ? 'bg-danger' : 'bg-success'}`}>
            {!agotado ? `Stock: ${medicamento.stock}` : 'Agotado'}
          </span>
        </div>

        <h3 className="h5 fw-bold mb-1">{medicamento.nombre}</h3>

        {/* Principio activo */}
        {medicamento.principioActivo?.trim() && (
          <p className="small text-muted mb-2">
            <i className="bi bi-capsule me-1" />
            <b>Principio activo:</b> {medicamento.principioActivo}
          </p>
        )}

        {/* Presentación y especie */}
        {(medicamento.presentacion?.trim() || medicamento.especie?.trim()) && (
          <div className="small text-secondary mb-3">
            {medicamento.presentacion?.trim() && (
              <div><b>Presentación:</b> {medicamento.presentacion}</div>
            )}
            {medicamento.especie?.trim() && (
              <div><b>Uso en:</b> {medicamento.especie}</div>
            )}
          </div>
        )}
      </div>

      {/* Precio, código de referencia y botón de carrito */}
      <div className="pt-3 border-top">
        <div className="d-flex justify-content-between align-items-center mb-2">
          {medicamento.codigo?.trim() ? (
            <span className="small text-muted">Cód: {medicamento.codigo}</span>
          ) : (
            <span />
          )}
          <span className="svc-price fw-bold">${medicamento.precio.toLocaleString('es-CL')}</span>
        </div>

        <button
          type="button"
          className={`btn w-100 btn-sm rounded-pill fw-semibold ${
            feedback
              ? feedback.ok
                ? 'btn-success'
                : 'btn-warning'
              : 'btn-info text-white'
          }`}
          disabled={agotado}
          onClick={manejarAgregar}
        >
          {agotado ? (
            'Sin stock'
          ) : feedback ? (
            <>
              <i className={`bi ${feedback.ok ? 'bi-check-lg' : 'bi-exclamation-circle'} me-1`} />
              {feedback.texto}
            </>
          ) : (
            <>
              <i className="bi bi-cart-plus me-1" />
              Agregar al carrito
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default CardMedicamento
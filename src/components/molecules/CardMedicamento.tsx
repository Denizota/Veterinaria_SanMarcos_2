import { useEffect, useState } from 'react'
import { Medicamento } from '../../types'
import { agregarAlCarritoFarmacia } from '../../services/dataService'

const IMAGEN_POR_DEFECTO = '/img/farmacia/default-medicamento.jpg'

// 1. Props del componente: recibe un objeto de tipo Medicamento.
interface CardMedicamentoProps {
  medicamento: Medicamento
}

function CardMedicamento({ medicamento }: CardMedicamentoProps) {
  const [feedback, setFeedback] = useState<{ ok: boolean; texto: string } | null>(null)
  const [imgSrc, setImgSrc] = useState<string>(
    medicamento.imagen?.trim() || IMAGEN_POR_DEFECTO,
  )

  useEffect(() => {
    setImgSrc(medicamento.imagen?.trim() || IMAGEN_POR_DEFECTO)
  }, [medicamento.id, medicamento.imagen])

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

        {/* Imagen del medicamento con respaldo si viene vacía o falla */}
        <div className="mb-3 text-center">
          <img
            src={imgSrc}
            alt={medicamento.nombre}
            className="img-fluid rounded"
            style={{ height: '140px', objectFit: 'contain' }}
            onError={() => setImgSrc(IMAGEN_POR_DEFECTO)}
          />
        </div>

        <h3 className="h5 fw-bold mb-1">{medicamento.nombre}</h3>

        {/* Principio activo y presentación médica */}
        <p className="small text-muted mb-2">
          <i className="bi bi-capsule me-1" />
          <b>Principio activo:</b> {medicamento.principioActivo}
        </p>

        <div className="small text-secondary mb-3">
          <div><b>Presentación:</b> {medicamento.presentacion}</div>
          <div><b>Uso en:</b> {medicamento.especie}</div>
        </div>
      </div>

      {/* Precio, código de referencia y botón de carrito */}
      <div className="pt-3 border-top">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="small text-muted">Cód: {medicamento.codigo}</span>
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
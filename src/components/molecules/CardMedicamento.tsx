import { Medicamento } from '../../types'

// 1. Props del componente: recibe un objeto de tipo Medicamento.
interface CardMedicamentoProps {
  medicamento: Medicamento
}

function CardMedicamento({ medicamento }: CardMedicamentoProps) {
  // Determina si el medicamento se está quedando sin stock (ej: menos de 20 unidades)
  const pocoStock = medicamento.stock < 20

  return (
    <div className="cart-card card h-100 d-flex flex-column justify-content-between">
      <div>
        {/* Encabezado con categoría y estado del stock */}
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="svc-species">{medicamento.categoria}</span>
          
          {/* Badge dinámico de stock: rojo si hay poco stock, verde si está bien */}
          <span className={`badge ${pocoStock ? 'bg-danger' : 'bg-success'}`}>
            {medicamento.stock > 0 ? `Stock: ${medicamento.stock}` : 'Agotado'}
          </span>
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

      {/* Precio y código de referencia */}
      <div className="pt-3 border-top d-flex justify-content-between align-items-center">
        <span className="small text-muted">Cód: {medicamento.codigo}</span>
        <span className="svc-price fw-bold">${medicamento.precio.toLocaleString('es-CL')}</span>
      </div>
    </div>
  )
}

export default CardMedicamento
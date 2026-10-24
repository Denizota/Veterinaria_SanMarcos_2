import type { Servicio } from '../../types'

interface ItemCarritoProps {
  servicio: Servicio
  alQuitar: (id: number) => void
}

// Molécula: una fila del carrito de reserva con su botón "Quitar".
function ItemCarrito({ servicio, alQuitar }: ItemCarritoProps) {
  return (
    <div className="cart-item d-flex align-items-center justify-content-between gap-3">
      <div>
        <div className="fw-bold">{servicio.nombre}</div>
        <div className="small text-secondary">${servicio.precio.toLocaleString('es-CL')}</div>
      </div>
      <button
        type="button"
        className="btn btn-sm btn-outline-danger rounded-pill"
        onClick={() => alQuitar(servicio.id)}
        aria-label={`Quitar ${servicio.nombre}`}
      >
        Quitar
      </button>
    </div>
  )
}

export default ItemCarrito

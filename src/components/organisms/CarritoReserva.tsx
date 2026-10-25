

/*import type { ItemReserva } from '../../types'
import ItemCarrito from '../molecules/ItemCarrito'

interface CarritoReservaProps {
  items: ItemReserva[]
  total: number
  alQuitar: (id: number) => void
}


function CarritoReserva({ items, total, alQuitar }: CarritoReservaProps) {
  return (
    <div className="card cart-card">
      <h3 className="h5 mb-3">Mis reservas</h3>
      {items.length === 0 ? (
        <div className="cart-empty">
          <div className="big" aria-hidden="true"><i className="bi bi-bag" /></div>
          <p className="mb-0">No hay nada seleccionado todavía.<br />Agrega servicios desde el catálogo.</p>
        </div>
      ) : (
        <>
          {items.map((item) => (
            <ItemCarrito key={item.servicio.id} servicio={item.servicio} alQuitar={alQuitar} />
          ))}
          <div className="cart-total">
            <span>Total</span>
            <span>${total.toLocaleString('es-CL')}</span>
          </div>
        </>
      )}
    </div>
  )
}

export default CarritoReserva
*/

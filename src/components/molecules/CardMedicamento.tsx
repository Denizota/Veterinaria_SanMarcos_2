import { useState } from 'react'
import { Medicamento } from '../../types'
import { agregarAlCarritoFarmacia } from '../../services/dataService'
import { useAuth } from '../../context/AuthContext'

interface CardMedicamentoProps {
  medicamento: Medicamento
  alAgregar?: () => void
}

function CardMedicamento({ medicamento, alAgregar }: CardMedicamentoProps) {
  const { usuario } = useAuth()
  const [cantidad, setCantidad] = useState<number>(1)
  const pocoStock = medicamento.stock < 20

  const handleAgregar = () => {
    if (!usuario) {
      alert('Debes iniciar sesión para agregar medicamentos al carrito.')
      return
    }

    const resultado = agregarAlCarritoFarmacia(medicamento, cantidad)
    alert(resultado.mensaje)
    if (resultado.exito && alAgregar) {
      alAgregar()
    }
  }

  return (
    <div className="cart-card card h-100 d-flex flex-column justify-content-between p-3">
      <div>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="svc-species">{medicamento.categoria}</span>
          <span className={`badge ${pocoStock ? 'bg-danger' : 'bg-success'}`}>
            {medicamento.stock > 0 ? `Stock: ${medicamento.stock}` : 'Agotado'}
          </span>
        </div>

        <h3 className="h5 fw-bold mb-1">{medicamento.nombre}</h3>

        <p className="small text-muted mb-2">
          <i className="bi bi-capsule me-1" />
          <b>Principio activo:</b> {medicamento.principioActivo}
        </p>

        <div className="small text-secondary mb-3">
          <div><b>Presentación:</b> {medicamento.presentacion}</div>
          <div><b>Uso en:</b> {medicamento.especie}</div>
        </div>
      </div>

      <div>
        <div className="pt-3 border-top d-flex justify-content-between align-items-center mb-3">
          <span className="small text-muted">Cód: {medicamento.codigo}</span>
          <span className="svc-price fw-bold">${medicamento.precio.toLocaleString('es-CL')}</span>
        </div>

        <div className="d-flex gap-2 align-items-center">
          <input
            type="number"
            min="1"
            max={medicamento.stock || 1}
            value={cantidad}
            onChange={(e) => setCantidad(Math.max(1, parseInt(e.target.value) || 1))}
            className="form-control form-control-sm text-center"
            style={{ width: '60px' }}
            disabled={medicamento.stock <= 0}
          />
          <button
            type="button"
            onClick={handleAgregar}
            disabled={medicamento.stock <= 0}
            className="btn btn-brand btn-sm flex-grow-1 fw-bold"
          >
            {medicamento.stock > 0 ? 'Agregar al Carrito' : 'Agotado'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default CardMedicamento
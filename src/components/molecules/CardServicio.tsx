import { Link } from 'react-router'
import { Servicio } from '../../types'
import Imagen from '../atoms/Imagen'

// 1. Definimos la interfaz de las Props (propiedades). 
// Indicamos que este componente DEBE recibir un objeto de tipo 'Servicio'.
interface CardServicioProps {
  servicio: Servicio
}

function CardServicio({ servicio }: CardServicioProps) {
  return (
    // 'd-flex flex-column justify-content-between': Clases de Bootstrap.
    // Garantizan que si unas tarjetas tienen más texto que otras, los botones queden alineados abajo.
    <div className="svc-card d-flex flex-column justify-content-between">
      <div>
        {/* Átomo Imagen: si la ruta de la foto falla, el átomo activa su estado 'onError' y muestra un texto alternativo */}
        <Imagen imagen={servicio.imagen} alt={servicio.nombre} className="svc-thumb" />
        
        {/* Especie a la que aplica el servicio (Perro, Gato, Exótico, etc.) */}
        <span className="svc-species">{servicio.especie}</span>
        
        <h3 className="h5 mt-1 mb-2">{servicio.nombre}</h3>
        <p className="small text-muted mb-2">{servicio.descripcion}</p>
      </div>

      <div>
        <div className="d-flex justify-content-between align-items-center mb-3">
          {/* 'toLocaleString('es-CL')': Formatea el número a moneda chilena (ej: 15000 -> 15.000) */}
          <span className="svc-price fw-bold">${servicio.precio.toLocaleString('es-CL')}</span>
          
          <span className="svc-dur">
            <i className="bi bi-clock me-1" />{servicio.duracion}
          </span>
        </div>

        {/* Link dinámico: Redirige a la ruta '/servicios/:id' pasando la ID de este servicio específico */}
        <Link to={`/servicios/${servicio.id}`} className="btn btn-brand w-100 text-center">
          Ver detalles
        </Link>
      </div>
    </div>
  )
}

export default CardServicio
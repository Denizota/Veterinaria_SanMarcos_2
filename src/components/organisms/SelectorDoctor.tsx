import { useState } from 'react'
import type { Doctor } from '../../types'
import Imagen from '../atoms/Imagen'

interface SelectorDoctorProps {
  doctores: Doctor[]
  seleccionado: Doctor | null
  alElegir: (doctor: Doctor) => void
}

function SelectorDoctor({ doctores, seleccionado, alElegir }: SelectorDoctorProps) {
  const [abierto, setAbierto] = useState(false)
  return (
    <div className="auth-field">
      <label>Seleccionar doctor</label>
      <button
        type="button"
        className="form-control text-start d-flex justify-content-between align-items-center"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
      >
        <span>{seleccionado ? seleccionado.nombre : 'Elige un profesional…'}</span>
        <i className={`bi bi-chevron-${abierto ? 'up' : 'down'}`} />
      </button>
      {abierto && (
        <div className="doctor-pick mt-2">
          {doctores.map((d) => (
            <div
              key={d.id}
              role="button"
              tabIndex={0}
              className={`doctor-opt ${seleccionado?.id === d.id ? 'sel' : ''}`}
              onClick={() => { alElegir(d); setAbierto(false) }}
              onKeyDown={(e) => { if (e.key === 'Enter') { alElegir(d); setAbierto(false) } }}
            >
              <Imagen imagen={d.imagen} alt={d.nombre} className="d-avatar" />
              <span>
                <b>{d.nombre}</b>
                <br />
                <small className="text-secondary">{d.especialidad}</small>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SelectorDoctor

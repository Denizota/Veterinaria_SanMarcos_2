import { useState } from 'react'
import CampoFormulario from '../molecules/CampoFormulario'
import Mensaje from '../atoms/Mensaje'

const motivos = ['Consulta general', 'Reservar hora', 'Farmacia', 'Urgencia', 'Otro']

// Organismo: formulario de contacto con validaciones por campo.
function FormularioContacto() {
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [telefono, setTelefono] = useState('')
  const [motivo, setMotivo] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [errores, setErrores] = useState<Record<string, string>>({})
  const [ok, setOk] = useState(false)

  const validar = () => {
        const e: Record<string, string> = {}
        if (!nombre.trim()) e.nombre = 'Debe ingresar su nombre.'
        if (!correo.trim()) e.correo = 'Debe ingresar su correo.'
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) e.correo = 'Ingrese un correo válido.'
        if (!motivo) e.motivo = 'Selecciona un motivo de consulta.'
        if (mensaje.trim().length < 5) e.mensaje = 'Escribe un mensaje de al menos 5 caracteres.'
        return e
  }

  const enviar = (ev: React.FormEvent) => {
        ev.preventDefault()
        const e = validar()
        setErrores(e)
        setOk(Object.keys(e).length === 0)
        if (!Object.keys(e).length) {
        setNombre(''); setCorreo(''); setTelefono(''); setMotivo(''); setMensaje('')
        }
  }

  return (
    <form onSubmit={enviar} noValidate>
        {ok && <Mensaje tipo="exito" texto="¡Gracias! Te responderemos muy pronto." />}
        <CampoFormulario etiqueta="Nombre completo" tipo="text" nombre="contacto-nombre" valor={nombre} alCambiar={setNombre} placeholder="Ej: Juan Pérez" error={errores.nombre} />
        <div className="row g-3">
            <div className="col-sm-6">
            <CampoFormulario etiqueta="Correo electrónico" tipo="email" nombre="contacto-correo" valor={correo} alCambiar={setCorreo} placeholder="ejemplo@correo.cl" error={errores.correo} />
            </div>
            <div className="col-sm-6">
            <CampoFormulario etiqueta="Teléfono" tipo="tel" nombre="contacto-telefono" valor={telefono} alCambiar={setTelefono} placeholder="Ej: +56 9 1234 5678" />
            </div>
        </div>
        <div className="auth-field">
            <label htmlFor="contacto-motivo">Motivo de consulta</label>
            <select
            id="contacto-motivo"
            className="form-select"
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            >
            <option value="">Selecciona una opción</option>
            {motivos.map((m) => (
                <option key={m}>{m}</option>
            ))}
            </select>
            {errores.motivo && <div className="text-danger small mt-1" role="alert">{errores.motivo}</div>}
        </div>
        <div className="auth-field">
            <label htmlFor="contacto-mensaje">Mensaje</label>
            <textarea
            id="contacto-mensaje"
            className="form-control"
            rows={4}
            value={mensaje}
            placeholder="Escribe aquí tu consulta o mensaje..."
            onChange={(e) => setMensaje(e.target.value)}
            />
            {errores.mensaje && <div className="text-danger small mt-1" role="alert">{errores.mensaje}</div>}
        </div>
        <button type="submit" className="btn btn-brand w-100">
            Enviar consulta
        </button>
        </form>
    )
}

export default FormularioContacto

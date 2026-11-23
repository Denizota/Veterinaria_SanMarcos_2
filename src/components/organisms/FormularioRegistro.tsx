import { useState } from 'react'
import { crearUsuario } from '../../services/dataService'
import Mensaje from '../atoms/Mensaje'
import CampoFormulario from '../molecules/CampoFormulario'

function formatearRun(valor: string): string {
  const limpio = valor.replace(/[^0-9kK]/g, '').toUpperCase().slice(0, 9)
  if (limpio.length <= 1) return limpio
  const cuerpo = limpio.slice(0, -1)
  const dv = limpio.slice(-1)
  const cuerpoFormateado = cuerpo.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `${cuerpoFormateado}-${dv}`
}

function validarRunChileno(run: string): boolean {
  const limpio = run.replace(/[^0-9kK]/g, '').toUpperCase()
  if (limpio.length < 8) return false

  const cuerpo = limpio.slice(0, -1)
  const dv = limpio.slice(-1)

  let suma = 0
  let multiplicador = 2

  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += Number(cuerpo[i]) * multiplicador
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1
  }

  const resto = 11 - (suma % 11)
  const dvEsperado = resto === 11 ? '0' : resto === 10 ? 'K' : String(resto)
  return dv === dvEsperado
}

function FormularioRegistro({ alCrear }: { alCrear: () => void }) {
  const [run, setRun] = useState('')
  const [correo, setCorreo] = useState('')
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')
  const [repite, setRepite] = useState('')
  const [verClave, setVerClave] = useState(false)
  const [ok, setOk] = useState(false)
  const [errores, setErrores] = useState<Record<string, string>>({})

  const validar = () => {
    const e: Record<string, string> = {}
    if (!run.trim()) e.run = 'Ingresa tu RUN.'
    else if (!validarRunChileno(run)) e.run = 'El RUN ingresado no es válido.'
    if (!correo.trim()) e.correo = 'Ingresa tu correo.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) e.correo = 'El correo no es válido.'
    if (!usuario.trim()) e.usuario = 'Ingresa tu nombre de usuario.'
    if (clave.length < 6) e.clave = 'La contraseña debe tener al menos 6 caracteres.'
    if (repite !== clave) e.repite = 'Las contraseñas no coinciden.'
    return e
  }

  const enviar = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validar()
    setErrores(e)
    if (Object.keys(e).length) {
      setOk(false)
      return
    }

    try {
      crearUsuario({
        run: run.trim(),
        nombre: usuario.trim(),
        apellidos: '',
        correo: correo.trim(),
        clave,
        rol: 'dueno',
      })
    } catch (error) {
      setOk(false)
      setErrores({ correo: (error as Error).message })
      return
    }

    setOk(true)
    setRun('')
    setCorreo('')
    setUsuario('')
    setClave('')
    setRepite('')
    alCrear()
  }

  return (
    <form onSubmit={enviar} noValidate>
      {ok && <Mensaje tipo="exito" texto="¡Cuenta creada! Ya puedes iniciar sesión." />}
      <CampoFormulario
        etiqueta="RUN"
        tipo="text"
        nombre="reg-run"
        valor={run}
        alCambiar={(v) => setRun(formatearRun(v))}
        placeholder="Ej: 12.345.678-9"
        error={errores.run}
      />
      <CampoFormulario
        etiqueta="E-mail"
        tipo="email"
        nombre="reg-correo"
        valor={correo}
        alCambiar={setCorreo}
        error={errores.correo}
      />
      <CampoFormulario
        etiqueta="Nombre de usuario"
        tipo="text"
        nombre="reg-usuario"
        valor={usuario}
        alCambiar={setUsuario}
        error={errores.usuario}
      />
      <div className="auth-field">
        <label htmlFor="reg-clave">Contraseña</label>
        <div className="auth-input">
          <input
            id="reg-clave"
            type={verClave ? 'text' : 'password'}
            className="form-control"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
          />
          <button
            type="button"
            className="auth-eye"
            aria-label="Mostrar contraseña"
            onClick={() => setVerClave((v) => !v)}
          >
            <i className={`bi ${verClave ? 'bi-eye-slash' : 'bi-eye'}`} />
          </button>
        </div>
        {errores.clave && (
          <div className="text-danger small mt-1" role="alert">
            {errores.clave}
          </div>
        )}
      </div>
      <div className="auth-field">
        <label htmlFor="reg-repite">Repetir contraseña</label>
        <div className="auth-input">
          <input
            id="reg-repite"
            type={verClave ? 'text' : 'password'}
            className="form-control"
            value={repite}
            onChange={(e) => setRepite(e.target.value)}
          />
          <button
            type="button"
            className="auth-eye"
            aria-label="Mostrar contraseña"
            tabIndex={-1}
            onClick={() => setVerClave((v) => !v)}
          >
            <i className={`bi ${verClave ? 'bi-eye-slash' : 'bi-eye'}`} />
          </button>
        </div>
        {errores.repite && (
          <div className="text-danger small mt-1" role="alert">
            {errores.repite}
          </div>
        )}
      </div>
      <button type="submit" className="btn btn-brand w-100">
        Registrarse
      </button>
      <div className="auth-divider">Crea tu cuenta con</div>
      <div className="auth-social d-flex gap-3">
        <button type="button" aria-label="Facebook">
          <i className="bi bi-facebook" />
        </button>
        <button type="button" aria-label="Google">
          <i className="bi bi-google" />
        </button>
        <button type="button" aria-label="X">
          <i className="bi bi-twitter-x" />
        </button>
        <button type="button" aria-label="LinkedIn">
          <i className="bi bi-linkedin" />
        </button>
      </div>
    </form>
  )
}

export default FormularioRegistro
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router'
import Mensaje from '../atoms/Mensaje'
import CampoFormulario from '../molecules/CampoFormulario'


function FormularioLogin() {
    const { iniciarSesion } = useAuth()
    const navegar = useNavigate()
    const [correo, setCorreo] = useState('')
    const [clave, setClave] = useState('')
    const [verClave, setVerClave] = useState(false)
    const [errores, setErrores] = useState<{ correo?: string; clave?: string; general?: string }>({})

    const validar = () => {
        const e: typeof errores = {}
        if (!correo.trim()) e.correo = 'Ingresa tu correo.'
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) e.correo = 'El correo no es válido.'
        if (!clave) e.clave = 'Ingresa tu contraseña.'
        return e
    }

    const enviar = (ev: React.FormEvent) => {
        ev.preventDefault()
        const e = validar()
        if (Object.keys(e).length) {
        setErrores(e)
        return
        }
        const usuario = iniciarSesion(correo, clave)
        if (!usuario) {
        setErrores({ general: 'Correo o contraseña incorrectos.' })
        return
        }
        navegar(usuario.rol === 'admin' ? '/admin' : '/reservar')
    }

    return (
        <form onSubmit={enviar} noValidate>
        {errores.general && <Mensaje tipo="error" texto={errores.general} />}
        <CampoFormulario
            etiqueta="E-mail"
            tipo="email"
            nombre="login-correo"
            valor={correo}
            alCambiar={setCorreo}
            error={errores.correo}
        />
        <div className="auth-field">
            <label htmlFor="login-clave">Contraseña</label>
            <div className="auth-input">
            <input
                id="login-clave"
                type={verClave ? 'text' : 'password'}
                className="form-control"
                value={clave}
                onChange={(e) => setClave(e.target.value)}
            />
            <button
                type="button"
                className="auth-eye"
                aria-label={verClave ? 'Ocultar contraseña' : 'Mostrar contraseña'}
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
        <div className="text-end mb-3">
            <span className="auth-link">¿Olvidaste tu contraseña?</span>
        </div>
        <button type="submit" className="btn btn-brand w-100">
            Iniciar sesión
        </button>
        <div className="auth-divider">Acceso rápido con</div>
        <div className="auth-social d-flex gap-3">
            <button type="button" aria-label="Facebook"><i className="bi bi-facebook" /></button>
            <button type="button" aria-label="Google"><i className="bi bi-google" /></button>
            <button type="button" aria-label="X"><i className="bi bi-twitter-x" /></button>
            <button type="button" aria-label="LinkedIn"><i className="bi bi-linkedin" /></button>
        </div>
        <p className="auth-hint">
            Demo — admin: <b>admin@vetsanmarcos.cl / admin123</b> · cliente: <b>cliente@vetsanmarcos.cl / cliente123</b>
        </p>
        </form>
    )
}

export default FormularioLogin

import { useState, FormEvent } from 'react'
import FormularioLogin from '../components/organisms/FormularioLogin'
import FormularioRegistro from '../components/organisms/FormularioRegistro'
import Imagen from '../components/atoms/Imagen'


function Auth() {
  const [pestana, setPestana] = useState<'login' | 'registro'>('login')

  //aca solo lo dividi entre el organismo y la pagina ok !!
  return (
    <div className="auth-shell">
      <div className="auth-form-side d-flex flex-column justify-content-center">
        <div className="auth-brand d-flex align-items-center gap-3">
          <span className="brand-mark" aria-hidden="true"><i className="bi bi-heart-pulse-fill" /></span>
          <span className="brand-text">Veterinaria<b>San Marcos</b></span>
        </div>

        <div className="auth-tabs d-flex gap-4 mb-4">
          <button
            type="button"
            className={`auth-tab ${pestana === 'registro' ? 'active' : ''}`}
            onClick={() => setPestana('registro')}
          >
            Registrarse
          </button>
          <button
            type="button"
            className={`auth-tab ${pestana === 'login' ? 'active' : ''}`}
            onClick={() => setPestana('login')}
          >
            Iniciar sesión
          </button>
        </div>

        {pestana === 'login' ? (
          <FormularioLogin />
        ) : (
          <FormularioRegistro alCrear={() => setTimeout(() => setPestana('login'), 1200)} />
        )}
      </div>

      <div className="auth-art" aria-hidden="true">
        <Imagen imagen="/img/foto_login.jpg" alt="" className="auth-art-photo" />
        <div className="auth-art-fade" />
      </div>
    </div>
  )
}


export default Auth




/*function Auth() {
  const { iniciarSesion } = useAuth()
  const navegar = useNavigate()

  // Estados locales para controlar los campos de texto
  const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!correo.trim() || !clave.trim()) {
      setError('Por favor ingresa tu correo y contraseña.')
      return
    }

    // Intentar iniciar sesión en el AuthContext
    const exito = iniciarSesion(correo, clave)

    if (exito) {
      // Redirige al panel de administración si el login fue exitoso
      navegar('/admin')
    } else {
      setError('Credenciales inválidas. Revisa tu correo o contraseña.')
    }
  }

  return (
    <section className="section-pad">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card border-0 shadow-sm p-4 p-md-5 rounded-4">
              <div className="text-center mb-4">
                <h1 className="h3 fw-bold">Iniciar Sesión</h1>
                <p className="small text-muted">Accede al panel de Veterinaria San Marcos</p>
              </div>

              {error && (
                <div className="mb-3">
                  <Mensaje tipo="error" texto={error} />
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold small text-muted">Correo Electrónico</label>
                  <input
                    type="email"
                    className="form-control"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    placeholder="admin@vetsanmarcos.cl"
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-bold small text-muted">Contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    value={clave}
                    onChange={(e) => setClave(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>

                <button type="submit" className="btn btn-brand w-100 py-2 fw-bold">
                  Ingresar
                </button>
              </form>

              <div className="mt-4 p-3 bg-light rounded-3 small text-muted">
                
                
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
*/

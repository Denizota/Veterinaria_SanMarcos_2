
import { Link } from 'react-router'
import { useAuth } from '../../context/AuthContext'




function Footer() {
  const { esAdmin } = useAuth()
  return (
    <footer className={`footer mt-auto ${esAdmin ? 'foot-admin' : ''}`}>
        <div className="container">
            <div className="row gy-4 align-items-center">
            <div className="col-md-4">
                <div className="brand d-flex align-items-center gap-2">
                <span className="brand-mark" aria-hidden="true"><i className="bi bi-heart-pulse-fill" /></span>
                <p className="mb-0">
                    Veterinaria San Marcos
                    <br />
                    <small style={{ opacity: 0.75 }}>Rancagua · desde 2009</small>
                </p>
                </div>
            </div>
            <div className="col-md-4">
                <nav className="d-flex flex-wrap gap-3">
                <Link to="/servicios">Servicios</Link>
                <Link to="/farmacia">Farmacia</Link>
                <Link to="/nosotros">Nosotros</Link>
                <Link to="/reservar">Reservar hora</Link>
                <Link to="/contacto">Contacto</Link>
                </nav>
            </div>
            <div className="col-md-4 text-md-end">
                <p className="footer-note mb-0">
                Hecho con <i className="bi bi-heart-fill text-success" aria-hidden="true" /> para las mascotas de Rancagua.
                <br />
                © 2026 Veterinaria San Marcos. Todos los derechos reservados.
                </p>
            </div>
            </div>
        </div>
        </footer>
    )
}

export default Footer

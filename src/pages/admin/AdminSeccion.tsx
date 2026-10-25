import type { ReactNode } from 'react'
import { Link } from 'react-router';


function AdminSeccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="section-pad">
      <div className="container">
        <Link to="/admin" className="auth-link">← Volver al panel</Link>
        <h2 className="section-title mt-2 mb-4">{titulo}</h2>
        {children}
      </div>
    </section>
  )
}

export default AdminSeccion

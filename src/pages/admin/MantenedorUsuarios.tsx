import { useState } from 'react'
import {
  actualizarUsuario,
  crearUsuario,
  eliminarUsuario,
  obtenerUsuarios,
} from '../../services/dataService'
import type { Rol, Usuario } from '../../types'
import Mensaje from '../../components/atoms/Mensaje'
import CampoFormulario from '../../components/molecules/CampoFormulario'

interface FormState {
  run: string
  nombre: string
  apellidos: string
  correo: string
  clave: string
  rol: Rol
}

const vacio: FormState = { run: '', nombre: '', apellidos: '', correo: '', clave: '', rol: 'dueno' }



function MantenedorUsuarios() {
  const [usuarios, setUsuarios] = useState(() => obtenerUsuarios())
  const [form, setForm] = useState<FormState>(vacio)
  const [editando, setEditando] = useState<number | null>(null)
  const [error, setError] = useState('')

  const set = (campo: keyof FormState) => (valor: string) =>
    setForm((f) => ({ ...f, [campo]: valor }))

  const cargar = (u: Usuario) => {
    setEditando(u.id)
    setForm({ 
      run: u.run, 
      nombre: u.nombre, 
      apellidos: u.apellidos, 
      correo: u.correo, 
      clave: u.clave, 
      rol: u.rol 
    })
  }
  const limpiar = () => { 
    setEditando(null); 
    setForm(vacio); setError('') 
  }

  const guardar = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!form.run.trim() || !form.nombre.trim() || !form.correo.trim()) {
      setError('RUN, nombre y correo son obligatorios.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) {
      setError('El correo no es válido.')
      return
    }
    setError('')
    try {
      if (editando) actualizarUsuario(editando, form)
      else crearUsuario(form)
    } catch (error) {
      setError((error as Error).message)
      return
    }
    setUsuarios(obtenerUsuarios())
    limpiar()
  }

  return (
    <div className="row g-4">
      <div className="col-lg-7">
        <h3 className="h5 mb-3">Usuarios registrados</h3>
        <div className="table-wrap">
          <table className="table table-admin mb-0 align-middle">
            <thead>
              <tr>
                <th>RUN</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Tipo</th>
                <th className="text-end">Acción</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td>{u.run}</td>
                  <td>{u.nombre} {u.apellidos}</td>
                  <td>{u.correo}</td>
                  <td><span className="badge rounded-pill pill-cat">{u.rol === 'admin' ? 'Admin' : 'Dueño'}</span></td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-secondary rounded-pill me-1" onClick={() => cargar(u)}>Editar</button>
                    <button className="btn btn-sm btn-outline-danger rounded-pill" onClick={() => { 
                      eliminarUsuario(u.id); setUsuarios(obtenerUsuarios()) 
                      }}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="col-lg-5">
        <div className="card cart-card">
          <h3 className="h5 mb-3">{editando ? 'Editar usuario' : 'Crear usuario'}</h3>
          {error && <div className="mb-3"><Mensaje tipo="error" texto={error} /></div>}
          
          <CampoFormulario etiqueta="RUN (sin puntos ni guion)" tipo="text" nombre="u-run" valor={form.run} alCambiar={set('run')} />
          
          <CampoFormulario etiqueta="Nombre" tipo="text" nombre="u-nombre" valor={form.nombre} alCambiar={set('nombre')} />
          
          <CampoFormulario etiqueta="Apellidos" tipo="text" nombre="u-apellidos" valor={form.apellidos} alCambiar={set('apellidos')} />
          
          <CampoFormulario etiqueta="Correo electrónico" tipo="email" nombre="u-correo" valor={form.correo} alCambiar={set('correo')} />
          
          <CampoFormulario etiqueta="Contraseña" tipo="text" nombre="u-clave" valor={form.clave} alCambiar={set('clave')} />
          <div className="auth-field">
            <label htmlFor="u-rol">Tipo de usuario</label>
            <select id="u-rol" className="form-select" value={form.rol} onChange={(e) => setForm((f) => ({ ...f, rol: e.target.value as Rol }))}>
              <option value="dueno">Dueño de mascota</option>
              <option value="admin">Administrador</option>
            </select>
          </div>
          <div className="d-flex gap-2">
            <button type="button" className="btn btn-brand flex-fill" onClick={guardar}>Guardar usuario</button>
            {editando && <button type="button" className="btn btn-soft" onClick={limpiar}>Cancelar</button>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MantenedorUsuarios

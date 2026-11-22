import { serviciosSeed, medicamentosSeed, usuariosSeed } from '../data/seed'
import { Servicio, Medicamento, Reserva, ItemReserva, Usuario } from '../types'
import { AuthRespuesta, obtenerToken, pedirSync, rolDesdeApi, rolHaciaApi } from './api'

const CLAVE_SERVICIOS = 'san_marcos_servicios'
const CLAVE_VERSION_SERVICIOS = 'san_marcos_version_servicios'
const VERSION_SERVICIOS = 2

const CLAVE_MEDICAMENTOS = 'san_marcos_medicamentos'
const CLAVE_RESERVAS = 'san_marcos_reservas'

const CLAVE_USUARIOS = 'san_marcos_usuarios'
const CLAVE_CARRITO = 'san_marcos_carrito'

// -------------------------------------------------------------
// Microservicios: se intenta la API y, si el servidor no responde,
// se sigue con el LocalStorage de siempre.
// -------------------------------------------------------------
const apiOpcional = <T>(llamar: () => T): T | null => {
  try {
    return llamar()
  } catch {
    return null
  }
}

interface CitaApi {
  id: number
  nombreDuenio: string
  correoDuenio: string
  telefonoDuenio: string | null
  nombreMascota: string
  especieMascota: string | null
  servicioId: number
  servicioNombre: string
  veterinarioId: number | null
  fecha: string
  hora: string
  estado: string
}

const reservaDesdeApi = (cita: CitaApi): Reserva => ({
  id: cita.id,
  nombreDuenio: cita.nombreDuenio,
  correoDuenio: cita.correoDuenio,
  telefonoDuenio: cita.telefonoDuenio ?? '',
  nombreMascota: cita.nombreMascota,
  especieMascota: cita.especieMascota ?? '',
  servicioId: cita.servicioId,
  servicioNombre: cita.servicioNombre,
  doctorId: cita.veterinarioId ?? undefined,
  fecha: cita.fecha,
  hora: cita.hora,
  estado: cita.estado.toLowerCase() as Reserva['estado'],
})

const usuarioDesdeApi = (usuario: Usuario): Usuario => ({
  ...usuario,
  clave: '',
  rol: rolDesdeApi(String(usuario.rol)),
})

// -------------------------------------------------------------
// Inicialización con LocalStorage (Seed Fallback)
// -------------------------------------------------------------
const obtenerGuardados = <T>(clave: string, datosSemilla: T[]): T[] => {
  try{
    const local = localStorage.getItem(clave)
    if (!local) {
      localStorage.setItem(clave, JSON.stringify(datosSemilla))
      return datosSemilla
    }
    try {
      return JSON.parse(local)
    } catch {
      return datosSemilla
    }
  } catch{
    return datosSemilla
  }
  
}

const guardarEnLocal = <T>(clave: string, datos: T[]): void => {
  try{
    localStorage.setItem(clave, JSON.stringify(datos))
  }catch{

  }
}

const proximoId = (lista: { id: number }[]) =>
  lista.length > 0 ? Math.max(...lista.map((item) => item.id)) + 1 : 1

// Completa una lista guardada vieja con los servicios del seed sin borrar los creados.
const sincronizarServicios = (guardados: Servicio[]): Servicio[] => {
  const porCodigo = new Map(guardados.map((s) => [s.codigo, s]))
  let siguienteId = proximoId(guardados)
  const completos = serviciosSeed.map((semilla) => {
    const guardado = porCodigo.get(semilla.codigo)
    if (guardado) {
      porCodigo.delete(semilla.codigo)
      return { ...semilla, id: guardado.id }
    }
    return { ...semilla, id: siguienteId++ }
  })
  const creados = guardados.filter((s) => porCodigo.has(s.codigo))
  return [...completos, ...creados]
}


// -------------------------------------------------------------
// CRUD DE SERVICIOS
// -------------------------------------------------------------
export const obtenerServicios = (): Servicio[] => {
  const remotos = apiOpcional(() => pedirSync<Servicio[]>('catalogo', '/servicios'))
  if (remotos) return remotos

  const servicios = obtenerGuardados(CLAVE_SERVICIOS, serviciosSeed)
  try {
    if (localStorage.getItem(CLAVE_VERSION_SERVICIOS) === String(VERSION_SERVICIOS)) {
      return servicios
    }
    const sincronizados = sincronizarServicios(servicios)
    guardarEnLocal(CLAVE_SERVICIOS, sincronizados)
    localStorage.setItem(CLAVE_VERSION_SERVICIOS, String(VERSION_SERVICIOS))
    return sincronizados
  } catch {
    return servicios
  }
}


export const obtenerServicioPorId = (id: number): Servicio | undefined => {
  const remoto = apiOpcional(() => pedirSync<Servicio>('catalogo', `/servicios/${id}`))
  if (remoto) return remoto
  return obtenerServicios().find((s) => s.id === id)
}


export const crearServicio = (nuevo: Omit<Servicio, 'id'>): Servicio => {
  const remoto = apiOpcional(() =>
    pedirSync<Servicio>('catalogo', '/servicios', { metodo: 'POST', cuerpo: nuevo }),
  )
  if (remoto) return remoto

  const servicios = obtenerServicios()
  //const idNuevo = servicios.length > 0 ? Math.max(...servicios.map((s) => s.id)) + 1 : 1
  const servicioCreado: Servicio = { ...nuevo, id: proximoId(servicios) }
  //servicios.push(servicioCreado)
  guardarEnLocal(CLAVE_SERVICIOS, [...servicios, servicioCreado]) //pq se pone un ... XDD se pone solo 
  return servicioCreado
}

export const actualizarServicio = (
  id: number, 
  datos: Partial<Servicio>
): Servicio | null => {
  const actual = apiOpcional(() => pedirSync<Servicio>('catalogo', `/servicios/${id}`))
  if (actual) {
    const cuerpo = { ...actual, ...datos }
    delete (cuerpo as Partial<Servicio>).id
    const remoto = apiOpcional(() =>
      pedirSync<Servicio>('catalogo', `/servicios/${id}`, { metodo: 'PUT', cuerpo }),
    )
    if (remoto) return remoto
  }

  const servicios = obtenerServicios()
  const index = servicios.findIndex((s) => s.id === id)
  if (index === -1) return null
  
  const actualizado = { ...servicios[index], ...datos }
  servicios[index] = actualizado
  guardarEnLocal(CLAVE_SERVICIOS, servicios)
  return servicios[index]
}

export const eliminarServicio = (id: number): boolean => {
  const remoto = apiOpcional(() => {
    pedirSync<void>('catalogo', `/servicios/${id}`, { metodo: 'DELETE' })
    return true
  })
  if (remoto) {
    guardarEnLocal(
      CLAVE_CARRITO,
      obtenerCarrito().filter((item) => item.servicio.id !== id),
    )
    return true
  }

  const servicios = obtenerServicios()
  const filtrados = servicios.filter((s) => s.id !== id)
  if (filtrados.length === servicios.length) return false

  guardarEnLocal(CLAVE_SERVICIOS, filtrados)
  guardarEnLocal(
    CLAVE_CARRITO,
    obtenerCarrito().filter((item) => item.servicio.id !== id),
  )
  return true
}




// -------------------------------------------------------------
// CRUD DE MEDICAMENTOS
// -------------------------------------------------------------
export const obtenerMedicamentos = (): Medicamento[] => {
  const remotos = apiOpcional(() => pedirSync<Medicamento[]>('farmacia', '/medicamentos'))
  if (remotos) return remotos
  return obtenerGuardados(CLAVE_MEDICAMENTOS, medicamentosSeed)
}

export const obtenerMedicamentoPorId = (id: number): Medicamento | undefined => {
  const remoto = apiOpcional(() => pedirSync<Medicamento>('farmacia', `/medicamentos/${id}`))
  if (remoto) return remoto
  return obtenerMedicamentos().find((m) => m.id === id)
}

export const crearMedicamento = (nuevo: Omit<Medicamento, 'id'>): Medicamento => {
  const remoto = apiOpcional(() =>
    pedirSync<Medicamento>('farmacia', '/medicamentos', { metodo: 'POST', cuerpo: nuevo }),
  )
  if (remoto) return remoto

  const medicamentos = obtenerMedicamentos()
  //const idNuevo = medicamentos.length > 0 ? Math.max(...medicamentos.map((m) => m.id)) + 1 : 1
  const medicamentoCreado: Medicamento = { ...nuevo, id: proximoId(medicamentos) } //qpq pq kajsja ...nuevo... el suspenso
  //medicamentos.push(medicamentoCreado)
  guardarEnLocal(CLAVE_MEDICAMENTOS, [...medicamentos, medicamentoCreado])
  return medicamentoCreado
}

export const actualizarMedicamento = (
  id: number,
  datos: Partial<Medicamento>
): Medicamento | null => {
  const actual = apiOpcional(() => pedirSync<Medicamento>('farmacia', `/medicamentos/${id}`))
  if (actual) {
    const cuerpo = { ...actual, ...datos }
    delete (cuerpo as Partial<Medicamento>).id
    const remoto = apiOpcional(() =>
      pedirSync<Medicamento>('farmacia', `/medicamentos/${id}`, { metodo: 'PUT', cuerpo }),
    )
    if (remoto) return remoto
  }

  const medicamentos = obtenerMedicamentos()
  const index = medicamentos.findIndex((m) => m.id === id)
  if (index === -1) return null

  const actualizado = { ...medicamentos[index], ...datos }
  medicamentos[index] = actualizado
  guardarEnLocal(CLAVE_MEDICAMENTOS, medicamentos)
  return actualizado
}

export const eliminarMedicamento = (id: number): boolean => {
  const remoto = apiOpcional(() => {
    pedirSync<void>('farmacia', `/medicamentos/${id}`, { metodo: 'DELETE' })
    return true
  })
  if (remoto) return true

  const medicamentos = obtenerMedicamentos()
  const filtrados = medicamentos.filter((m) => m.id !== id)
  if (filtrados.length === medicamentos.length) return false

  guardarEnLocal(CLAVE_MEDICAMENTOS, filtrados)
  return true
}




// -------------------------------------------------------------
// GESTIÓN DE RESERVAS
// -------------------------------------------------------------
export const obtenerReservas = (): Reserva[] => {
  const remotas = apiOpcional(() => pedirSync<CitaApi[]>('citas', '/citas'))
  if (remotas) return remotas.map(reservaDesdeApi)

  const mias = apiOpcional(() => pedirSync<CitaApi[]>('citas', '/citas/mias'))
  if (mias) return mias.map(reservaDesdeApi)

  return obtenerGuardados(CLAVE_RESERVAS, [])
}

export const crearReserva = (nueva: Omit<Reserva, 'id' | 'estado'>): Reserva => {
  const servicio = obtenerServicios().find((s) => s.id === nueva.servicioId)
  const remota = apiOpcional(() =>
    pedirSync<CitaApi>('citas', '/citas', {
      metodo: 'POST',
      cuerpo: {
        nombreDuenio: nueva.nombreDuenio,
        correoDuenio: nueva.correoDuenio,
        telefonoDuenio: nueva.telefonoDuenio,
        nombreMascota: nueva.nombreMascota,
        especieMascota: nueva.especieMascota,
        servicioId: nueva.servicioId,
        servicioNombre: nueva.servicioNombre,
        veterinarioId: nueva.doctorId ?? null,
        fecha: nueva.fecha,
        hora: nueva.hora,
        precio: servicio?.precio ?? 0,
      },
    }),
  )
  if (remota) return reservaDesdeApi(remota)

  const reservas = obtenerReservas()
  //const idNuevo = reservas.length > 0 ? Math.max(...reservas.map((r) => r.id)) + 1 : 1
  const reservaCreada: Reserva = { ...nueva, id: proximoId(reservas), estado: 'confirmada' }
  //reservas.push(reservaCreada)
  guardarEnLocal(CLAVE_RESERVAS, [...reservas, reservaCreada])
  return reservaCreada
}

//NOTA APRENDIZAJE: hola

// NOTA APRENDIZAJE: Esta función busca la reserva por ID y actualiza su estado a 'cancelada'
// sin eliminar el registro de localStorage. Retorna true si tuvo éxito, o false si no la encontró.
export const cancelarReserva = (id: number): boolean => {
  const remota = apiOpcional(() => {
    pedirSync<CitaApi>('citas', `/citas/${id}/estado?estado=CANCELADA`, { metodo: 'PATCH' })
    return true
  })
  if (remota) return true

  const reservas = obtenerReservas()
  const index = reservas.findIndex((r) => r.id === id)

  if (index === -1) return false //falsy

  //hola que tal ?! 
  // Cambiamos únicamente la propiedad 'estado' manteniendo el resto de la información intacta
  reservas[index] = { ...reservas[index], estado: 'cancelada' }
  guardarEnLocal(CLAVE_RESERVAS, reservas)
  return true
}





//==================================
// usuarios
//==================================
export const obtenerUsuarios = (): Usuario[] => {
  const remotos = apiOpcional(() => pedirSync<Usuario[]>('usuarios', '/usuarios'))
  if (remotos) return remotos.map(usuarioDesdeApi)
  return obtenerGuardados(CLAVE_USUARIOS, usuariosSeed)
}

export const crearUsuario = (nuevo: Omit<Usuario, 'id'>): Usuario => {
  if (obtenerToken()) {
    const remoto = apiOpcional(() =>
      pedirSync<Usuario>('usuarios', '/usuarios', {
        metodo: 'POST',
        cuerpo: {
          run: nuevo.run.trim(),
          nombre: nuevo.nombre.trim(),
          apellidos: nuevo.apellidos.trim(),
          correo: nuevo.correo.trim().toLowerCase(),
          clave: nuevo.clave,
          rol: rolHaciaApi(nuevo.rol),
        },
      }),
    )
    if (remoto) return usuarioDesdeApi(remoto)
  } else {
    const registrado = apiOpcional(() =>
      pedirSync<AuthRespuesta>('usuarios', '/auth/register', {
        metodo: 'POST',
        cuerpo: {
          run: nuevo.run,
          nombre: nuevo.nombre,
          apellidos: nuevo.apellidos,
          correo: nuevo.correo.trim().toLowerCase(),
          clave: nuevo.clave,
        },
      }),
    )
    if (registrado) {
      return {
        id: registrado.usuarioId,
        run: nuevo.run,
        nombre: registrado.nombre,
        apellidos: nuevo.apellidos,
        correo: registrado.correo,
        clave: '',
        rol: rolDesdeApi(registrado.rol),
      }
    }
  }

  const usuarios = obtenerUsuarios()
  const repetido = usuarios.some(
    (u) => u.correo.toLowerCase() === nuevo.correo.trim().toLowerCase(),
  )
  if (repetido) throw new Error('Ya existe una cuenta con ese correo.')

  const usuarioCreado: Usuario = { ...nuevo, id: proximoId(usuarios) }
  guardarEnLocal(CLAVE_USUARIOS, [...usuarios, usuarioCreado])
  return usuarioCreado
}

export const actualizarUsuario = (id: number, datos: Partial<Usuario>): Usuario | null => {
  const actual = apiOpcional(() => pedirSync<Usuario>('usuarios', `/usuarios/${id}`))
  if (actual) {
    const cuerpo = {
      run: (datos.run ?? actual.run).trim(),
      nombre: (datos.nombre ?? actual.nombre).trim(),
      apellidos: (datos.apellidos ?? actual.apellidos).trim(),
      correo: (datos.correo ?? actual.correo).trim().toLowerCase(),
      clave: datos.clave ?? '',
      rol: rolHaciaApi(datos.rol ?? actual.rol),
    }
    const remoto = apiOpcional(() =>
      pedirSync<Usuario>('usuarios', `/usuarios/${id}`, { metodo: 'PUT', cuerpo }),
    )
    if (remoto) return usuarioDesdeApi(remoto)
  }

  const usuarios = obtenerUsuarios()
  const index = usuarios.findIndex((u) => u.id === id)
  if (index === -1) return null

  const actualizado = { ...usuarios[index], ...datos }
  usuarios[index] = actualizado
  guardarEnLocal(CLAVE_USUARIOS, usuarios)
  return actualizado
}

export const eliminarUsuario = (id: number): boolean => {
  const remoto = apiOpcional(() => {
    pedirSync<void>('usuarios', `/usuarios/${id}`, { metodo: 'DELETE' })
    return true
  })
  if (remoto) return true

  const usuarios = obtenerUsuarios()
  const filtrados = usuarios.filter((u) => u.id !== id)
  if (filtrados.length === usuarios.length) return false

  guardarEnLocal(CLAVE_USUARIOS, filtrados)
  return true
}




//==================================
// carrito de serervas !!! (ok)
//==================================

export const obtenerCarrito = (): ItemReserva[] =>
  obtenerGuardados<ItemReserva>(CLAVE_CARRITO, [])

export const agregarAlCarrito = (servicio: Servicio): boolean => {
  const carrito = obtenerCarrito()
  if (carrito.some((item) => item.servicio.id === servicio.id)) return false

  guardarEnLocal(CLAVE_CARRITO, [...carrito, { servicio }])
  return true
}

export const quitarDelCarrito = (id: number): void => {
  guardarEnLocal(
    CLAVE_CARRITO,
    obtenerCarrito().filter((item) => item.servicio.id !== id),
  )
}

export const limpiarCarrito = (): void => guardarEnLocal(CLAVE_CARRITO, [])

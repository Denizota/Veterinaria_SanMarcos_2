import { serviciosSeed, medicamentosSeed, usuariosSeed } from '../data/seed'
import { Servicio, Medicamento, Reserva, ItemReserva, Usuario } from '../types'

const CLAVE_SERVICIOS = 'san_marcos_servicios'
const CLAVE_VERSION_SERVICIOS = 'san_marcos_version_servicios'
const VERSION_SERVICIOS = 2

const CLAVE_MEDICAMENTOS = 'san_marcos_medicamentos'
const CLAVE_RESERVAS = 'san_marcos_reservas'

const CLAVE_USUARIOS = 'san_marcos_usuarios'
const CLAVE_CARRITO = 'san_marcos_carrito'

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
  return obtenerServicios().find((s) => s.id === id)
}


export const crearServicio = (nuevo: Omit<Servicio, 'id'>): Servicio => {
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
  const servicios = obtenerServicios()
  const index = servicios.findIndex((s) => s.id === id)
  if (index === -1) return null
  
  const actualizado = { ...servicios[index], ...datos }
  servicios[index] = actualizado
  guardarEnLocal(CLAVE_SERVICIOS, servicios)
  return servicios[index]
}

export const eliminarServicio = (id: number): boolean => {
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
  return obtenerGuardados(CLAVE_MEDICAMENTOS, medicamentosSeed)
}

export const obtenerMedicamentoPorId = (id: number): Medicamento | undefined => {
  return obtenerMedicamentos().find((m) => m.id === id)
}

export const crearMedicamento = (nuevo: Omit<Medicamento, 'id'>): Medicamento => {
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
  const medicamentos = obtenerMedicamentos()
  const index = medicamentos.findIndex((m) => m.id === id)
  if (index === -1) return null

  const actualizado = { ...medicamentos[index], ...datos }
  medicamentos[index] = actualizado
  guardarEnLocal(CLAVE_MEDICAMENTOS, medicamentos)
  return actualizado
}

export const eliminarMedicamento = (id: number): boolean => {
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
  return obtenerGuardados(CLAVE_RESERVAS, [])
}

export const crearReserva = (nueva: Omit<Reserva, 'id' | 'estado'>): Reserva => {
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
export const obtenerUsuarios = (): Usuario[] =>
  obtenerGuardados(CLAVE_USUARIOS, usuariosSeed)

export const crearUsuario = (nuevo: Omit<Usuario, 'id'>): Usuario => {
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
  const usuarios = obtenerUsuarios()
  const index = usuarios.findIndex((u) => u.id === id)
  if (index === -1) return null

  const actualizado = { ...usuarios[index], ...datos }
  usuarios[index] = actualizado
  guardarEnLocal(CLAVE_USUARIOS, usuarios)
  return actualizado
}

export const eliminarUsuario = (id: number): boolean => {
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

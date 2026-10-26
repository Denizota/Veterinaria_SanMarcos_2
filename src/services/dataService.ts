import { serviciosSeed, medicamentosSeed, usuariosSeed } from '../data/seed'
import { Servicio, Medicamento, Reserva, ItemReserva, Usuario } from '../types'

const CLAVE_SERVICIOS = 'san_marcos_servicios'
const CLAVE_MEDICAMENTOS = 'san_marcos_medicamentos'
const CLAVE_RESERVAS = 'san_marcos_reservas'

const CLAVE_USUARIOS = 'san_marcos_usuarios'
const CLAVE_CARRITO = 'san_marcos_carrito'
const CLAVE_CARRITO_FARMACIA = 'san_marcos_carrito_farmacia'

// -------------------------------------------------------------
// INTERFACES ADICIONALES
// -------------------------------------------------------------
export interface ItemCarritoFarmacia {
  medicamento: Medicamento
  cantidad: number
}

// -------------------------------------------------------------
// Inicialización con LocalStorage (Seed Fallback)
// -------------------------------------------------------------
const obtenerGuardados = <T>(clave: string, datosSemilla: T[]): T[] => {
  try {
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
  } catch {
    return datosSemilla
  }
}

const guardarEnLocal = <T>(clave: string, datos: T[]): void => {
  try {
    localStorage.setItem(clave, JSON.stringify(datos))
  } catch {}
}

const proximoId = (lista: { id: number }[]) =>
  lista.length > 0 ? Math.max(...lista.map((item) => item.id)) + 1 : 1

// -------------------------------------------------------------
// CRUD DE SERVICIOS
// -------------------------------------------------------------
export const obtenerServicios = (): Servicio[] => {
  return obtenerGuardados(CLAVE_SERVICIOS, serviciosSeed)
}

export const obtenerServicioPorId = (id: number): Servicio | undefined => {
  return obtenerServicios().find((s) => s.id === id)
}

export const crearServicio = (nuevo: Omit<Servicio, 'id'>): Servicio => {
  const servicios = obtenerServicios()
  const servicioCreado: Servicio = { ...nuevo, id: proximoId(servicios) }
  guardarEnLocal(CLAVE_SERVICIOS, [...servicios, servicioCreado])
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
    obtenerCarrito().filter((item) => item.servicio.id !== id)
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
  const medicamentoCreado: Medicamento = { ...nuevo, id: proximoId(medicamentos) }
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

export const comprarMedicamento = (
  id: number,
  cantidad: number = 1
): { exito: boolean; mensaje: string } => {
  const medicamentos = obtenerMedicamentos()
  const index = medicamentos.findIndex((m) => m.id === id)

  if (index === -1) {
    return { exito: false, mensaje: 'El producto no fue encontrado.' }
  }

  const med = medicamentos[index]

  if (med.stock < cantidad) {
    return { exito: false, mensaje: `Stock insuficiente. Solo quedan ${med.stock} unidades.` }
  }

  medicamentos[index] = { ...med, stock: med.stock - cantidad }
  guardarEnLocal(CLAVE_MEDICAMENTOS, medicamentos)

  return { exito: true, mensaje: `¡Compra realizada con éxito! Se descontaron ${cantidad} unidad(es).` }
}

// -------------------------------------------------------------
// GESTIÓN DE RESERVAS
// -------------------------------------------------------------
export const obtenerReservas = (): Reserva[] => {
  return obtenerGuardados(CLAVE_RESERVAS, [])
}

export const crearReserva = (nueva: Omit<Reserva, 'id' | 'estado'>): Reserva => {
  const reservas = obtenerReservas()
  const reservaCreada: Reserva = { ...nueva, id: proximoId(reservas), estado: 'confirmada' }
  guardarEnLocal(CLAVE_RESERVAS, [...reservas, reservaCreada])
  return reservaCreada
}

export const cancelarReserva = (id: number): boolean => {
  const reservas = obtenerReservas()
  const index = reservas.findIndex((r) => r.id === id)

  if (index === -1) return false

  reservas[index] = { ...reservas[index], estado: 'cancelada' }
  guardarEnLocal(CLAVE_RESERVAS, reservas)
  return true
}

// -------------------------------------------------------------
// USUARIOS
// -------------------------------------------------------------
export const obtenerUsuarios = (): Usuario[] =>
  obtenerGuardados(CLAVE_USUARIOS, usuariosSeed)

export const crearUsuario = (nuevo: Omit<Usuario, 'id'>): Usuario => {
  const usuarios = obtenerUsuarios()
  const repetido = usuarios.some(
    (u) => u.correo.toLowerCase() === nuevo.correo.trim().toLowerCase()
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

// -------------------------------------------------------------
// CARRITO DE RESERVAS
// -------------------------------------------------------------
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
    obtenerCarrito().filter((item) => item.servicio.id !== id)
  )
}

export const limpiarCarrito = (): void => guardarEnLocal(CLAVE_CARRITO, [])

// -------------------------------------------------------------
// CARRITO DE FARMACIA
// -------------------------------------------------------------
export const obtenerCarritoFarmacia = (): ItemCarritoFarmacia[] => {
  return obtenerGuardados<ItemCarritoFarmacia>(CLAVE_CARRITO_FARMACIA, [])
}

export const agregarAlCarritoFarmacia = (
  medicamento: Medicamento,
  cantidad: number = 1
): { exito: boolean; mensaje: string } => {
  const carrito = obtenerCarritoFarmacia()
  const existeIndex = carrito.findIndex((item) => item.medicamento.id === medicamento.id)
  const cantidadActual = existeIndex !== -1 ? carrito[existeIndex].cantidad : 0
  const totalDeseado = cantidadActual + cantidad

  if (medicamento.stock < totalDeseado) {
    return {
      exito: false,
      mensaje: `Stock insuficiente. Solo quedan ${medicamento.stock} unidades disponible(s).`,
    }
  }

  if (existeIndex !== -1) {
    carrito[existeIndex].cantidad = totalDeseado
  } else {
    carrito.push({ medicamento, cantidad })
  }

  guardarEnLocal(CLAVE_CARRITO_FARMACIA, carrito)
  return { exito: true, mensaje: `"${medicamento.nombre}" agregado al carrito.` }
}

export const eliminarDelCarritoFarmacia = (medicamentoId: number): void => {
  const carrito = obtenerCarritoFarmacia().filter(
    (item) => item.medicamento.id !== medicamentoId
  )
  guardarEnLocal(CLAVE_CARRITO_FARMACIA, carrito)
}

export const limpiarCarritoFarmacia = (): void => {
  guardarEnLocal(CLAVE_CARRITO_FARMACIA, [])
}

export const procesarPagoCarritoFarmacia = (): { exito: boolean; mensaje: string } => {
  const carrito = obtenerCarritoFarmacia()
  if (carrito.length === 0) return { exito: false, mensaje: 'El carrito está vacío.' }

  const medicamentos = obtenerMedicamentos()

  // 1. Verificar stock suficiente para todos los ítems antes de procesar
  for (const item of carrito) {
    const med = medicamentos.find((m) => m.id === item.medicamento.id)
    if (!med || med.stock < item.cantidad) {
      return {
        exito: false,
        mensaje: `Stock insuficiente para "${item.medicamento.nombre}".`,
      }
    }
  }

  // 2. Descontar stock
  carrito.forEach((item) => {
    const medIndex = medicamentos.findIndex((m) => m.id === item.medicamento.id)
    if (medIndex !== -1) {
      medicamentos[medIndex].stock -= item.cantidad
    }
  })

  // 3. Guardar cambios y vaciar carrito
  guardarEnLocal(CLAVE_MEDICAMENTOS, medicamentos)
  limpiarCarritoFarmacia()

  return {
    exito: true,
    mensaje: '¡Pago realizado con éxito! Tu pedido en farmacia ha sido procesado.',
  }
}
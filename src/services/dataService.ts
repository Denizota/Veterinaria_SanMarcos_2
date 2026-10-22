import { serviciosSeed, medicamentosSeed } from '../data/seed'
import { Servicio, Medicamento, Reserva } from '../types'

const CLAVE_SERVICIOS = 'san_marcos_servicios'
const CLAVE_MEDICAMENTOS = 'san_marcos_medicamentos'
const CLAVE_RESERVAS = 'san_marcos_reservas'

// -------------------------------------------------------------
// Inicialización con LocalStorage (Seed Fallback)
// -------------------------------------------------------------
const obtenerGuardados = <T>(clave: string, datosSemilla: T[]): T[] => {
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
}

const guardarEnLocal = <T>(clave: string, datos: T[]): void => {
  localStorage.setItem(clave, JSON.stringify(datos))
}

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
  const idNuevo = servicios.length > 0 ? Math.max(...servicios.map((s) => s.id)) + 1 : 1
  const servicioCreado: Servicio = { ...nuevo, id: idNuevo }
  servicios.push(servicioCreado)
  guardarEnLocal(CLAVE_SERVICIOS, servicios)
  return servicioCreado
}

export const actualizarServicio = (id: number, datos: Partial<Servicio>): Servicio | null => {
  const servicios = obtenerServicios()
  const index = servicios.findIndex((s) => s.id === id)
  if (index === -1) return null

  servicios[index] = { ...servicios[index], ...datos }
  guardarEnLocal(CLAVE_SERVICIOS, servicios)
  return servicios[index]
}

export const eliminarServicio = (id: number): boolean => {
  const servicios = obtenerServicios()
  const filtrados = servicios.filter((s) => s.id !== id)
  if (filtrados.length === servicios.length) return false

  guardarEnLocal(CLAVE_SERVICIOS, filtrados)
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
  const idNuevo = medicamentos.length > 0 ? Math.max(...medicamentos.map((m) => m.id)) + 1 : 1
  const medicamentoCreado: Medicamento = { ...nuevo, id: idNuevo }
  medicamentos.push(medicamentoCreado)
  guardarEnLocal(CLAVE_MEDICAMENTOS, medicamentos)
  return medicamentoCreado
}

export const actualizarMedicamento = (id: number, datos: Partial<Medicamento>): Medicamento | null => {
  const medicamentos = obtenerMedicamentos()
  const index = medicamentos.findIndex((m) => m.id === id)
  if (index === -1) return null

  medicamentos[index] = { ...medicamentos[index], ...datos }
  guardarEnLocal(CLAVE_MEDICAMENTOS, medicamentos)
  return medicamentos[index]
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
  const idNuevo = reservas.length > 0 ? Math.max(...reservas.map((r) => r.id)) + 1 : 1
  const reservaCreada: Reserva = { ...nueva, id: idNuevo, estado: 'confirmada' }
  reservas.push(reservaCreada)
  guardarEnLocal(CLAVE_RESERVAS, reservas)
  return reservaCreada
}

// NOTA APRENDIZAJE: Esta función busca la reserva por ID y actualiza su estado a 'cancelada'
// sin eliminar el registro de localStorage. Retorna true si tuvo éxito, o false si no la encontró.
export const cancelarReserva = (id: number): boolean => {
  const reservas = obtenerReservas()
  const index = reservas.findIndex((r) => r.id === id)

  if (index === -1) return false

  // Cambiamos únicamente la propiedad 'estado' manteniendo el resto de la información intacta
  reservas[index] = { ...reservas[index], estado: 'cancelada' }
  guardarEnLocal(CLAVE_RESERVAS, reservas)
  return true
}
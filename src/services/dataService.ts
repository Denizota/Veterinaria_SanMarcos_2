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
  nombreDuenio?: string
  propietarioNombre?: string
  correoDuenio?: string
  propietarioCorreo?: string
  telefonoDuenio?: string | null
  nombreMascota?: string
  mascotaNombre?: string
  especieMascota?: string | null
  mascotaEspecie?: string | null
  servicioId?: number
  servicioNombre: string
  veterinarioId?: number | null
  fecha: string
  hora: string
  estado?: string
}

const reservaDesdeApi = (cita: CitaApi): Reserva => ({
  id: cita.id,
  nombreDuenio: cita.nombreDuenio ?? cita.propietarioNombre ?? '',
  correoDuenio: cita.correoDuenio ?? cita.propietarioCorreo ?? '',
  telefonoDuenio: cita.telefonoDuenio ?? '',
  nombreMascota: cita.nombreMascota ?? cita.mascotaNombre ?? '',
  especieMascota: cita.especieMascota ?? cita.mascotaEspecie ?? '',
  servicioId: cita.servicioId ?? 0,
  servicioNombre: cita.servicioNombre,
  doctorId: cita.veterinarioId ?? undefined,
  fecha: cita.fecha,
  hora: cita.hora,
  estado: (cita.estado ?? 'PENDIENTE').toLowerCase() as Reserva['estado'],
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
  } catch {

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
  const servicioCreado: Servicio = { ...nuevo, id: proximoId(servicios) }
  guardarEnLocal(CLAVE_SERVICIOS, [...servicios, servicioCreado])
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
interface ProductoApi {
  id: number
  codigo?: string | null
  nombre: string
  principioActivo?: string | null
  presentacion?: string | null
  especie?: string | null
  categoria: string
  precio: number
  stock: number
  descripcion?: string | null
  imagen?: string | null
  requiereReceta?: boolean
}

const normalizarNombre = (texto: string) =>
  texto.trim().toLowerCase().replace(/\s+/g, ' ')

const parsearDescripcion = (descripcion?: string | null) => {
  const texto = descripcion ?? ''
  const principioMatch = texto.match(/\(([^)]+)\)/)
  const presentacionMatch = texto.match(/Presentaci[oó]n:\s*([^.]+)/i)
  const especieMatch = texto.match(/Uso en\s+([^.]+)/i)

  return {
    principioActivo: principioMatch?.[1]?.trim() ?? '',
    presentacion: presentacionMatch?.[1]?.trim() ?? '',
    especie: especieMatch?.[1]?.trim() ?? '',
  }
}

const medicamentoDesdeApi = (item: ProductoApi): Medicamento => {
  const semilla = medicamentosSeed.find(
    (m) => normalizarNombre(m.nombre) === normalizarNombre(item.nombre),
  )
  const desdeDesc = parsearDescripcion(item.descripcion)

  return {
    id: item.id,
    codigo: item.codigo?.trim() || semilla?.codigo || `MED-${item.id}`,
    nombre: item.nombre,
    principioActivo:
      item.principioActivo?.trim() ||
      semilla?.principioActivo ||
      desdeDesc.principioActivo,
    presentacion:
      item.presentacion?.trim() ||
      semilla?.presentacion ||
      desdeDesc.presentacion,
    especie:
      item.especie?.trim() ||
      semilla?.especie ||
      desdeDesc.especie,
    categoria: item.categoria,
    precio: item.precio,
    stock: item.stock,
    requiereReceta: item.requiereReceta ?? semilla?.requiereReceta ?? false,
  }
}

export const obtenerMedicamentos = (): Medicamento[] => {
  const remotos = apiOpcional(() => pedirSync<ProductoApi[]>('farmacia', '/productos'))
  if (remotos) return remotos.map(medicamentoDesdeApi)
  return obtenerGuardados(CLAVE_MEDICAMENTOS, medicamentosSeed)
}

export const obtenerMedicamentoPorId = (id: number): Medicamento | undefined => {
  const remoto = apiOpcional(() => pedirSync<ProductoApi>('farmacia', `/productos/${id}`))
  if (remoto) return medicamentoDesdeApi(remoto)
  return obtenerMedicamentos().find((m) => m.id === id)
}

export const crearMedicamento = (nuevo: Omit<Medicamento, 'id'>): Medicamento => {
  const remoto = apiOpcional(() =>
    pedirSync<ProductoApi>('farmacia', '/productos', { metodo: 'POST', cuerpo: nuevo }),
  )
  if (remoto) return medicamentoDesdeApi(remoto)

  const medicamentos = obtenerMedicamentos()
  const medicamentoCreado: Medicamento = { ...nuevo, id: proximoId(medicamentos) }
  guardarEnLocal(CLAVE_MEDICAMENTOS, [...medicamentos, medicamentoCreado])
  return medicamentoCreado
}

export const actualizarMedicamento = (
  id: number,
  datos: Partial<Medicamento>
): Medicamento | null => {
  const actual = apiOpcional(() => pedirSync<ProductoApi>('farmacia', `/productos/${id}`))
  if (actual) {
    const cuerpo = { ...actual, ...datos }
    delete (cuerpo as Partial<Medicamento>).id
    const remoto = apiOpcional(() =>
      pedirSync<ProductoApi>('farmacia', `/productos/${id}`, { metodo: 'PUT', cuerpo }),
    )
    if (remoto) return medicamentoDesdeApi(remoto)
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
    pedirSync<void>('farmacia', `/productos/${id}`, { metodo: 'DELETE' })
    return true
  })
  if (remoto) return true

  const medicamentos = obtenerMedicamentos()
  const filtrados = medicamentos.filter((m) => m.id !== id)
  if (filtrados.length === medicamentos.length) return false

  guardarEnLocal(CLAVE_MEDICAMENTOS, filtrados)
  return true
}

export const descontarStockMedicamento = (id: number, cantidad: number): boolean => {
  const descontado = apiOpcional(() => {
    pedirSync<ProductoApi>('farmacia', `/productos/${id}/descontar-stock?cantidad=${cantidad}`, {
      metodo: 'PATCH',
    })
    return true
  })
  if (descontado) return true

  const medicamentos = obtenerMedicamentos()
  const index = medicamentos.findIndex((m) => m.id === id)
  if (index === -1) return false

  medicamentos[index] = {
    ...medicamentos[index],
    stock: Math.max(0, medicamentos[index].stock - cantidad),
  }
  guardarEnLocal(CLAVE_MEDICAMENTOS, medicamentos)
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
  const reservaCreada: Reserva = { ...nueva, id: proximoId(reservas), estado: 'confirmada' }
  guardarEnLocal(CLAVE_RESERVAS, [...reservas, reservaCreada])
  return reservaCreada
}

export const cancelarReserva = (id: number): boolean => {
  const remota = apiOpcional(() => {
    pedirSync<CitaApi>('citas', `/citas/${id}/estado`, {
      metodo: 'PATCH',
      cuerpo: { estado: 'CANCELADA' },
    })
    return true
  })
  if (remota) return true

  const reservas = obtenerReservas()
  const index = reservas.findIndex((r) => r.id === id)

  if (index === -1) return false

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

// ==================================
// CARRITO DE FARMACIA (MEDICAMENTOS)
// ==================================
const CLAVE_CARRITO_FARMACIA = 'san_marcos_carrito_farmacia'

export interface ItemCarritoFarmacia {
  medicamento: Medicamento
  cantidad: number
}

export const obtenerCarritoFarmacia = (): ItemCarritoFarmacia[] =>
  obtenerGuardados<ItemCarritoFarmacia>(CLAVE_CARRITO_FARMACIA, [])

const guardarCarritoFarmacia = (carrito: ItemCarritoFarmacia[]): void => {
  guardarEnLocal(CLAVE_CARRITO_FARMACIA, carrito)
  window.dispatchEvent(new Event('carritoFarmaciaActualizado'))
}

export const agregarAlCarritoFarmacia = (
  medicamento: Medicamento,
): { ok: boolean; mensaje: string } => {
  if (medicamento.stock <= 0) {
    return { ok: false, mensaje: 'Este medicamento está agotado.' }
  }

  const carrito = obtenerCarritoFarmacia()
  const indice = carrito.findIndex((item) => item.medicamento.id === medicamento.id)

  if (indice !== -1) {
    if (carrito[indice].cantidad + 1 > medicamento.stock) {
      return {
        ok: false,
        mensaje: `Stock máximo alcanzado (${medicamento.stock} unidades disponibles).`,
      }
    }
    const actualizado = carrito.map((item, i) =>
      i === indice ? { ...item, cantidad: item.cantidad + 1 } : item,
    )
    guardarCarritoFarmacia(actualizado)
  } else {
    guardarCarritoFarmacia([...carrito, { medicamento, cantidad: 1 }])
  }

  return {
    ok: true,
    mensaje: `${medicamento.nombre} (${medicamento.presentacion}) agregado al carrito.`,
  }
}

export const actualizarCantidadCarritoFarmacia = (
  medicamentoId: number,
  nuevaCantidad: number,
): void => {
  let carrito = obtenerCarritoFarmacia()

  if (nuevaCantidad <= 0) {
    carrito = carrito.filter((item) => item.medicamento.id !== medicamentoId)
  } else {
    carrito = carrito.map((item) => {
      if (item.medicamento.id === medicamentoId) {
        const cantidadValida = Math.min(nuevaCantidad, item.medicamento.stock)
        return { ...item, cantidad: cantidadValida }
      }
      return item
    })
  }

  guardarCarritoFarmacia(carrito)
}

export const eliminarDelCarritoFarmacia = (medicamentoId: number): void => {
  guardarCarritoFarmacia(
    obtenerCarritoFarmacia().filter((item) => item.medicamento.id !== medicamentoId),
  )
}

export const vaciarCarritoFarmacia = (): void => {
  guardarCarritoFarmacia([])
}

// ==================================
// HISTORIAL DE COMPRAS DE FARMACIA
// ==================================
const CLAVE_COMPRAS_FARMACIA = 'san_marcos_compras_farmacia'

export interface CompraFarmacia {
  id: number
  numeroOrden: string
  correoUsuario: string
  nombreUsuario: string
  fecha: string
  items: ItemCarritoFarmacia[]
  total: number
  estado: 'listo_retiro' | 'retirado'
}

interface DetalleOrdenApi {
  id?: number
  productoId: number
  productoNombre: string
  cantidad: number
  precioUnitario: number
}

interface OrdenCompraApi {
  id: number
  clienteCorreo: string
  clienteNombre: string
  direccionEntrega?: string | null
  metodoPago: string
  total: number
  estado?: string
  fechaCreacion?: string
  items?: DetalleOrdenApi[]
}

const catalogosMedicamentos = (): Medicamento[] => obtenerGuardados(CLAVE_MEDICAMENTOS, medicamentosSeed)

const compraDesdeApi = (orden: OrdenCompraApi): CompraFarmacia => {
  const medicamentos = catalogosMedicamentos()
  const itemsMapeados: ItemCarritoFarmacia[] = (orden.items ?? []).map((det) => {
    const encontrado = medicamentos.find((m) => m.id === det.productoId)
    const medicamento: Medicamento = encontrado
      ? { ...encontrado, precio: det.precioUnitario }
      : {
          id: det.productoId,
          codigo: `MED-${det.productoId}`,
          nombre: det.productoNombre,
          principioActivo: '',
          especie: '',
          presentacion: '',
          categoria: 'Farmacia',
          precio: det.precioUnitario,
          stock: 0,
          requiereReceta: false,
        }
    return {
      medicamento,
      cantidad: det.cantidad,
    }
  })

  const estadoNormalizado = (orden.estado ?? '').toUpperCase()
  const estado: CompraFarmacia['estado'] =
    estadoNormalizado === 'RETIRADO' ? 'retirado' : 'listo_retiro'

  return {
    id: orden.id,
    numeroOrden: `SM-${String(orden.id).padStart(6, '0')}`,
    correoUsuario: orden.clienteCorreo,
    nombreUsuario: orden.clienteNombre,
    fecha: orden.fechaCreacion
      ? new Date(orden.fechaCreacion).toLocaleDateString('es-CL')
      : new Date().toLocaleDateString('es-CL'),
    items: itemsMapeados,
    total: orden.total,
    estado,
  }
}

export const obtenerComprasFarmacia = (): CompraFarmacia[] => {
  const remotas = apiOpcional(() => pedirSync<OrdenCompraApi[]>('compras', '/compras'))
  if (remotas) return remotas.map(compraDesdeApi)

  return obtenerGuardados<CompraFarmacia>(CLAVE_COMPRAS_FARMACIA, [])
}

export const registrarCompraFarmacia = (
  compra: Omit<CompraFarmacia, 'id' | 'fecha' | 'estado'>,
): CompraFarmacia => {
  const remota = apiOpcional(() =>
    pedirSync<OrdenCompraApi>('compras', '/compras', {
      metodo: 'POST',
      cuerpo: {
        clienteNombre: compra.nombreUsuario.trim(),
        direccionEntrega: 'Retiro en clínica',
        metodoPago: 'Efectivo / Débito',
        items: compra.items.map((item) => ({
          productoId: item.medicamento.id,
          productoNombre: item.medicamento.nombre,
          cantidad: item.cantidad,
          precioUnitario: item.medicamento.precio,
        })),
      },
    }),
  )
  if (remota) return compraDesdeApi(remota)

  const compras = obtenerComprasFarmacia()
  const nuevaCompra: CompraFarmacia = {
    ...compra,
    id: proximoId(compras),
    fecha: new Date().toLocaleDateString('es-CL'),
    estado: 'listo_retiro',
  }
  guardarEnLocal(CLAVE_COMPRAS_FARMACIA, [nuevaCompra, ...compras])
  return nuevaCompra
}

// ==================================
// SOLICITUDES DE CONTACTO
// ==================================
const CLAVE_SOLICITUDES = 'san_marcos_solicitudes'

export interface SolicitudContacto {
  id: number
  nombre: string
  correo: string
  telefono: string
  motivo: string
  mensaje: string
  fecha: string
  estado: 'pendiente' | 'respondida'
}

interface MensajeApi {
  id: number
  nombre: string
  correo: string
  telefono?: string | null
  asunto?: string
  motivo?: string
  mensaje: string
  fechaEnvio?: string
  fecha?: string
  leido?: boolean
  estado?: string
}

const solicitudDesdeApi = (m: MensajeApi): SolicitudContacto => ({
  id: m.id,
  nombre: m.nombre,
  correo: m.correo,
  telefono: m.telefono ?? '',
  motivo: m.asunto ?? m.motivo ?? '',
  mensaje: m.mensaje,
  fecha: m.fechaEnvio
    ? new Date(m.fechaEnvio).toLocaleDateString('es-CL')
    : m.fecha ?? new Date().toLocaleDateString('es-CL'),
  estado: m.estado
    ? (m.estado.toLowerCase() as SolicitudContacto['estado'])
    : m.leido
      ? 'respondida'
      : 'pendiente',
})

export const obtenerSolicitudes = (): SolicitudContacto[] => {
  const remotos = apiOpcional(() => pedirSync<MensajeApi[]>('contacto', '/mensajes'))
  if (remotos) return remotos.map(solicitudDesdeApi)

  const mios = apiOpcional(() => pedirSync<MensajeApi[]>('contacto', '/mensajes/mias'))
  if (mios) return mios.map(solicitudDesdeApi)

  return obtenerGuardados<SolicitudContacto>(CLAVE_SOLICITUDES, [])
}

export const registrarSolicitud = (
  nueva: Omit<SolicitudContacto, 'id' | 'fecha' | 'estado'>,
): SolicitudContacto => {
  const remota = apiOpcional(() =>
    pedirSync<MensajeApi>('contacto', '/mensajes', {
      metodo: 'POST',
      cuerpo: {
        nombre: nueva.nombre.trim(),
        correo: nueva.correo.trim(),
        telefono: nueva.telefono.trim(),
        asunto: nueva.motivo.trim(),
        mensaje: nueva.mensaje.trim(),
      },
    }),
  )
  if (remota) return solicitudDesdeApi(remota)

  const solicitudes = obtenerSolicitudes()
  const creada: SolicitudContacto = {
    ...nueva,
    id: proximoId(solicitudes),
    fecha: new Date().toLocaleDateString('es-CL'),
    estado: 'pendiente',
  }
  guardarEnLocal(CLAVE_SOLICITUDES, [creada, ...solicitudes])
  return creada
}

export const marcarSolicitudRespondida = (id: number): boolean => {
  const remota = apiOpcional(() => {
    pedirSync<MensajeApi>('contacto', `/mensajes/${id}/leido`, { metodo: 'PATCH' })
    return true
  })
  if (remota) return true

  const solicitudes = obtenerSolicitudes()
  const existe = solicitudes.some((s) => s.id === id)
  if (!existe) return false

  const actualizadas: SolicitudContacto[] = solicitudes.map((s) =>
    s.id === id ? { ...s, estado: 'respondida' } : s,
  )
  guardarEnLocal(CLAVE_SOLICITUDES, actualizadas)
  return true
}
//algun dia seras implementado rol recepcionista... algun dia...


export type Rol = 'admin' | 'veterinario' | 'dueno'

export interface Usuario {
    id: number
    run: string
    nombre: string
    apellidos: string
    correo: string
    clave: string
    rol: Rol
}

export interface Servicio {
    id: number
    codigo: string
    nombre: string
    categoria: string
    especie: string
    descripcion: string
    duracion: string
    precio: number
    imagen: string
}

export interface Medicamento {
    id: number
    codigo: string
    nombre: string
    principioActivo: string
    categoria: string
    especie: string
    presentacion: string
    stock: number
    precio: number
    requiereReceta?: boolean 
}

export interface Animal {
    id: number
    nombre: string
    imagen: string
    descripcion: string
}

export interface Doctor {
    id: number
    nombre: string
    especialidad: string
    imagen: string
}



export interface ItemReserva {
    servicio: Servicio
}

//Agrego este para soportar las reservas de hora
export interface Reserva {
  id: number
  nombreDuenio: string
  correoDuenio: string
  telefonoDuenio: string
  nombreMascota: string
  especieMascota: string
  servicioId: number
  servicioNombre: string
  doctorId?: number 
  fecha: string
  hora: string
  estado: 'confirmada' | 'cancelada' | 'completada'
}




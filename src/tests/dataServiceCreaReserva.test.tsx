import { test, expect, beforeEach } from 'vitest'
import { crearReserva, obtenerReservas } from '../services/dataService'

beforeEach(() => {
  localStorage.clear()
})

test('crearReserva guarda una nueva reserva con estado confirmada', () => {
  const nuevaReserva = {
    servicioId: 1,
    servicioNombre: 'Consulta General',
    nombreDuenio: 'Juan Pérez',
    correoDuenio: 'juan@correo.cl',
    telefonoDuenio: '+56912345678',
    nombreMascota: 'Bobby',
    especieMascota: 'Perro',
    fecha: '2026-11-01',
    hora: '10:00'
  }

  const creada = crearReserva(nuevaReserva)
  const todas = obtenerReservas()

  expect(creada.id).toBeDefined()
  expect(creada.estado).toBe('confirmada')
  expect(todas.length).toBe(1)
})
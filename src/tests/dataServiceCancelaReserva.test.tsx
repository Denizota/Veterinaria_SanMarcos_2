import { test, expect, beforeEach } from 'vitest'
import { crearReserva, cancelarReserva, obtenerReservas } from '../services/dataService'

beforeEach(() => {
  localStorage.clear()
})

test('cancelarReserva cambia el estado a cancelada sin eliminar el registro de la lista', () => {
  const creada = crearReserva({
    servicioId: 1,
    servicioNombre: 'Vacunación',
    nombreDuenio: 'Camila',
    correoDuenio: 'camila@correo.cl',
    telefonoDuenio: '+56987654321',
    nombreMascota: 'Pelusa',
    especieMascota: 'Gato',
    fecha: '2026-11-05',
    hora: '12:00'
  })

  const resultado = cancelarReserva(creada.id)
  const todas = obtenerReservas()

  expect(resultado).toBe(true)
  expect(todas.length).toBe(1)
  expect(todas[0].estado).toBe('cancelada')
})
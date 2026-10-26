import { test, expect, beforeEach } from 'vitest'
import { obtenerMedicamentos, eliminarMedicamento } from '../services/dataService'

beforeEach(() => {
  localStorage.clear()
})

test('eliminarMedicamento remueve el producto por su ID', () => {
  const iniciales = obtenerMedicamentos()
  const idAEliminar = iniciales[0].id

  const exito = eliminarMedicamento(idAEliminar)
  const actualizados = obtenerMedicamentos()

  expect(exito).toBe(true)
  expect(actualizados.find((m) => m.id === idAEliminar)).toBeUndefined()
})
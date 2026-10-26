import { test, expect, beforeEach } from 'vitest'
import { obtenerMedicamentos } from '../services/dataService'

beforeEach(() => {
  localStorage.clear()
})

test('obtenerMedicamentos retorna la lista inicial de farmacia', () => {
  const medicamentos = obtenerMedicamentos()
  expect(Array.isArray(medicamentos)).toBe(true)
  expect(medicamentos.length).toBeGreaterThan(0)
})
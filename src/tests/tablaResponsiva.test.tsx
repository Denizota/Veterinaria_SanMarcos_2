// @vitest-environment jsdom
import { test, expect } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import AdminReservas from '../pages/admin/AdminReservas'
import { AuthProvider } from '../context/AuthContext'

test('La vista de reservas incluye un contenedor table-responsive para dispositivos móviles', () => {
  const { container } = render(
    <AuthProvider>
      <MemoryRouter>
        <AdminReservas />
      </MemoryRouter>
    </AuthProvider>
  )

  const contenedorResponsivo = container.querySelector('.table-responsive')
  expect(contenedorResponsivo).not.toBeNull()
})
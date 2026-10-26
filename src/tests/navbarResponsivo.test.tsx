// @vitest-environment jsdom
import { test, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import Navbar from '../components/organisms/Navbar'
import { AuthProvider } from '../context/AuthContext'

beforeEach(() => {
  // Simulamos ancho de un celular 
  window.innerWidth = 375
  window.dispatchEvent(new Event('resize'))
})

test('Navbar abre y cierra el menú colapsable en pantallas móviles', () => {
  render(
    <AuthProvider>
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    </AuthProvider>
  )

  // Buscamos el botón del menú hamburguesa por su atributo aria-label
  const botonToggle = screen.getByRole('button', { name: /abrir menú/i })
  expect(botonToggle).toBeDefined()

  // Simula hacer clic para abrir
  fireEvent.click(botonToggle)
  expect(botonToggle.getAttribute('aria-expanded')).toBe('true')

  // Simula hacer clic para cerrar
  fireEvent.click(botonToggle)
  expect(botonToggle.getAttribute('aria-expanded')).toBe('false')
})
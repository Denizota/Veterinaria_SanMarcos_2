// @vitest-environment jsdom
import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";

import Boton from "../components/atoms/Boton";

test("el botón muestra el texto Ver detalle", () => {
  // Mostramos el botón dentro del router porque se dibuja como enlace.
  render(
    <MemoryRouter>
      <Boton texto="Ver detalle" to="/servicios/3" />
    </MemoryRouter>,
  );

  // Buscamos el texto y comprobamos que coincida.
  const boton = screen.getByText("Ver detalle");

  expect(boton.textContent).toBe("Ver detalle");
});

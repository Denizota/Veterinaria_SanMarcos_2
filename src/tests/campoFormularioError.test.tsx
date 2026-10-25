// @vitest-environment jsdom
import { test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

import CampoFormulario from "../components/molecules/CampoFormulario";

test("el error solo aparece cuando se recibe la propiedad error", () => {
  // Primero mostramos el campo sin error.
  const { rerender } = render(
    <CampoFormulario
      etiqueta="Correo"
      tipo="text"
      nombre="campo-correo"
      valor=""
      alCambiar={vi.fn()}
    />,
  );

  // Sin error no debe existir ninguna alerta.
  expect(screen.queryByRole("alert")).toBeNull();

  // Volvemos a mostrar el mismo campo, ahora con error.
  rerender(
    <CampoFormulario
      etiqueta="Correo"
      tipo="text"
      nombre="campo-correo"
      valor=""
      alCambiar={vi.fn()}
      error="Obligatorio"
    />,
  );

  // La alerta aparece con el texto recibido.
  expect(screen.getByRole("alert").textContent).toBe("Obligatorio");
});

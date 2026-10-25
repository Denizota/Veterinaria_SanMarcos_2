// @vitest-environment jsdom
import { test, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import Farmacia from "../pages/Farmacia";

test("el buscador de farmacia filtra los medicamentos", () => {
  
  render(<Farmacia />);

  
  fireEvent.change(
    screen.getByPlaceholderText("Buscar por nombre, principio activo (ej: Amoxicilina)..."),
    { target: { value: "bravecto" } },
  );

  
  const tarjetas = screen.getAllByRole("heading", { level: 3 });

  expect(tarjetas).toHaveLength(1);
  expect(tarjetas[0].textContent).toBe("Bravecto");
});

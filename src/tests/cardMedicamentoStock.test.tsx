// @vitest-environment jsdom
import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import CardMedicamento from "../components/molecules/CardMedicamento";
import type { Medicamento } from "../types";

test("la tarjeta de medicamento cambia el color del stock según la cantidad", () => {
  // Medicamento de ejemplo con poco stock.
  const medicamento: Medicamento = {
    id: 7,
    codigo: "ME013",
    nombre: "Apoquel 16mg",
    principioActivo: "Oclacitinib",
    categoria: "Dermatología",
    especie: "Perro",
    presentacion: "Blíster 10 comp.",
    stock: 18,
    precio: 22000,
  };

  // Mostramos la tarjeta con 18 unidades.
  const { rerender } = render(<CardMedicamento medicamento={medicamento} />);

  // Con menos de 20 el badge debe ser rojo.
  const badgeBajo = screen.getByText("Stock: 18");

  expect(badgeBajo.className).toContain("bg-danger");

  // Volvemos a mostrar la tarjeta con stock suficiente.
  rerender(<CardMedicamento medicamento={{ ...medicamento, stock: 40 }} />);

  // Con 40 unidades el badge debe ser verde.
  const badgeOk = screen.getByText("Stock: 40");

  expect(badgeOk.className).toContain("bg-success");
});

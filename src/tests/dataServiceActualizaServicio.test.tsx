// @vitest-environment jsdom
import { test, expect } from "vitest";

import { actualizarServicio } from "../services/dataService";

test("actualiza solo los campos enviados", () => {
  // Cambiamos únicamente el precio del servicio 1.
  const actualizado = actualizarServicio(1, { precio: 20000 });

  // El precio cambia y el resto de los datos se mantiene.
  expect(actualizado?.precio).toBe(20000);
  expect(actualizado?.nombre).toBe("Consulta general");

  // Si el id no existe, retorna null.
  expect(actualizarServicio(999, { precio: 1 })).toBeNull();
});

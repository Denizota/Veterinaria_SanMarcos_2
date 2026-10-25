// @vitest-environment jsdom
import { test, expect } from "vitest";

import { obtenerServicioPorId, obtenerServicios } from "../services/dataService";
import { serviciosSeed } from "../data/seed";

test("lista todos los servicios del seed y encuentra uno por id", () => {
  // La lista completa debe tener el mismo largo que el seed.
  expect(obtenerServicios()).toHaveLength(serviciosSeed.length);

  // El servicio 1 se encuentra por su id.
  const servicio = obtenerServicioPorId(1);

  expect(servicio?.nombre).toBe("Consulta general");
});

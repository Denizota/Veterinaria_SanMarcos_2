// @vitest-environment jsdom
import { test, expect } from "vitest";

import { eliminarServicio, obtenerServicioPorId } from "../services/dataService";

// El localStorage del entorno de pruebas no guarda nada, así que esta prueba
// usa su propio almacenamiento en memoria. Vive solo dentro del test.
const datos = new Map<string, string>();
const almacenamiento = {
  getItem: (clave: string) => datos.get(clave) ?? null,
  setItem: (clave: string, valor: string) => {
    datos.set(clave, String(valor));
  },
  removeItem: (clave: string) => {
    datos.delete(clave);
  },
  clear: () => {
    datos.clear();
  },
  key: (indice: number) => Array.from(datos.keys())[indice] ?? null,
  get length() {
    return datos.size;
  },
};

Object.defineProperty(globalThis, "localStorage", { value: almacenamiento, configurable: true });
Object.defineProperty(window, "localStorage", { value: almacenamiento, configurable: true });

test("elimina un servicio y avisa si no existe", () => {
  // Eliminamos el servicio 1 y comprobamos que ya no esté.
  expect(eliminarServicio(1)).toBe(true);
  expect(obtenerServicioPorId(1)).toBeUndefined();

  // Si el id no existe, retorna false.
  expect(eliminarServicio(999)).toBe(false);
});

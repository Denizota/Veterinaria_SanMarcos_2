// @vitest-environment jsdom
import { test, expect } from "vitest";

import { crearServicio, obtenerServicioPorId, obtenerServicios } from "../services/dataService";
import { serviciosSeed } from "../data/seed";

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

test("crea un servicio con el siguiente id y lo guarda", () => {
  // Creamos un servicio nuevo con todos sus datos.
  const creado = crearServicio({
    codigo: "SV099",
    nombre: "Baño medicado",
    categoria: "Otros",
    especie: "Perro",
    descripcion: "Baño con shampoo medicado.",
    duracion: "30 min",
    precio: 12000,
    imagen: "/img/baño-medicado.jpg",
  });

  // Comprobamos el id asignado y que quede guardado en la lista.
  expect(creado.id).toBe(serviciosSeed.length + 1);
  expect(obtenerServicios()).toHaveLength(serviciosSeed.length + 1);
  expect(obtenerServicioPorId(creado.id)?.nombre).toBe("Baño medicado");
});

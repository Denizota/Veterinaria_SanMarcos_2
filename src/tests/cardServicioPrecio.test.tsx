// @vitest-environment jsdom
import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";

import CardServicio from "../components/molecules/CardServicio";
import type { Servicio } from "../types";

test("la tarjeta muestra el nombre y el precio del servicio", () => {
  // Servicio de ejemplo con los datos que debe mostrar la tarjeta.
  const servicio: Servicio = {
    id: 1,
    codigo: "SV001",
    nombre: "Consulta general",
    categoria: "Consultas",
    especie: "Perro / Gato",
    descripcion: "Chequeo completo.",
    duracion: "30 min",
    precio: 15000,
    imagen: "/img/consulta-general.jpg",
  };

  // La tarjeta usa un enlace, por eso va dentro del router.
  render(
    <MemoryRouter>
      <CardServicio servicio={servicio} />
    </MemoryRouter>,
  );

  // Comprobamos el nombre y el precio formateado en pesos.
  const precio = screen.getByText("$15.000");

  expect(screen.getByText("Consulta general")).toBeTruthy();
  expect(precio.textContent).toBe("$15.000");
});

import { useState, useMemo } from 'react'
import { obtenerServicios } from '../services/dataService'
import { categoriasServicio } from '../data/seed'
import CardServicio from '../components/molecules/CardServicio'
import Boton from '../components/atoms/Boton'

function Servicios() {
  // ESTADO 1: Lista completa de servicios traída de LocalStorage/Seed.
  // Usamos una función de inicialización () => obtenerServicios() para que solo consulte el LocalStorage al cargar por primera vez.
  const [servicios] = useState(() => obtenerServicios())

  // ESTADO 2: Almacena la categoría seleccionada en los botones (por defecto 'Todas').
  const [categoriaSel, setCategoriaSel] = useState<string>('Todas')

  // ESTADO 3: Almacena el texto que el usuario escribe en el buscador.
  const [busqueda, setBusqueda] = useState<string>('')

  // HOOK useMemo: Optimiza el rendimiento de los filtros.
  // Recalcula la lista filtrada SOLO cuando cambian [servicios, categoriaSel, busqueda].
  const serviciosFiltrados = useMemo(() => {
    return servicios.filter((s) => {
      // Condición 1: Comprobar si coincide la categoría (o si está seleccionada 'Todas')
      const coincideCat = categoriaSel === 'Todas' || s.categoria === categoriaSel

      // Condición 2: Comprobar si el texto ingresado coincide con el nombre, descripción o especie (sin importar mayúsculas/minúsculas)
      const coincideTexto =
        s.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        s.descripcion.toLowerCase().includes(busqueda.toLowerCase()) ||
        s.especie.toLowerCase().includes(busqueda.toLowerCase())

      // Si ambas condiciones son verdaderas, el servicio se incluye en el resultado
      return coincideCat && coincideTexto
    })
  }, [servicios, categoriaSel, busqueda])

  return (
    <section className="section-pad section-catalogo">
      <div className="container">
        <div className="text-center mb-5">
          <p className="eyebrow">Nuestros Servicios</p>
          <h1 className="section-title">Atención Médica Veterinaria</h1>
          <p className="lead-soft">
            Contamos con servicios integrales para la salud y prevención de tus mascotas.
          </p>
        </div>

        {/* INPUT DE BÚSQUEDA CONTROLADO */}
        <div className="row g-3 mb-4 justify-content-center">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-search text-muted" />
              </span>
              <input
                type="text"
                className="form-control border-start-0 ps-0"
                placeholder="Buscar por servicio, especie o descripción..."
                value={busqueda} // Valor enlazado al estado 'busqueda'
                onChange={(e) => setBusqueda(e.target.value)} // Modifica el estado en cada tecla presionada
              />
            </div>
          </div>
        </div>

        {/* BOTONES DE FILTRADO POR CATEGORÍA */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          {/* Botón para resetear a "Todas" */}
          
          <button
            type="button"
            className={`tab ${categoriaSel === 'Todas' ? 'active' : ''}`}
            onClick={() => setCategoriaSel('Todas')}
          >
            Todas
          </button>

          {/* Mapeo dinámico del arreglo 'categoriasServicio' para renderizar cada botón */}
          {categoriasServicio.map((cat) => (
            <button
              key={cat}
              type="button"
              // Si la categoría del botón es igual a la seleccionada, agrega la clase CSS 'active'
              className={`tab ${categoriaSel === cat ? 'active' : ''}`}
              onClick={() => setCategoriaSel(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* RENDERIZADO CONDICIONAL DE LA LISTA */}
        {serviciosFiltrados.length > 0 ? (
          <div className="row g-4">
            {/* Si hay resultados, mapeamos y renderizamos una tarjeta por cada servicio */}
            {serviciosFiltrados.map((servicio) => (
              <div key={servicio.id} className="col-6 col-lg-3">
                <CardServicio servicio={servicio} />
              </div>
            ))}
          </div>
        ) : (
          // Si el filtro devuelve 0 elementos, se muestra este mensaje de "sin resultados"
          <div className="text-center py-5">
            <i className="bi bi-search fs-1 text-muted d-block mb-2" />
            <h3 className="h5 text-muted">No se encontraron servicios que coincidan con la búsqueda.</h3>
          </div>
        )}
      </div>
    </section>
  )
}

export default Servicios
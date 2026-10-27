import { useState, useMemo } from 'react'
import { obtenerMedicamentos } from '../services/dataService'
import CardMedicamento from '../components/molecules/CardMedicamento'

function Farmacia() {
  // ESTADO 1: Lista total de medicamentos obtenida desde dataService (LocalStorage/Seed).
  const [medicamentos] = useState(() => obtenerMedicamentos())

  // ESTADO 2: Texto ingresado en el buscador.
  const [busqueda, setBusqueda] = useState<string>('')

  // ESTADO 3: Categoría seleccionada (por defecto 'Todas').
  const [categoriaSel, setCategoriaSel] = useState<string>('Todas')

  // Obtener la lista única de categorías de medicamentos para generar los botones automáticamente
  const categoriasUnicas = useMemo(() => {
    const cats = medicamentos.map((m) => m.categoria)
    return Array.from(new Set(cats)) // Set elimina duplicados
  }, [medicamentos])

  // HOOK useMemo: Filtra la lista en tiempo real sin recalcular innecesariamente.
  const medicamentosFiltrados = useMemo(() => {
    return medicamentos.filter((m) => {
      // Condición 1: Coincidencia con la categoría elegida
      const coincideCat = categoriaSel === 'Todas' || m.categoria === categoriaSel

      // Condición 2: Búsqueda por nombre, principio activo o especie
      const coincideTexto =
        m.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        m.principioActivo.toLowerCase().includes(busqueda.toLowerCase()) ||
        m.especie.toLowerCase().includes(busqueda.toLowerCase())

      return coincideCat && coincideTexto
    })
  }, [medicamentos, categoriaSel, busqueda])

  return (
    <section className="section-pad section-mint">
      <div className="container">
        {/* Título de la sección */}
        <div className="text-center mb-5">
          <p className="eyebrow">Farmacia Veterinaria</p>
          <h1 className="section-title">Medicamentos e Insumos</h1>
          <p className="lead-soft">
            Catálogo completo de tratamientos prescritos y venta autorizada en nuestra clínica.
          </p>
        </div>

        {/* BARRA DE BÚSQUEDA */}
        <div className="row g-3 mb-4 justify-content-center">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-search text-muted" />
              </span>
              <input
                type="text"
                className="form-control border-start-0 ps-0"
                placeholder="Buscar por nombre, principio activo (ej: Amoxicilina)..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* FILTROS POR CATEGORÍA DE MEDICAMENTO */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          <button
            type="button"
            className={`tab ${categoriaSel === 'Todas' ? 'active' : ''}`}
            onClick={() => setCategoriaSel('Todas')}
          >
            Todas
          </button>

          {categoriasUnicas.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`tab ${categoriaSel === cat ? 'active' : ''}`}
              onClick={() => setCategoriaSel(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* GRID DE RESULTADOS */}
        {medicamentosFiltrados.length > 0 ? (
          <div className="row g-4">
            {medicamentosFiltrados.map((med) => (
              <div key={med.id} className="col-md-6 col-lg-4">
                <CardMedicamento medicamento={med} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <i className="bi bi-capsule fs-1 text-muted d-block mb-2" />
            <h3 className="h5 text-muted">No encontramos medicamentos que coincidan con tu búsqueda.</h3>
          </div>
        )}
      </div>
    </section>
  )
}

export default Farmacia
import { Link } from "react-router"
import CardAnimal from "../components/molecules/CardAnimal"
import BannerCarrusel from "../components/organisms/BannerCarrusel"
import { animales, categoriasServicio } from "../data/seed"

const trust = [
    { num: '2009', label: 'atendiendo Rancagua desde' },
    { num: '4', label: 'especies: perros, gatos, conejos y aves' },
    { num: '24 h', label: 'resultados de laboratorio' },
    { num: '25', label: 'pacientes atendidos al día' },
]

function Inicio() {
  return (
    <>
        <BannerCarrusel />

        {/* Barra de confianza */}
        <section className="trust">
            <div className="container py-4">
            <div className="row text-center text-md-start gy-3">
                {trust.map((t) => (
                <div key={t.num} className="col-6 col-md-3">
                    <span className="trust-num d-block">{t.num}</span>
                    <span className="trust-label">{t.label}</span>
                </div>
                ))}
            </div>
            </div>
        </section>

        <section className="section-pad">
            <div className="container">
            <p className="eyebrow text-center">Especies</p>
            <h2 className="section-title text-center mb-5">Nuestros ilustres colaboradores</h2>
            <div className="row g-4 justify-content-center">
                {animales.map((a) => (
                <div key={a.id} className="col-6 col-md">
                    <CardAnimal animal={a} />
                </div>
                ))}
            </div>
            </div>
        </section>

        
        </>
    )
}

export default Inicio

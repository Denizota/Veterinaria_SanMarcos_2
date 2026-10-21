import { useEffect, useState } from 'react'
import Imagen from '../atoms/Imagen'




const slides = [
    { imagen: '/img/foto_banner1.jpg', nombre: 'Perros' },
    { imagen: '/img/foto_banner2.jpg', nombre: 'Gatos' },
    { imagen: '/img/foto_banner3.jpg', nombre: 'Conejos' },
    { imagen: '/img/foto_banner4.jpg', nombre: 'Aves' },
]



function BannerCarrusel() {
    const [activo, setActivo] = useState(0)

    useEffect(() => {
        const t = setInterval(() => setActivo((i) => (i + 1) % slides.length), 4000)
        return () => clearInterval(t)
    }, [])

    return (
        <section className="hero">
        <div className="container position-relative">
            <div className="hero-slide">
            <Imagen
                key={activo}
                imagen={slides[activo].imagen}
                alt={slides[activo].nombre}
                className="hero-slide-art"
            />
            <div className="hero-fade" aria-hidden="true" />
            <div className="hero-copy">
                <p className="eyebrow">Rancagua · desde 2009</p>
                <h1>
                Atención integral para tu mascota
                <br />
                <em>hecha con cariño</em>
                </h1>
                <p>
                Contamos con profesionales altamente capacitados e instalaciones de primer
                nivel. Perros, gatos, conejos y aves en un solo lugar.
                </p>
            </div>
            </div>

            <div className="hero-dots">
            {slides.map((s, i) => (
                <button
                key={s.nombre}
                type="button"
                aria-label={`Ver ${s.nombre}`}
                aria-current={i === activo}
                className={i === activo ? 'active' : ''}
                onClick={() => setActivo(i)}
                />
            ))}
            </div>
        </div>
        </section>
    )
}

export default BannerCarrusel

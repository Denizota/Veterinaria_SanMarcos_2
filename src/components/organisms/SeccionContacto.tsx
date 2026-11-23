import FormularioContacto from './FormularioContacto'
import Botonpruebas from "../atoms/BotonPruebas"


function SeccionContacto() {
    return (
        <section className="section-pad" id="contacto">
        <div className="container">
            <div className="text-center mb-4">
            <h2 className="section-title">Contáctanos</h2>
            <p className="lead-soft">
                Estamos disponibles para responder tus dudas, consultas o emergencias médicas.
            </p>
            </div>
            <div className="row g-4">
            <div className="col-lg-5">
                <div className="card info-card contact-info h-100">
                <h3>Información de la Clínica</h3>
                <h5>Ubicación principal</h5>
                <p className="mb-0">Rancagua, Región del Libertador General Bernardo O'Higgins.</p>
                <h5>Teléfonos de atención</h5>
                <p className="mb-0">
                    Recepción: +56 2 2999 1234
                    <br />
                    <span className="urgent">Urgencias (24/7): +56 9 8765 4321</span>
                </p>
                <h5>Horario de atención</h5>
                <p className="mb-0">
                    Lunes a Viernes: 09:00 - 19:00 hrs
                    <br />
                    Sábados: 09:00 - 14:00 hrs
                </p>
                </div>
            </div>
            <div className="col-lg-7">
                <div className="card cart-card">
                <h3 className="h5 mb-3">Envíanos un mensaje</h3>
                <FormularioContacto />
                </div>
            </div>
            <div className="col-12">
                <div className="map-frame">
                <iframe
                    title="Mapa Veterinaria San Marcos, Rancagua"
                    loading="lazy"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-70.7550%2C-34.3560%2C-70.7150%2C-34.3260&layer=mapnik&marker=-34.3410%2C-70.7350"
                />
                </div>
            </div>
            </div>
        </div>
        </section>
    )
}

export default SeccionContacto

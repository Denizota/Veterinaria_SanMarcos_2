import Boton from '../atoms/Boton'



function SeccionNosotros() {
  return (
        <section className="section-pad section-mint" id="nosotros">
        <div className="container">
            <p className="eyebrow">Nosotros</p>
            <h2 className="section-title">Sobre Veterinaria San Marcos</h2>
            <p className="lead-soft mb-4">Cuidado, compromiso y salud integral para tus mascotas desde 2009.</p>

            <div className="row g-4">
            <div className="col-lg-6">
                <div className="card info-card">
                <h3>Nuestra Historia</h3>
                <p>
                    <b>Veterinaria San Marcos</b> fue fundada en el año <b>2009</b> en la ciudad de
                    Rancagua, Región del Libertador General Bernardo O'Higgins. Nacimos con el
                    propósito de ofrecer una atención médica veterinaria cercana, ética y de alta
                    calidad para acompañar a las familias de la zona en el cuidado de sus mascotas.
                </p>
                <p>
                    Con más de una década de trayectoria, nos hemos consolidado como un centro de
                    confianza gracias a nuestro compromiso con el bienestar animal y la constante
                    actualización de nuestras técnicas de diagnóstico y tratamiento.
                </p>
                </div>
            </div>
            <div className="col-lg-6">
                <div className="card info-card">
                <h3>Nuestro Equipo Humano</h3>
                <p>Para garantizar una atención multidisciplinaria y oportuna, nuestra clínica cuenta con:</p>
                <ul className="mini-list">
                    <li><b>3 Médicos Veterinarios:</b> consultas generales, medicina preventiva, vacunación y cirugías.</li>
                    <li><b>1 Técnico Veterinario:</b> laboratorio, cuidados de enfermería y asistencia quirúrgica.</li>
                    <li><b>1 Recepcionista Administrativa:</b> atención al cliente, agendas y fichas clínicas.</li>
                </ul>
                </div>
            </div>
            <div className="col-md-6">
                <div className="card info-card">
                <h3 className="text-success">Misión</h3>
                <p>
                    Proporcionar servicios veterinarios integrales orientados a la prevención,
                    diagnóstico oportuno y tratamiento efectivo de enfermedades en mascotas de
                    Rancagua, promoviendo la tenencia responsable.
                </p>
                </div>
            </div>
            <div className="col-md-6">
                <div className="card info-card">
                <h3 className="text-success">Visión</h3>
                <p>
                    Ser la clínica veterinaria referente de la Región de O'Higgins, destacando por
                    la excelencia médica, el trato humano cálido y la confianza de nuestros clientes.
                </p>
                </div>
            </div>
            </div>

            <div className="text-center mt-4">
            <Boton to="/contacto" className="btn btn-soft" texto="Ir a contacto" />
            </div>
        </div>
        </section>
    )
}

export default SeccionNosotros

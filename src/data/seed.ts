import { Animal, Doctor, Medicamento, Servicio, Usuario } from "../types"

export const usuariosSeed: Usuario[] = [
    {
        id: 1,
        run: '1234567-8',
        nombre: 'Admin',
        apellidos: 'San Marcos',
        correo: 'admin@vetsanmarcos.cl',
        clave: 'admin123',
        rol: 'admin',
    },
    {
        id: 2,
        run: '7654321-0',
        nombre: 'Camila',
        apellidos: 'Rojas',
        correo: 'camila@correo.cl',
        clave: 'cliente123',
        rol: 'dueno',
    },
    {
        id: 3,
        run: '11222333-4',
        nombre: 'Dra. María',
        apellidos: 'González',
        correo: 'vet@vetsanmarcos.cl',
        clave: 'vet123',
        rol: 'veterinario',
    },
]

export const serviciosSeed: Servicio[] = [
    { id: 1, codigo: 'SV001', nombre: 'Consulta general', categoria: 'Consultas', especie: 'Perro / Gato', descripcion: 'Chequeo completo con diagnóstico y recomendaciones para tu mascota.', duracion: '30 min', precio: 15000, imagen: '/img/consulta-general.jpg' },
    { id: 2, codigo: 'SV002', nombre: 'Consulta urgencia', categoria: 'Consultas', especie: 'Perro / Gato', descripcion: 'Atención inmediata. Fuera de horario tiene un recargo de $10.000.', duracion: '30 min', precio: 25000, imagen: '/img/urgencia.jpg' },
    { id: 3, codigo: 'SV003', nombre: 'Control postoperatorio', categoria: 'Consultas', especie: 'Perro / Gato', descripcion: 'Revisión de heridas y evolución tras una cirugía.', duracion: '20 min', precio: 10000, imagen: '/img/postoperatorio.jpg' },
    { id: 4, codigo: 'SV004', nombre: 'Consulta ave / conejo', categoria: 'Consultas', especie: 'Ave / Conejo', descripcion: 'Consulta dedicada para exóticos, con manejo amable.', duracion: '30 min', precio: 18000, imagen: '/img/consulta-exoticos.jpg' },
    { id: 5, codigo: 'SV005', nombre: 'Segunda opinión médica', categoria: 'Consultas', especie: 'Todas', descripcion: 'Revisión del caso por otro profesional, con informe de lo observado.', duracion: '40 min', precio: 20000, imagen: '/img/segunda-opinion.jpg' },
    { id: 6, codigo: 'VA001', nombre: 'Vacuna antirrábica canina', categoria: 'Vacunación', especie: 'Perro', descripcion: 'Obligatoria por ley. Protege a tu perro y a tu familia.', duracion: '10 min', precio: 12000, imagen: '/img/vacuna-antirrabica.jpg' },
    { id: 7, codigo: 'VA002', nombre: 'Vacuna séxtuple canina', categoria: 'Vacunación', especie: 'Perro', descripcion: 'Refuerzo anual contra las principales enfermedades.', duracion: '10 min', precio: 18000, imagen: '/img/vacuna-sextuple.jpg' },
    { id: 8, codigo: 'VA003', nombre: 'Vacuna bivalente felina', categoria: 'Vacunación', especie: 'Gato', descripcion: 'Protección contra las enfermedades respiratorias más comunes.', duracion: '10 min', precio: 15000, imagen: '/img/vacuna-bivalente-felina.jpg' },
    { id: 9, codigo: 'VA004', nombre: 'Vacuna triple felina', categoria: 'Vacunación', especie: 'Gato', descripcion: 'Refuerzo anual para gatos.', duracion: '10 min', precio: 17000, imagen: '/img/vacuna-felina.jpg' },
    { id: 10, codigo: 'VA005', nombre: 'Vacuna Bordetella canina', categoria: 'Vacunación', especie: 'Perro', descripcion: 'Recomendada para perros que conviven con otros perros.', duracion: '10 min', precio: 14000, imagen: '/img/vacuna-bordetella.jpg' },
    { id: 11, codigo: 'VA006', nombre: 'Vacuna antirrábica felina', categoria: 'Vacunación', especie: 'Gato', descripcion: 'Protección antirrábica anual para gatos.', duracion: '10 min', precio: 12000, imagen: '/img/vacuna-antirrabica-felina.jpg' },
    { id: 12, codigo: 'CI001', nombre: 'Esterilización hembra canina', categoria: 'Cirugía', especie: 'Perra', descripcion: 'Incluye anestesia y hospitalización de 24 horas.', duracion: '90 min', precio: 80000, imagen: '/img/esterilizacion-canina.jpg' },
    { id: 13, codigo: 'CI002', nombre: 'Esterilización macho canino', categoria: 'Cirugía', especie: 'Perro', descripcion: 'Procedimiento ambulatorio con control posterior.', duracion: '60 min', precio: 60000, imagen: '/img/esterilizacion-macho-canino.jpg' },
    { id: 14, codigo: 'CI003', nombre: 'Esterilización hembra felina', categoria: 'Cirugía', especie: 'Gata', descripcion: 'Incluye anestesia y hospitalización de 12 horas.', duracion: '60 min', precio: 65000, imagen: '/img/esterilizacion-felina.jpg' },
    { id: 15, codigo: 'CI004', nombre: 'Esterilización macho felino', categoria: 'Cirugía', especie: 'Gato', descripcion: 'Procedimiento ambulatorio con control posterior.', duracion: '45 min', precio: 50000, imagen: '/img/esterilizacion-macho-felino.jpg' },
    { id: 16, codigo: 'CI005', nombre: 'Extirpación de tumor cutáneo', categoria: 'Cirugía', especie: 'Perro / Gato', descripcion: 'Cirugía con estudio del tejido extraído.', duracion: '60 min', precio: 120000, imagen: '/img/extirpacion-tumor.jpg' },
    { id: 17, codigo: 'CI006', nombre: 'Cesárea de urgencia', categoria: 'Cirugía', especie: 'Perra / Gata', descripcion: 'Pabellón equipado y monitoreo constante.', duracion: '120 min', precio: 180000, imagen: '/img/cesarea.jpg' },
    { id: 18, codigo: 'DE001', nombre: 'Desparasitación interna pequeños (<10 kg)', categoria: 'Desparasitación', especie: 'Perro', descripcion: 'Control de parásitos intestinales para perros pequeños.', duracion: '5 min', precio: 8000, imagen: '/img/desparasitacion-interna.jpg' },
    { id: 19, codigo: 'DE002', nombre: 'Desparasitación interna medianos (10-25 kg)', categoria: 'Desparasitación', especie: 'Perro', descripcion: 'Control de parásitos intestinales según el peso del perro.', duracion: '5 min', precio: 9500, imagen: '/img/desparasitacion-medianos.jpg' },
    { id: 20, codigo: 'DE003', nombre: 'Desparasitación interna grandes (>25 kg)', categoria: 'Desparasitación', especie: 'Perro', descripcion: 'Control de parásitos intestinales para perros grandes.', duracion: '5 min', precio: 11000, imagen: '/img/desparasitacion-grandes.jpg' },
    { id: 21, codigo: 'DE004', nombre: 'Desparasitación interna felina', categoria: 'Desparasitación', especie: 'Gato', descripcion: 'Control de parásitos intestinales en gatos.', duracion: '5 min', precio: 8000, imagen: '/img/desparasitacion-felina.jpg' },
    { id: 22, codigo: 'DE005', nombre: 'Antiparasitario externo (pipeta)', categoria: 'Desparasitación', especie: 'Perro / Gato', descripcion: 'Incluye la aplicación en la clínica.', duracion: '5 min', precio: 7500, imagen: '/img/antiparasitario-externo.jpg' },
    { id: 23, codigo: 'EX001', nombre: 'Hemograma completo', categoria: 'Exámenes', especie: 'Perro / Gato', descripcion: 'Resultado en 24-48 horas.', duracion: '30 min', precio: 22000, imagen: '/img/hemograma.jpg' },
    { id: 24, codigo: 'EX002', nombre: 'Perfil bioquímico completo', categoria: 'Exámenes', especie: 'Perro / Gato', descripcion: 'Evalúa el funcionamiento de los órganos principales.', duracion: '30 min', precio: 35000, imagen: '/img/perfil-bioquimico.jpg' },
    { id: 25, codigo: 'EX003', nombre: 'Radiografía (1 proyección)', categoria: 'Exámenes', especie: 'Perro / Gato', descripcion: 'Imagen diagnóstica con informe del especialista.', duracion: '20 min', precio: 28000, imagen: '/img/radiografia.jpg' },
    { id: 26, codigo: 'EX004', nombre: 'Ecografía abdominal', categoria: 'Exámenes', especie: 'Perro / Gato', descripcion: 'Estudio completo de los órganos abdominales.', duracion: '30 min', precio: 45000, imagen: '/img/ecografia.jpg' },
    { id: 27, codigo: 'EX005', nombre: 'Test de leishmaniasis', categoria: 'Exámenes', especie: 'Perro', descripcion: 'Detección de leishmaniasis con resultado en 24 horas.', duracion: '20 min', precio: 18000, imagen: '/img/leishmaniasis.jpg' },
    { id: 28, codigo: 'OT001', nombre: 'Corte de uñas', categoria: 'Otros', especie: 'Perro / Gato', descripcion: 'Manejo suave y sin apuro.', duracion: '15 min', precio: 5000, imagen: '/img/corte-unas.jpg' },
    { id: 29, codigo: 'OT002', nombre: 'Limpieza dental', categoria: 'Otros', especie: 'Perro / Gato', descripcion: 'Requiere anestesia. Adiós mal aliento.', duracion: '45 min', precio: 55000, imagen: '/img/limpieza-dental.jpg' },
    { id: 30, codigo: 'OT003', nombre: 'Microchip identificación', categoria: 'Otros', especie: 'Perro / Gato', descripcion: 'Incluye el registro del chip.', duracion: '10 min', precio: 15000, imagen: '/img/microchip.jpg' },
    { id: 31, codigo: 'OT004', nombre: 'Hospitalización (por día)', categoria: 'Otros', especie: 'Perro / Gato', descripcion: 'Cuidado y monitoreo durante 24 horas.', duracion: '24 h', precio: 30000, imagen: '/img/hospitalizacion.jpg' },
]

export const medicamentosSeed: Medicamento[] = [
    { id: 1, codigo: 'ME001', nombre: 'Amoxibay 250mg', principioActivo: 'Amoxicilina', categoria: 'Antibióticos', especie: 'Perro / Gato', presentacion: 'Blíster 10 comp.', stock: 45, precio: 4200 },
    { id: 2, codigo: 'ME002', nombre: 'Enrox 50mg', principioActivo: 'Enrofloxacino', categoria: 'Antibióticos', especie: 'Perro / Gato', presentacion: 'Blíster 10 comp.', stock: 30, precio: 6800 },
    { id: 3, codigo: 'ME004', nombre: 'Nexgard', principioActivo: 'Afoxolaner', categoria: 'Antiparasitarios', especie: 'Perro', presentacion: 'Masticable 1 unid.', stock: 60, precio: 9500 },
    { id: 4, codigo: 'ME005', nombre: 'Bravecto', principioActivo: 'Fluralaner', categoria: 'Antiparasitarios', especie: 'Perro', presentacion: 'Masticable 1 unid.', stock: 40, precio: 18900 },
    { id: 5, codigo: 'ME006', nombre: 'Revolution Plus', principioActivo: 'Selamectina + Sarolaner', categoria: 'Antiparasitarios', especie: 'Gato', presentacion: 'Pipeta 1 unid.', stock: 35, precio: 14500 },
    { id: 6, codigo: 'ME009', nombre: 'Meloxicam 1mg', principioActivo: 'Meloxicam', categoria: 'Antiinflamatorios', especie: 'Perro / Gato', presentacion: 'Blíster 10 comp.', stock: 55, precio: 4500 },
    { id: 7, codigo: 'ME013', nombre: 'Apoquel 16mg', principioActivo: 'Oclacitinib', categoria: 'Dermatología', especie: 'Perro', presentacion: 'Blíster 10 comp.', stock: 18, precio: 22000 },
    { id: 8, codigo: 'ME016', nombre: 'Vetmedin 2.5mg', principioActivo: 'Pimobendan', categoria: 'Cardíaco', especie: 'Perro', presentacion: 'Blíster 10 comp.', stock: 15, precio: 28000 },
    { id: 9, codigo: 'ME018', nombre: 'Nobivac DHPPi', principioActivo: 'Vacuna polivalente', categoria: 'Vacunas', especie: 'Perro', presentacion: 'Vial 1 dosis', stock: 48, precio: 8500 },
    { id: 10, codigo: 'ME021', nombre: 'Omega vet 3-6-9', principioActivo: 'Ácidos grasos omega', categoria: 'Suplementos', especie: 'Perro / Gato', presentacion: 'Frasco 100 ml', stock: 30, precio: 9900 },
]

export const animales: Animal[] = [
    { id: 1, nombre: 'Perro', imagen: '/img/perro.jpg', descripcion: 'El mejor amigo amigo del hombre. Lindo, tierno y adorable.' },
    { id: 2, nombre: 'Gato', imagen: '/img/gato.jpg', descripcion: 'Bonitos, peluditos, independientes y aterradores gatinhos !!' },
    { id: 3, nombre: 'Conejo', imagen: '/img/conejo.jpg', descripcion: 'Suave, tímido, amantes de los perejiles...' },
    { id: 4, nombre: 'Ave', imagen: '/img/ave.jpg', descripcion: 'Abre tus alas y vuela !! Noble criatura emplumada !!' },
    { id: 5, nombre: 'Perrito adorable', imagen: '/img/perrito-adorable.jpg', descripcion: 'Adorables cachorros y perritos de todas las edades. Los mas adorables, bellos y tiernos del mundo..' },
]

export const doctores: Doctor[] = [
    { id: 1, nombre: 'Dr. Emil Sinclair', especialidad: 'Medicina general', imagen: '/img/doctora-emilia.jpg' },
    { id: 2, nombre: 'Dr. Max Demian', especialidad: 'Cirugía', imagen: '/img/doctor-mateo.jpg' },
    { id: 3, nombre: 'Dra. Frau Eva', especialidad: 'Exóticos y dermatología', imagen: '/img/doctora-valentina.jpg' },
]

export const categoriasServicio = [
    'Consultas',
    'Vacunación',
    'Cirugía',
    'Desparasitación',
    'Exámenes',
    'Otros',
]


import type { Animal } from '../../types'
import Imagen from '../atoms/Imagen'



function CardAnimal({ animal }: { animal: Animal }) {
    return (
        <div className="animal-card">
        <Imagen imagen={animal.imagen} alt={animal.nombre} className="animal-circle" />
        <div className="a-name">{animal.nombre}</div>
        <div className="a-desc">{animal.descripcion}</div>
        </div>
    )
}

export default CardAnimal

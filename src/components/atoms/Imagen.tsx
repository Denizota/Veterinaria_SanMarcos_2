import { useState } from 'react'


//no sabia q la imagen tambien era un atomo...
interface ImagenProps {
  imagen: string
  alt: string
  className?: string
}



function Imagen({ imagen, alt, className = 'svc-thumb' }: ImagenProps) {
    const [falta, setFalta] = useState(false)
    if (falta) {
        return (
        <div className={`img-falta ${className}`} role="img" aria-label={alt}>
            <span>{imagen.split('/').pop()}</span>
        </div>
        )
    }
    return <img className={className} src={imagen} alt={alt} onError={() => setFalta(true)} />
}

export default Imagen

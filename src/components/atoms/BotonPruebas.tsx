import { Link } from "react-router"


interface BotonProps {
    texto: string
    className?: string
    to?: string
    type?: 'button' | 'submit'
    onClick?: () => void
    deshabilitado?: boolean
}




function Boton({ texto, className = ' btn btn-danger', to = "/Nosotros", type = 'button', onClick, deshabilitado = false }: BotonProps) {
    if (to) {
        return (
        <Link to={to} className={className}>
            {texto}
        </Link>
        )
    }
    return (
        <button type={type} onClick={onClick} disabled={deshabilitado} className={className}>
        {texto}
        </button>
    )
}

export default Boton

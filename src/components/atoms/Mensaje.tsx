interface MensajeProps {
    tipo: 'error' | 'exito'
    texto: string
}



function Mensaje({ tipo, texto }: MensajeProps) {
    if (tipo === 'exito') {
        return (
        <div className="success-box" role="status">
            {texto}
        </div>
        )
    }
    return (
        <div className="auth-error" role="alert">
        {texto}
        </div>
    )
}

export default Mensaje

import Input from '../atoms/Input'

interface CampoFormularioProps {
    etiqueta: string
    tipo: string
    nombre: string
    valor: string
    alCambiar: (valor: string) => void
    placeholder?: string
    error?: string
}



function CampoFormulario({
    etiqueta,
    tipo,
    nombre,
    valor,
    alCambiar,
    placeholder,
    error,
    }: CampoFormularioProps) {
    return (
        <div className="auth-field">
        <label htmlFor={nombre}>{etiqueta}</label>
        <Input tipo={tipo} nombre={nombre} id={nombre} valor={valor} alCambiar={alCambiar} placeholder={placeholder} />
        {error && (
            <div className="text-danger small mt-1" role="alert">
            {error}
            </div>
        )}
        </div>
    )
}

export default CampoFormulario

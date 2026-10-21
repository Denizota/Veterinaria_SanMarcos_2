interface InputProps {
    tipo: string
    nombre: string
    valor: string
    alCambiar: (valor: string) => void
    placeholder?: string
    id?: string
    min?: string
}



function Input({ tipo, nombre, valor, alCambiar, placeholder, id, min }: InputProps) {
    return (
        <input
        id={id}
        type={tipo}
        name={nombre}
        className="form-control"
        value={valor}
        min={min}
        placeholder={placeholder}
        onChange={(e) => alCambiar(e.target.value)}
        />
    )
}

export default Input

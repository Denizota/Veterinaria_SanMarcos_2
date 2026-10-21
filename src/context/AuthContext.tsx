//esto fue gugliado

import { createContext, ReactNode, useContext, useState } from "react"
import { usuariosSeed } from "../data/seed"
import { Usuario } from "../types"



interface AuthValue {
    usuario: Usuario | null
    esAdmin: boolean
    iniciarSesion: (correo: string, clave: string) => Usuario | null
    cerrarSesion: () => void
}

const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [usuario, setUsuario] = useState<Usuario | null>(null)

    // Autenticación simulada contra la fuente de datos (sin backend).
    const iniciarSesion: AuthValue['iniciarSesion'] = (correo, clave) => {
        const encontrado = usuariosSeed.find(
        (u) => u.correo.toLowerCase() === correo.trim().toLowerCase() && u.clave === clave,
        )
        if (encontrado) {
        setUsuario(encontrado)
        return encontrado
        }
        return null
    }

    const cerrarSesion = () => setUsuario(null)

    const value: AuthValue = {
        usuario,
        esAdmin: usuario?.rol === 'admin',
        iniciarSesion,
        cerrarSesion,
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthValue {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
    return ctx
}

//esto fue gugliado

import { createContext, ReactNode, useContext, useState } from "react"
import { usuariosSeed } from "../data/seed"
import { Usuario } from "../types"
import {
    AuthRespuesta,
    ErrorApi,
    guardarTokens,
    limpiarSesion,
    pedirSync,
    rolDesdeApi,
} from "../services/api"



interface AuthValue {
    usuario: Usuario | null
    esAdmin: boolean
    iniciarSesion: (correo: string, clave: string) => Usuario | null
    cerrarSesion: () => void
}

const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [usuario, setUsuario] = useState<Usuario | null>(null)

    // Autenticación contra el microservicio de usuarios.
    // Si el servidor está apagado, sigue la autenticación simulada de abajo.
    const iniciarSesion: AuthValue['iniciarSesion'] = (correo, clave) => {
        // Un token viejo en el navegador haría fallar el login con 401.
        limpiarSesion()

        try {
        const datos = pedirSync<AuthRespuesta>('usuarios', '/auth/login', {
            metodo: 'POST',
            cuerpo: { correo: correo.trim(), clave },
        })
        guardarTokens(datos.accessToken, datos.refreshToken)
        const desdeApi: Usuario = {
            id: datos.usuarioId,
            run: '',
            nombre: datos.nombre,
            apellidos: '',
            correo: datos.correo,
            clave: '',
            rol: rolDesdeApi(datos.rol),
        }
        setUsuario(desdeApi)
        return desdeApi
        } catch (error) {
        // El servicio respondió y rechazó las credenciales.
        if (error instanceof ErrorApi) return null
        }

        const encontrado = usuariosSeed.find(
        (u) => u.correo.toLowerCase() === correo.trim().toLowerCase() && u.clave === clave,
        )
        if (encontrado) {
        setUsuario(encontrado)
        return encontrado
        }
        return null
    }

    const cerrarSesion = () => {
        limpiarSesion()
        setUsuario(null)
    }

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

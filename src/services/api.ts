import type { 
    Rol, 
    Usuario
} from '../types'


export const BASES = {
    usuarios: 'http://localhost:8080/api/v1',
    mascotas: 'http://localhost:8080/api/v1',
    catalogo: 'http://localhost:8080/api/v1',
    citas: 'http://localhost:8080/api/v1',
    farmacia: 'http://localhost:8080/api/v1',
    compras: 'http://localhost:8080/api/v1',
    contacto: 'http://localhost:8080/api/v1'
}

export type ServicioApi = keyof typeof BASES

const CLAVE_TOKEN = 'san_marcos_token'
const CLAVE_REFRESH = 'san_marcos_refresh'
const CLAVE_USUARIO = 'san_marcos_usuario'

export const EVENTO_SESION_EXPIRADA = 'san_marcos:sesion-expirada'

export class ErrorApi extends Error {
    estado: number

    constructor(estado: number, mensaje: string) {
        super(mensaje)
        this.estado = estado
    }
}

const ROLEs_API: Record<string, Rol> = {
    ADMIN: 'admin',
    RECEPCIONISTA: 'recepcionista',
    VETERINARIO: 'veterinario',
    DUENO: 'dueno',
}

export const rolDesdeApi = (rol: string): Rol => ROLEs_API[rol] ?? 'dueno'

export const rolHaciaApi = (rol: Rol): string => rol.toUpperCase()

export interface AuthRespuesta {
    accessToken: string
    refreshToken: string
    usuarioId: number
    correo: string
    nombre: string
    rol: string
}

export const guardarTokens = (accessToken: string, refreshToken: string): void => {
    localStorage.setItem(CLAVE_TOKEN, accessToken)
    localStorage.setItem(CLAVE_REFRESH, refreshToken)
}

export const obtenerToken = (): string | null => localStorage.getItem(CLAVE_TOKEN)

export const guardarUsuarioSesion = (usuario: Usuario): void => {
    localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario))
}

export const leerUsuarioSesion = (): Usuario | null => {
    try {
        const guardado = localStorage.getItem(CLAVE_USUARIO)
        return guardado ? (JSON.parse(guardado) as Usuario) : null
    } catch {
        return null
    }
}

export const limpiarSesion = (): void => {
    localStorage.removeItem(CLAVE_TOKEN)
    localStorage.removeItem(CLAVE_REFRESH)
    localStorage.removeItem(CLAVE_USUARIO)
}

let refrescoEnCurso: Promise<boolean> | null = null

function renovarToken(): Promise<boolean> {
    const refreshToken = localStorage.getItem(CLAVE_REFRESH)
    if (!refreshToken) return Promise.resolve(false)

    if (!refrescoEnCurso) {
        refrescoEnCurso = fetch(`${BASES.usuarios}/auth/refresh`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refreshToken }),
        })
        .then(async (respuesta) => {
            if (!respuesta.ok) return false
            const datos = (await respuesta.json()) as AuthRespuesta
            guardarTokens(datos.accessToken, datos.refreshToken)
            return true
        })
        .catch(() => false)
        .finally(() => {
            refrescoEnCurso = null
        })
    }

    const enCurso = refrescoEnCurso
    return enCurso
}

const MENSAJES_GENERICOS = ['Forbidden', 'Unauthorized', 'Not Found', 'Bad Request', 'Internal Server Error']

function mensajeDeError(estado: number, datos: unknown): string {
    if (datos && typeof datos === 'object') {
        const cuerpo = datos as Record<string, unknown>
        if (typeof cuerpo.detail === 'string' && cuerpo.detail.trim()) return cuerpo.detail
        if (
            typeof cuerpo.message === 'string' &&
            cuerpo.message.trim() &&
            !MENSAJES_GENERICOS.includes(cuerpo.message)
        ) {
            return cuerpo.message
        }
    }
    if (estado === 401) return 'Debes iniciar sesión para tener acceso  a esta información !!'
    if (estado === 403) return 'Tu rol no tiene permisos para realizar esta acción !!'
    if (estado === 404) return 'No se encontró la información solicitada !!'
    return `Ocurrió un error inesperado (${estado}).`
}

interface Opciones {
    metodo?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
    cuerpo?: unknown
}

export async function pedir<T>(
    servicio: ServicioApi,
    ruta: string,
    opciones: Opciones = {},
): Promise<T> {
    const ejecutar = (): Promise<Response> => {
        const cabeceras: Record<string, string> = {}
        const token = obtenerToken()
        if (token) cabeceras.Authorization = `Bearer ${token}`
        if (opciones.cuerpo !== undefined) cabeceras['Content-Type'] = 'application/json'

        return fetch(`${BASES[servicio]}${ruta}`, {
            method: opciones.metodo ?? 'GET',
            headers: cabeceras,
            body: opciones.cuerpo !== undefined ? JSON.stringify(opciones.cuerpo) : undefined,
        })
    }

    let respuesta: Response
    try {
        respuesta = await ejecutar()
    } catch {
        throw new ErrorApi(0, 'No se pudo conectar con el servidor. Revisa que el microservicio esté encendido.')
    }

    if (respuesta.status === 401 && obtenerToken()) {
        const renovado = await renovarToken()
        if (renovado) {
            try {
                respuesta = await ejecutar()
            } catch {
                throw new ErrorApi(0, 'No se pudo conectar con el servidor. Revisa que el microservicio esté encendido.')
            }
        } else {
            limpiarSesion()
            window.dispatchEvent(new Event(EVENTO_SESION_EXPIRADA))
            throw new ErrorApi(401, 'Tu sesión expiró. Vuelve a iniciar sesión.')
        }
    }

    if (respuesta.status === 204) return undefined as T

    const texto = await respuesta.text()
    let datos: unknown = null
    if (texto) {
        try {
            datos = JSON.parse(texto)
        } catch {
            datos = texto
        }
    }

    if (!respuesta.ok) {
        throw new ErrorApi(respuesta.status, mensajeDeError(respuesta.status, datos))
    }

    return datos as T
}

const SERVICIOS_CAIDOS: Partial<Record<ServicioApi, number>> = {}
const ESPERA_REINTENTO = 15000

const sinServidor = (servicio: ServicioApi) => {
    if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return true
    const caido = SERVICIOS_CAIDOS[servicio]
    return caido !== undefined && Date.now() - caido < ESPERA_REINTENTO
}

export function pedirSync<T>(
    servicio: ServicioApi,
    ruta: string,
    opciones: Opciones = {},
): T {
    if (sinServidor(servicio)) throw new ErrorApi(0, 'Sin conexión con el microservicio.')

    const xhr = new XMLHttpRequest()
    try {
        xhr.open(opciones.metodo ?? 'GET', `${BASES[servicio]}${ruta}`, false)

        const token = obtenerToken()
        if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`)
        if (opciones.cuerpo !== undefined) xhr.setRequestHeader('Content-Type', 'application/json')

        xhr.send(opciones.cuerpo !== undefined ? JSON.stringify(opciones.cuerpo) : null)
    } catch (error) {
        SERVICIOS_CAIDOS[servicio] = Date.now()
        throw error
    }

    if (xhr.status === 0) {
        SERVICIOS_CAIDOS[servicio] = Date.now()
        throw new ErrorApi(0, 'No se pudo conectar con el servidor. Revisa que el microservicio esté encendido.')
    }

    delete SERVICIOS_CAIDOS[servicio]

    if (xhr.status === 204) return undefined as T

    let datos: unknown = null
    if (xhr.responseText) {
        try {
            datos = JSON.parse(xhr.responseText)
        } catch {
            datos = xhr.responseText
        }
    }

    if (xhr.status < 200 || xhr.status >= 300) {
        throw new ErrorApi(xhr.status, mensajeDeError(xhr.status, datos))
    }

    return datos as T
}
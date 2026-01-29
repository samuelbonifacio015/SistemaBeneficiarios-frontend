//? Interfaz para DocumentoIdentidad
export interface DocumentoIdentidad {
    id: number;
    nombre: string;
    abreviatura: string;
    pais: string;
    longitud: number;
    soloNumeros: boolean;
    activo: boolean;
}

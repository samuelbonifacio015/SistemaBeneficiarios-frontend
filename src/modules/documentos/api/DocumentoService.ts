import api from "../../../core/api/api";
import { DocumentoIdentidad } from "../models/DocumentoIdentidad";

//? Declaración de constante para el método GET de DocumentoIdentidad
//? Aquí se muestra la semilla insertada en la BD
export const getDocumentos = async (): Promise<DocumentoIdentidad[]> => {
  const { data } = await api.get<DocumentoIdentidad[]>('/DocumentoIdentidad');
  return data;
}

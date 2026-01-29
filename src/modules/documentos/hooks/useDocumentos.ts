import { useEffect, useState } from "react";
import { getDocumentos } from "../api/DocumentoService";
import { DocumentoIdentidad } from "../models/DocumentoIdentidad";

//? Declaramos constantes dinámicas para mostrar los documentos activos
export const useDocumentos = () => {
  const [documentos, setDocumentos] = useState<DocumentoIdentidad[]>([]);

  //? Renderizar los documentos ya existentes
  useEffect(() => {
    const fetchDocumentos = async () => {
      try {
        const data = await getDocumentos();
        setDocumentos(data);
      } catch (err) {
        console.error("Error, los documentos no pudieron cargar", err);
      }
    };
    fetchDocumentos();
  }, []);

  return { documentos };
};

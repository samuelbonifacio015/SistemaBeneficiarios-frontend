import { useEffect, useState } from "react";
import { deleteBeneficiario, getBeneficiarios } from "../api/BeneficiarioService";
import { Beneficiario } from "../models/Beneficiario";

//? Declaramos constantes dinámicas para setear a los beneficiarios
export const useBeneficiarios = () => {
  const [beneficiarios, setBeneficiarios] = useState<Beneficiario[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  //? Carga dinámica de beneficiarios
  const loadBeneficiarios = async () => {
    setLoading(true);
    try {
      const data = await getBeneficiarios();
      setBeneficiarios(data);
    } catch (err: any) {
      setError(err.message || 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  //? Operación para eliminar a un beneficiario por id
  const removeBeneficiario = async (id: number) => {
    try {
      await deleteBeneficiario(id);
      setBeneficiarios(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      console.error("Hubo un error al eliminar", err);
    }
  };

  //? Cargar al montar el hook de UseState y luego renderizar beneficiarios
  useEffect(() => {
    loadBeneficiarios();
  }, []);

  return {
    beneficiarios,
    loading,
    error,
    removeBeneficiario,
    refresh: loadBeneficiarios
  };
};

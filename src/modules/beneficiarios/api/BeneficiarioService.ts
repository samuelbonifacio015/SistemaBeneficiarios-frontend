import api from "../../../core/api/api";
import { Beneficiario } from "../models/Beneficiario";

//? Declaración de constantes de los métodos CRUD para cada operación.
export const getBeneficiarios = async (): Promise<Beneficiario[]> => {
  const { data } = await api.get<Beneficiario[]>('/Beneficiarios');
  return data;
};

export const createBeneficiario = async (beneficiario: Beneficiario): Promise<Beneficiario> => {
  const { data } = await api.post<Beneficiario>('/Beneficiarios', beneficiario);
  return data;
};

export const updateBeneficiario = async (id: number, beneficiario: Beneficiario): Promise<void> => {
  await api.put(`/Beneficiarios/${id}`, beneficiario);
};

export const deleteBeneficiario = async (id: number): Promise<void> => {
  await api.delete(`/Beneficiarios/${id}`);
};

export const getBeneficiarioById = async (id: number): Promise<Beneficiario> => {
  const { data } = await api.get<Beneficiario>(`/Beneficiarios/${id}`);
  return data;
};

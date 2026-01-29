import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createBeneficiario, updateBeneficiario, getBeneficiarioById } from '../api/BeneficiarioService';
import { useDocumentos } from '../../documentos/hooks/useDocumentos';
import { Button, Input, Select, Card, Alert } from '../../../core/components';
import { Beneficiario } from '../models/Beneficiario';

//? Creacion del FromPage, aquí conectamos:
// - El dropdown usando el hook useDocumentos
// - Validación en tiempo real.
const BeneficiarioFormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { documentos } = useDocumentos();

    //? del formulario
    const [formData, setFormData] = useState<Beneficiario>({
        nombres: '',
        apellidos: '',
        documentoIdentidadId: 0,
        numeroDocumento: '',
        fechaNacimiento: '',
        sexo: 'M'
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    //? Cargar datos si estamos en modo EDICIÓN
    useEffect(() => {
        if (id) {
            setLoading(true);
            getBeneficiarioById(Number(id))
                .then(data => {
                    setFormData({
                        ...data,
                        fechaNacimiento: data.fechaNacimiento.split('T')[0]
                    });
                })
                .catch(() => setError("No se pudo cargar el beneficiario."))
                .finally(() => setLoading(false));
        }
    }, [id]);

    //? Manejar cambios en los inputs
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'documentoIdentidadId' ? parseInt(value) : value
        }));
    };

    //? Validar el Form
    const validateForm = () => {
        if (!formData.documentoIdentidadId) return "Seleccione un tipo de documento.";

        const docSeleccionado = documentos.find(d => d.id === Number(formData.documentoIdentidadId));

        if (docSeleccionado) {
            //? Regla: Longitud Exacta
            if (formData.numeroDocumento.length !== docSeleccionado.longitud) {
                return `El ${docSeleccionado.nombre} debe tener exactamente ${docSeleccionado.longitud} caracteres.`;
            }
            //? Regla: Solo Números
            if (docSeleccionado.soloNumeros && !/^\d+$/.test(formData.numeroDocumento)) {
                return `El ${docSeleccionado.nombre} solo acepta números.`;
            }
        }
        return null;
    };

    //? Enviar Formulario
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const validationError = validateForm();
        if (validationError) {
            alert(validationError);
            return;
        }

        setLoading(true);
        try {
            if (id) {
                await updateBeneficiario(Number(id), formData);
            } else {
                await createBeneficiario(formData);
            }
            navigate('/');
        } catch (err: any) {
            console.error(err);
            //? Mostrar mensaje de error para el Backend si existe
            alert("Error al guardar: " + (err.response?.data?.title || err.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-10 text-gray-800 tracking-tight">
                {id ? 'Editar Beneficiario' : 'Nuevo Beneficiario'}
            </h1>

            {error && <Alert type="error" className="mb-6">{error}</Alert>}

            <Card className="shadow-2xl border-none ring-1 ring-black/5">
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Input
                            label="Nombres"
                            name="nombres"
                            required
                            value={formData.nombres}
                            onChange={handleChange}
                            placeholder="Ej. Juan"
                        />
                        <Input
                            label="Apellidos"
                            name="apellidos"
                            required
                            value={formData.apellidos}
                            onChange={handleChange}
                            placeholder="Ej. Pérez"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Select
                            label="Tipo Documento"
                            name="documentoIdentidadId"
                            required
                            value={formData.documentoIdentidadId || ''}
                            onChange={handleChange}
                            options={documentos.filter(d => d.activo).map(doc => ({
                                value: doc.id,
                                label: `${doc.nombre} (${doc.abreviatura})`
                            }))}
                        />
                        <Input
                            label="Número Documento"
                            name="numeroDocumento"
                            required
                            value={formData.numeroDocumento}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                            label="Fecha Nacimiento"
                            type="date"
                            name="fechaNacimiento"
                            required
                            value={formData.fechaNacimiento}
                            onChange={handleChange}
                        />
                        <Select
                            label="Sexo"
                            name="sexo"
                            required
                            value={formData.sexo}
                            onChange={handleChange}
                            options={[
                                { value: 'M', label: 'Masculino' },
                                { value: 'F', label: 'Femenino' }
                            ]}
                            placeholder={null}
                        />
                    </div>

                    <div className="flex justify-end gap-3 mt-8 border-t border-gray-100 pt-6">
                        <Button
                            variant="secondary"
                            type="button"
                            onClick={() => navigate('/')}
                        >
                            Cancelar
                        </Button>
                        <Button
                            variant="primary"
                            type="submit"
                            loading={loading}
                        >
                            {id ? 'Guardar Cambios' : 'Crear Beneficiario'}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default BeneficiarioFormPage;

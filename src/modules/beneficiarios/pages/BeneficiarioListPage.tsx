import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBeneficiarios } from '../hooks/useBeneficiarios';
import { useDocumentos } from '../../documentos/hooks/useDocumentos';
import { Button, Card, Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '../../../core/components';

interface ConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full overflow-hidden transform transition-all border border-gray-100 dark:border-gray-700">
                <div className="p-6">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">{title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{message}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900 px-6 py-4 flex justify-end gap-3">
                    <Button variant="secondary" onClick={onClose}>Cancelar</Button>
                    <Button variant="danger" onClick={onConfirm}>Eliminar</Button>
                </div>
            </div>
        </div>
    );
};

const BeneficiarioListPage = () => {
    //? Usamos el Hook para traer la lógica (Datos, Carga, Eliminación)
    const { beneficiarios, loading, error, removeBeneficiario } = useBeneficiarios();
    const { documentos } = useDocumentos();
    const [deleteId, setDeleteId] = useState<number | null>(null);

    const checkDelete = (id?: number) => {
        if (id) setDeleteId(id);
    };

    const confirmDelete = async () => {
        if (deleteId) {
            await removeBeneficiario(deleteId);
            setDeleteId(null);
        }
    };

    const getNombreDocumento = (id: number, nombreBackend?: string) => {
        if (nombreBackend && nombreBackend !== 'Desconocido') return nombreBackend;
        const doc = documentos.find(d => d.id === id);
        return doc ? doc.abreviatura : 'DNI';
    };

    if (loading) return <div className="flex justify-center p-10 text-blue-600 font-medium italic">Cargando beneficiarios...</div>;
    if (error) return <div className="text-center text-red-500 p-10">Error: {error}</div>;

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Listado de Beneficiarios</h1>
                <div className="flex gap-3">
                    <Link to="/documentos">
                        <Button variant="secondary">Ver Documentos</Button>
                    </Link>
                    <Link to="/create">
                        <Button variant="primary">+ Nuevo Beneficiario</Button>
                    </Link>
                </div>
            </div>

            <Card className="overflow-hidden shadow-xl border-none ring-1 ring-black/5" padding="p-0">
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableHeader>Nombre Completo</TableHeader>
                            <TableHeader>Tipo</TableHeader>
                            <TableHeader>N° Documento</TableHeader>
                            <TableHeader className="text-center">Acciones</TableHeader>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {beneficiarios.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center py-8 text-gray-500">
                                    No hay registros encontrados.
                                </TableCell>
                            </TableRow>
                        ) : (
                            beneficiarios.map((b) => (
                                <TableRow key={b.id}>
                                    <TableCell>
                                        <div className="font-medium text-gray-900">{b.nombres} {b.apellidos}</div>
                                    </TableCell>
                                    <TableCell>
                                        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300">
                                            {getNombreDocumento(b.documentoIdentidadId, b.tipoDocumento)}
                                        </span>
                                    </TableCell>
                                    <TableCell className="font-mono text-gray-600">{b.numeroDocumento}</TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex justify-center gap-2">
                                            <Link to={`/edit/${b.id}`}>
                                                <Button size="sm" variant="secondary">Editar</Button>
                                            </Link>
                                            <Button
                                                size="sm"
                                                variant="danger"
                                                onClick={() => checkDelete(b.id)}
                                            >
                                                Eliminar
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
                <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex justify-end">
                    <span className="text-xs text-gray-400 italic">Desarrollado por Samuel Bonifacio</span>
                </div>
            </Card>

            <ConfirmationModal
                isOpen={!!deleteId}
                onClose={() => setDeleteId(null)}
                onConfirm={confirmDelete}
                title="Confirmar Eliminación"
                message="¿Estás seguro de que deseas eliminar este beneficiario? Esta acción no se puede deshacer."
            />
        </div>
    );
};

export default BeneficiarioListPage;

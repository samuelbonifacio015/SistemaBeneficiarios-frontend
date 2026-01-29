import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import BeneficiarioListPage from '../modules/beneficiarios/pages/BeneficiarioListPage';
import BeneficiarioFormPage from '../modules/beneficiarios/pages/BeneficiarioFormPage';
import DocumentoListPage from '../modules/documentos/pages/DocumentoListPage';

//? Router de la app
export const AppRouter = () => {
  return (
    <BrowserRouter>
      <div className="container mx-auto p-8 min-h-screen bg-gray-50/30">
        <Routes>
          {/*Main: Lista de Beneficiarios */}
          <Route path="/" element={<BeneficiarioListPage />} />

          {/* Crear Beneficiario*/}
          <Route path="/create" element={<BeneficiarioFormPage />} />

          {/* Editar Beneficiario (recibe ID) */}
          <Route path="/edit/:id" element={<BeneficiarioFormPage />} />

          {/* Documentos */}
          <Route path="/documentos" element={<DocumentoListPage />} />

          {/* Redireccionar cualquier otra ruta al inicio */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};
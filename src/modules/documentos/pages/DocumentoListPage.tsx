import { useDocumentos } from '../hooks/useDocumentos';
import { Card, Table, TableHead, TableBody, TableRow, TableHeader, TableCell, Button } from '../../../core/components';
import { Link } from 'react-router-dom';

//? Creacion del ListPage de Documentos (aquí podemos visualizar los documentos inicializados en el backend)
const DocumentoListPage = () => {
  const { documentos } = useDocumentos();

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Documentos Activos</h1>
          <p className="text-gray-500 mt-1">Lista de todos los documentos</p>
        </div>
        <Link to="/">
          <Button variant="secondary">Volver a Beneficiarios</Button>
        </Link>
      </div>

      {/* Documentos Activos */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 border-l-4 border-green-500 pl-3">
          Documentos Activos
        </h2>
        <Card className="overflow-hidden shadow-md border-none ring-1 ring-black/5" padding="p-0">
          <Table>
            <TableHead>
              <TableRow>
                <TableHeader>ID</TableHeader>
                <TableHeader>Nombre</TableHeader>
                <TableHeader>Abreviatura</TableHeader>
                <TableHeader>Longitud</TableHeader>
                <TableHeader>Solo Números</TableHeader>
                <TableHeader>País</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {documentos.filter(d => d.activo).length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-6 text-gray-500">
                    No hay documentos activos.
                  </TableCell>
                </TableRow>
              ) : (
                documentos.filter(d => d.activo).map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-mono text-gray-600">#{doc.id}</TableCell>
                    <TableCell>
                      <div className="font-medium text-gray-900">{doc.nombre}</div>
                    </TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-bold">
                        {doc.abreviatura}
                      </span>
                    </TableCell>
                    <TableCell>{doc.longitud} caracteres</TableCell>
                    <TableCell>
                      {doc.soloNumeros ? (
                        <span className="text-green-600 font-medium">Sí</span>
                      ) : (
                        <span className="text-gray-500">No</span>
                      )}
                    </TableCell>
                    <TableCell>{doc.pais}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      </div>

      {/* Documentos Inactivos */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4 border-l-4 border-red-500 pl-3">
          Documentos Inactivos
        </h2>
        <Card className="overflow-hidden shadow-md border-none ring-1 ring-black/5" padding="p-0">
          <Table>
            <TableHead>
              <TableRow>
                <TableHeader>ID</TableHeader>
                <TableHeader>Nombre</TableHeader>
                <TableHeader>Abreviatura</TableHeader>
                <TableHeader>Longitud</TableHeader>
                <TableHeader>Solo Números</TableHeader>
                <TableHeader>País</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {documentos.filter(d => !d.activo).length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-6 text-gray-500">
                    No hay documentos inactivos.
                  </TableCell>
                </TableRow>
              ) : (
                documentos.filter(d => !d.activo).map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-mono text-gray-400">#{doc.id}</TableCell>
                    <TableCell>
                      <div className="font-medium text-gray-500">{doc.nombre}</div>
                    </TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded text-xs font-bold">
                        {doc.abreviatura}
                      </span>
                    </TableCell>
                    <TableCell className="text-gray-400">{doc.longitud} caracteres</TableCell>
                    <TableCell>
                      {doc.soloNumeros ? (
                        <span className="text-gray-400 font-medium">Sí</span>
                      ) : (
                        <span className="text-gray-400">No</span>
                      )}
                    </TableCell>
                    <TableCell className="text-gray-400">{doc.pais}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
};

export default DocumentoListPage;

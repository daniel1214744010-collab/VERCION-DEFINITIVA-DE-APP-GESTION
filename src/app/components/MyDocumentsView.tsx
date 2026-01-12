import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {  Upload, FileText, Download, Trash2, Eye, Calendar, User, FolderOpen, Search, Filter, FileCheck } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { User as UserType } from '../App';
import { Separator } from './ui/separator';

interface Document {
  id: string;
  title: string;
  description: string;
  type: 'bitacora' | 'informe' | 'plano' | 'factura' | 'otro';
  fileData: string; // Base64
  fileName: string;
  fileSize: number;
  uploadedBy: string;
  uploadedAt: string;
  tags: string[];
}

interface MyDocumentsViewProps {
  user: UserType;
}

export function MyDocumentsView({ user }: MyDocumentsViewProps) {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<Document | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form state
  const [newDoc, setNewDoc] = useState({
    title: '',
    description: '',
    type: 'bitacora' as Document['type'],
    tags: '',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    loadDocuments();
  }, [user.id]);

  const loadDocuments = () => {
    const stored = localStorage.getItem(`user_documents_${user.id}`);
    if (stored) {
      try {
        setDocuments(JSON.parse(stored));
      } catch (e) {
        console.error('Error loading documents:', e);
      }
    }
  };

  const saveDocuments = (docs: Document[]) => {
    localStorage.setItem(`user_documents_${user.id}`, JSON.stringify(docs));
    setDocuments(docs);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validar tamaño (máx 5MB para localStorage)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('El archivo es demasiado grande. Máximo 5MB');
        return;
      }

      // Validar tipo
      const allowedTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];
      if (!allowedTypes.includes(file.type)) {
        toast.error('Solo se permiten archivos PDF, PNG o JPG');
        return;
      }

      setSelectedFile(file);
      toast.success(`Archivo seleccionado: ${file.name}`);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !newDoc.title.trim()) {
      toast.error('Por favor completa el título y selecciona un archivo');
      return;
    }

    try {
      // Convertir archivo a Base64
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;

        const document: Document = {
          id: String(Date.now()),
          title: newDoc.title,
          description: newDoc.description,
          type: newDoc.type,
          fileData: base64,
          fileName: selectedFile.name,
          fileSize: selectedFile.size,
          uploadedBy: user.name,
          uploadedAt: new Date().toISOString(),
          tags: newDoc.tags.split(',').map(t => t.trim()).filter(t => t),
        };

        const updated = [document, ...documents];
        saveDocuments(updated);

        // Reset form
        setNewDoc({ title: '', description: '', type: 'bitacora', tags: '' });
        setSelectedFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        setIsUploadDialogOpen(false);

        toast.success('Documento subido correctamente');
      };

      reader.onerror = () => {
        toast.error('Error al leer el archivo');
      };

      reader.readAsDataURL(selectedFile);
    } catch (error) {
      console.error('Error uploading document:', error);
      toast.error('Error al subir el documento');
    }
  };

  const handleDownload = (doc: Document) => {
    try {
      const link = document.createElement('a');
      link.href = doc.fileData;
      link.download = doc.fileName;
      link.click();
      toast.success('Descargando documento...');
    } catch (error) {
      toast.error('Error al descargar el documento');
    }
  };

  const handleDelete = (docId: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este documento?')) {
      const updated = documents.filter(d => d.id !== docId);
      saveDocuments(updated);
      toast.success('Documento eliminado');
    }
  };

  const handlePreview = (doc: Document) => {
    setPreviewDoc(doc);
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilter = filterType === 'all' || doc.type === filterType;

    return matchesSearch && matchesFilter;
  });

  const getTypeIcon = (type: Document['type']) => {
    switch (type) {
      case 'bitacora':
        return <FileCheck className="size-4" />;
      case 'informe':
        return <FileText className="size-4" />;
      case 'plano':
        return <FolderOpen className="size-4" />;
      case 'factura':
        return <FileText className="size-4" />;
      default:
        return <FileText className="size-4" />;
    }
  };

  const getTypeBadgeColor = (type: Document['type']) => {
    switch (type) {
      case 'bitacora':
        return 'bg-blue-100 text-blue-900';
      case 'informe':
        return 'bg-green-100 text-green-900';
      case 'plano':
        return 'bg-purple-100 text-purple-900';
      case 'factura':
        return 'bg-orange-100 text-orange-900';
      default:
        return 'bg-slate-100 text-slate-900';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const getDocumentStats = () => {
    return {
      total: documents.length,
      bitacoras: documents.filter(d => d.type === 'bitacora').length,
      informes: documents.filter(d => d.type === 'informe').length,
      planos: documents.filter(d => d.type === 'plano').length,
      otros: documents.filter(d => !['bitacora', 'informe', 'plano'].includes(d.type)).length,
    };
  };

  const stats = getDocumentStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <FolderOpen className="size-6 text-primary" />
            Mis Documentos
          </h2>
          <p className="text-muted-foreground">
            Bitácoras, informes y archivos personales de obra
          </p>
        </div>

        <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="size-4 mr-2" />
              Subir Documento
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Subir Nuevo Documento</DialogTitle>
              <DialogDescription>
                Sube bitácoras de obra, informes, planos o cualquier archivo relacionado (PDF, PNG, JPG - Máx 5MB)
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="doc-title">Título *</Label>
                <Input
                  id="doc-title"
                  value={newDoc.title}
                  onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
                  placeholder="Ej: Bitácora de Obra - Semana 15"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="doc-type">Tipo de Documento *</Label>
                <Select value={newDoc.type} onValueChange={(value: Document['type']) => setNewDoc({ ...newDoc, type: value })}>
                  <SelectTrigger id="doc-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bitacora">📋 Bitácora de Obra</SelectItem>
                    <SelectItem value="informe">📄 Informe Técnico</SelectItem>
                    <SelectItem value="plano">📐 Plano/Diseño</SelectItem>
                    <SelectItem value="factura">🧾 Factura/Comprobante</SelectItem>
                    <SelectItem value="otro">📎 Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="doc-description">Descripción</Label>
                <Textarea
                  id="doc-description"
                  value={newDoc.description}
                  onChange={(e) => setNewDoc({ ...newDoc, description: e.target.value })}
                  placeholder="Describe brevemente el contenido del documento..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="doc-tags">Etiquetas (separadas por comas)</Label>
                <Input
                  id="doc-tags"
                  value={newDoc.tags}
                  onChange={(e) => setNewDoc({ ...newDoc, tags: e.target.value })}
                  placeholder="Ej: cimientos, semana15, supervisor"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="doc-file">Archivo *</Label>
                <input
                  id="doc-file"
                  type="file"
                  ref={fileInputRef}
                  accept=".pdf,.png,.jpg,.jpeg"
                  onChange={handleFileSelect}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
                {selectedFile && (
                  <p className="text-sm text-green-600">
                    ✓ {selectedFile.name} ({formatFileSize(selectedFile.size)})
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsUploadDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleUpload} disabled={!selectedFile || !newDoc.title.trim()}>
                  <Upload className="size-4 mr-2" />
                  Subir
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{stats.total}</p>
              <p className="text-xs text-muted-foreground">Total Documentos</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{stats.bitacoras}</p>
              <p className="text-xs text-muted-foreground">Bitácoras</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{stats.informes}</p>
              <p className="text-xs text-muted-foreground">Informes</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">{stats.planos}</p>
              <p className="text-xs text-muted-foreground">Planos</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">{stats.otros}</p>
              <p className="text-xs text-muted-foreground">Otros</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Buscar documentos por título, descripción o etiquetas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="w-full lg:w-64 relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="pl-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los tipos</SelectItem>
                  <SelectItem value="bitacora">Bitácoras</SelectItem>
                  <SelectItem value="informe">Informes</SelectItem>
                  <SelectItem value="plano">Planos</SelectItem>
                  <SelectItem value="factura">Facturas</SelectItem>
                  <SelectItem value="otro">Otros</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Documents List */}
      <Card>
        <CardHeader>
          <CardTitle>Documentos ({filteredDocuments.length})</CardTitle>
          <CardDescription>
            Todos tus archivos organizados y accesibles
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredDocuments.length === 0 ? (
            <div className="text-center py-12">
              <FolderOpen className="size-16 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground">
                {documents.length === 0 
                  ? 'No tienes documentos subidos aún. ¡Sube tu primera bitácora o informe!'
                  : 'No se encontraron documentos con esos criterios de búsqueda.'
                }
              </p>
            </div>
          ) : (
            <ScrollArea className="h-[600px] pr-4">
              <div className="space-y-3">
                {filteredDocuments.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-4 border rounded-lg hover:shadow-md transition-all bg-white"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="p-2 bg-slate-100 rounded-lg">
                          {getTypeIcon(doc.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold">{doc.title}</h4>
                            <Badge className={`text-xs ${getTypeBadgeColor(doc.type)}`}>
                              {doc.type}
                            </Badge>
                          </div>
                          {doc.description && (
                            <p className="text-sm text-muted-foreground mb-2">
                              {doc.description}
                            </p>
                          )}
                          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <FileText className="size-3" />
                              {doc.fileName}
                            </span>
                            <span>•</span>
                            <span>{formatFileSize(doc.fileSize)}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Calendar className="size-3" />
                              {new Date(doc.uploadedAt).toLocaleDateString('es-ES')}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <User className="size-3" />
                              {doc.uploadedBy}
                            </span>
                          </div>
                          {doc.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {doc.tags.map((tag, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  #{tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handlePreview(doc)}
                          title="Vista previa"
                        >
                          <Eye className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDownload(doc)}
                          title="Descargar"
                        >
                          <Download className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(doc.id)}
                          title="Eliminar"
                        >
                          <Trash2 className="size-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>

      {/* Preview Dialog */}
      {previewDoc && (
        <Dialog open={!!previewDoc} onOpenChange={() => setPreviewDoc(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh]">
            <DialogHeader>
              <DialogTitle>{previewDoc.title}</DialogTitle>
              <DialogDescription>
                {previewDoc.description || 'Sin descripción'}
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4">
              {previewDoc.fileName.endsWith('.pdf') ? (
                <iframe
                  src={previewDoc.fileData}
                  className="w-full h-[600px] border rounded"
                  title="PDF Preview"
                />
              ) : (
                <img
                  src={previewDoc.fileData}
                  alt={previewDoc.title}
                  className="w-full h-auto max-h-[600px] object-contain"
                />
              )}
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" onClick={() => setPreviewDoc(null)}>
                Cerrar
              </Button>
              <Button onClick={() => handleDownload(previewDoc)}>
                <Download className="size-4 mr-2" />
                Descargar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
import { useState } from 'react';
import { User } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Plus, FileText, AlertTriangle, CheckCircle, Info, Calendar } from 'lucide-react';

export interface Report {
  id: string;
  title: string;
  description: string;
  type: 'avance' | 'incidente' | 'retraso' | 'completado';
  createdBy: string;
  createdByName: string;
  createdAt: string;
  taskId?: string;
  taskTitle?: string;
}

interface ReportsViewProps {
  user: User;
}

// Mock data
const initialReports: Report[] = [
  {
    id: '1',
    title: 'Avance en cimentación',
    description: 'Se completó el 70% de la cimentación del edificio A. El vaciado de concreto está programado para mañana.',
    type: 'avance',
    createdBy: '4',
    createdByName: 'Pedro López',
    createdAt: '2026-01-12T10:30:00',
    taskId: '1',
    taskTitle: 'Cimentación del edificio A',
  },
  {
    id: '2',
    title: 'Incidente con material',
    description: 'Falta material eléctrico para completar la instalación del piso 2. Se requiere compra urgente de cajas eléctricas.',
    type: 'incidente',
    createdBy: '5',
    createdByName: 'Ana Martínez',
    createdAt: '2026-01-12T14:15:00',
    taskId: '2',
    taskTitle: 'Instalación eléctrica piso 2',
  },
  {
    id: '3',
    title: 'Acabados completados',
    description: 'Se finalizaron todos los acabados del área común según especificaciones. Área lista para inspección.',
    type: 'completado',
    createdBy: '4',
    createdByName: 'Pedro López',
    createdAt: '2026-01-10T16:45:00',
    taskId: '3',
    taskTitle: 'Acabados área común',
  },
  {
    id: '4',
    title: 'Retraso por clima',
    description: 'Las lluvias de ayer retrasaron el trabajo exterior. Se reprogramará para la próxima semana.',
    type: 'retraso',
    createdBy: '3',
    createdByName: 'Juan Pérez',
    createdAt: '2026-01-11T09:00:00',
  },
];

export function ReportsView({ user }: ReportsViewProps) {
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newReport, setNewReport] = useState({
    title: '',
    description: '',
    type: 'avance' as Report['type'],
  });

  // Ordenar reportes por fecha (más recientes primero)
  const sortedReports = [...reports].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const handleCreateReport = () => {
    const report: Report = {
      id: String(Date.now()),
      title: newReport.title,
      description: newReport.description,
      type: newReport.type,
      createdBy: user.id,
      createdByName: user.name,
      createdAt: new Date().toISOString(),
    };
    setReports([report, ...reports]);
    setIsCreateDialogOpen(false);
    setNewReport({
      title: '',
      description: '',
      type: 'avance',
    });
  };

  const getTypeIcon = (type: Report['type']) => {
    switch (type) {
      case 'avance':
        return <Info className="size-4 text-blue-600" />;
      case 'incidente':
        return <AlertTriangle className="size-4 text-red-600" />;
      case 'retraso':
        return <Calendar className="size-4 text-orange-600" />;
      case 'completado':
        return <CheckCircle className="size-4 text-green-600" />;
    }
  };

  const getTypeBadge = (type: Report['type']) => {
    const variants: Record<Report['type'], string> = {
      'avance': 'bg-blue-100 text-blue-800',
      'incidente': 'bg-red-100 text-red-800',
      'retraso': 'bg-orange-100 text-orange-800',
      'completado': 'bg-green-100 text-green-800',
    };
    const labels: Record<Report['type'], string> = {
      'avance': 'Avance',
      'incidente': 'Incidente',
      'retraso': 'Retraso',
      'completado': 'Completado',
    };
    return (
      <Badge className={variants[type]} variant="secondary">
        {labels[type]}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const isToday = date.toDateString() === today.toDateString();
    const isYesterday = date.toDateString() === yesterday.toDateString();

    const time = date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

    if (isToday) return `Hoy a las ${time}`;
    if (isYesterday) return `Ayer a las ${time}`;
    return `${date.toLocaleDateString('es-ES')} a las ${time}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Reportes</h2>
          <p className="text-muted-foreground">
            Registro de avances, incidentes y actividades
          </p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="size-4 mr-2" />
              Nuevo Reporte
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Crear Nuevo Reporte</DialogTitle>
              <DialogDescription>
                Registra un avance, incidente o cualquier novedad del proyecto
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="report-type">Tipo de Reporte</Label>
                <Select
                  value={newReport.type}
                  onValueChange={(value: Report['type']) => setNewReport({ ...newReport, type: value })}
                >
                  <SelectTrigger id="report-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="avance">Avance</SelectItem>
                    <SelectItem value="incidente">Incidente</SelectItem>
                    <SelectItem value="retraso">Retraso</SelectItem>
                    <SelectItem value="completado">Completado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="report-title">Título</Label>
                <Input
                  id="report-title"
                  value={newReport.title}
                  onChange={(e) => setNewReport({ ...newReport, title: e.target.value })}
                  placeholder="Ej: Finalización de estructura"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="report-description">Descripción</Label>
                <Textarea
                  id="report-description"
                  value={newReport.description}
                  onChange={(e) => setNewReport({ ...newReport, description: e.target.value })}
                  placeholder="Describe los detalles del reporte..."
                  rows={4}
                />
              </div>
              <Button 
                className="w-full" 
                onClick={handleCreateReport}
                disabled={!newReport.title || !newReport.description}
              >
                Crear Reporte
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Reportes
            </CardTitle>
            <div className="text-2xl font-semibold">{reports.length}</div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avances
            </CardTitle>
            <div className="text-2xl font-semibold text-blue-600">
              {reports.filter(r => r.type === 'avance').length}
            </div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Incidentes
            </CardTitle>
            <div className="text-2xl font-semibold text-red-600">
              {reports.filter(r => r.type === 'incidente').length}
            </div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completados
            </CardTitle>
            <div className="text-2xl font-semibold text-green-600">
              {reports.filter(r => r.type === 'completado').length}
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* Lista de reportes */}
      <div className="space-y-4">
        {sortedReports.map(report => (
          <Card key={report.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <div className="mt-1">
                    {getTypeIcon(report.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <CardTitle className="text-lg">{report.title}</CardTitle>
                      {getTypeBadge(report.type)}
                    </div>
                    <CardDescription className="text-sm mt-2">
                      {report.description}
                    </CardDescription>
                    {report.taskTitle && (
                      <div className="flex items-center gap-2 mt-3 text-sm">
                        <FileText className="size-4 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          Tarea relacionada: <span className="font-medium">{report.taskTitle}</span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground mt-4 pt-4 border-t">
                <div>
                  <span className="font-medium">Reportado por:</span> {report.createdByName}
                </div>
                <div>{formatDate(report.createdAt)}</div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {reports.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="size-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No hay reportes registrados</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

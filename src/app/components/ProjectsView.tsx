import { useState } from 'react';
import { User } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Plus, FolderKanban, Calendar, MapPin, Users, TrendingUp, Edit, Trash2 } from 'lucide-react';
import { Progress } from './ui/progress';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { toast } from 'sonner';

export interface Project {
  id: string;
  name: string;
  description: string;
  location: string;
  status: 'planificacion' | 'en-curso' | 'pausado' | 'completado';
  startDate: string;
  endDate: string;
  budget: number;
  progress: number;
  createdBy: string;
  createdByName: string;
  team: string[];
}

interface ProjectsViewProps {
  user: User;
}

// Mock data
const initialProjects: Project[] = [
  {
    id: '1',
    name: 'Edificio Residencial Torres del Sol',
    description: 'Construcción de complejo residencial de 5 torres con 120 departamentos',
    location: 'Madrid, España',
    status: 'en-curso',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    budget: 5000000,
    progress: 35,
    createdBy: '2',
    createdByName: 'María García',
    team: ['2', '3', '4', '5'],
  },
  {
    id: '2',
    name: 'Centro Comercial Plaza Norte',
    description: 'Renovación y ampliación de centro comercial existente',
    location: 'Barcelona, España',
    status: 'planificacion',
    startDate: '2026-03-01',
    endDate: '2026-09-30',
    budget: 3500000,
    progress: 10,
    createdBy: '1',
    createdByName: 'Carlos Rodríguez',
    team: ['2', '3'],
  },
  {
    id: '3',
    name: 'Parque Industrial La Moderna',
    description: 'Construcción de 8 naves industriales con oficinas',
    location: 'Valencia, España',
    status: 'pausado',
    startDate: '2025-10-01',
    endDate: '2026-06-30',
    budget: 8000000,
    progress: 45,
    createdBy: '2',
    createdByName: 'María García',
    team: ['2', '3', '4'],
  },
];

export function ProjectsView({ user }: ProjectsViewProps) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    location: '',
    status: 'planificacion' as Project['status'],
    startDate: '',
    endDate: '',
    budget: '',
  });

  const [editProject, setEditProject] = useState({
    name: '',
    description: '',
    location: '',
    status: 'planificacion' as Project['status'],
    startDate: '',
    endDate: '',
    budget: '',
    progress: 0,
  });

  const canManageProjects = user.role === 'admin' || user.role === 'supervisor';

  const handleCreateProject = () => {
    if (!newProject.name || !newProject.location || !newProject.startDate || !newProject.endDate) {
      toast.error('Por favor completa todos los campos obligatorios');
      return;
    }

    const projectToCreate: Project = {
      id: String(Date.now()),
      name: newProject.name,
      description: newProject.description,
      location: newProject.location,
      status: newProject.status,
      startDate: newProject.startDate,
      endDate: newProject.endDate,
      budget: parseFloat(newProject.budget) || 0,
      progress: 0,
      createdBy: user.id,
      createdByName: user.name,
      team: [user.id],
    };

    setProjects([...projects, projectToCreate]);
    toast.success(`Proyecto "${projectToCreate.name}" creado exitosamente`);
    setIsCreateDialogOpen(false);
    resetNewProjectForm();
  };

  const handleEditProject = () => {
    if (!selectedProject) return;

    if (!editProject.name || !editProject.location || !editProject.startDate || !editProject.endDate) {
      toast.error('Por favor completa todos los campos obligatorios');
      return;
    }

    const updatedProject: Project = {
      ...selectedProject,
      name: editProject.name,
      description: editProject.description,
      location: editProject.location,
      status: editProject.status,
      startDate: editProject.startDate,
      endDate: editProject.endDate,
      budget: parseFloat(editProject.budget) || 0,
      progress: editProject.progress,
    };

    setProjects(projects.map(p => p.id === selectedProject.id ? updatedProject : p));
    toast.success(`Proyecto "${updatedProject.name}" actualizado exitosamente`);
    setIsEditDialogOpen(false);
    setSelectedProject(null);
  };

  const handleDeleteProject = () => {
    if (!projectToDelete) return;

    setProjects(projects.filter(p => p.id !== projectToDelete.id));
    toast.success(`Proyecto "${projectToDelete.name}" eliminado exitosamente`);
    setProjectToDelete(null);
  };

  const openEditDialog = (project: Project) => {
    setSelectedProject(project);
    setEditProject({
      name: project.name,
      description: project.description,
      location: project.location,
      status: project.status,
      startDate: project.startDate,
      endDate: project.endDate,
      budget: String(project.budget),
      progress: project.progress,
    });
    setIsEditDialogOpen(true);
  };

  const resetNewProjectForm = () => {
    setNewProject({
      name: '',
      description: '',
      location: '',
      status: 'planificacion',
      startDate: '',
      endDate: '',
      budget: '',
    });
  };

  const getStatusBadge = (status: Project['status']) => {
    const variants: Record<Project['status'], { bg: string; label: string }> = {
      'planificacion': { bg: 'bg-blue-100 text-blue-800', label: 'Planificación' },
      'en-curso': { bg: 'bg-green-100 text-green-800', label: 'En Curso' },
      'pausado': { bg: 'bg-orange-100 text-orange-800', label: 'Pausado' },
      'completado': { bg: 'bg-gray-100 text-gray-800', label: 'Completado' },
    };
    return (
      <Badge className={variants[status].bg} variant="secondary">
        {variants[status].label}
      </Badge>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getProjectStats = () => {
    return {
      total: projects.length,
      enCurso: projects.filter(p => p.status === 'en-curso').length,
      planificacion: projects.filter(p => p.status === 'planificacion').length,
      completados: projects.filter(p => p.status === 'completado').length,
      totalBudget: projects.reduce((sum, p) => sum + p.budget, 0),
    };
  };

  const stats = getProjectStats();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Proyectos</h2>
          <p className="text-muted-foreground">
            Gestiona los proyectos de construcción activos
          </p>
        </div>
        {canManageProjects && (
          <Dialog open={isCreateDialogOpen} onOpenChange={(open) => {
            setIsCreateDialogOpen(open);
            if (!open) resetNewProjectForm();
          }}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="size-4 mr-2" />
                Nuevo Proyecto
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Crear Nuevo Proyecto</DialogTitle>
                <DialogDescription>
                  Registra un nuevo proyecto de construcción
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="project-name">Nombre del Proyecto *</Label>
                  <Input
                    id="project-name"
                    value={newProject.name}
                    onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                    placeholder="Ej: Edificio Residencial Vista Mar"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project-description">Descripción</Label>
                  <Textarea
                    id="project-description"
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    placeholder="Describe los detalles del proyecto..."
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project-location">Ubicación *</Label>
                  <Input
                    id="project-location"
                    value={newProject.location}
                    onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                    placeholder="Ciudad, País"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="project-status">Estado</Label>
                    <Select
                      value={newProject.status}
                      onValueChange={(value: Project['status']) => setNewProject({ ...newProject, status: value })}
                    >
                      <SelectTrigger id="project-status">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="planificacion">Planificación</SelectItem>
                        <SelectItem value="en-curso">En Curso</SelectItem>
                        <SelectItem value="pausado">Pausado</SelectItem>
                        <SelectItem value="completado">Completado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="project-budget">Presupuesto (€)</Label>
                    <Input
                      id="project-budget"
                      type="number"
                      value={newProject.budget}
                      onChange={(e) => setNewProject({ ...newProject, budget: e.target.value })}
                      placeholder="0"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="project-start">Fecha de Inicio *</Label>
                    <Input
                      id="project-start"
                      type="date"
                      value={newProject.startDate}
                      onChange={(e) => setNewProject({ ...newProject, startDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="project-end">Fecha de Fin *</Label>
                    <Input
                      id="project-end"
                      type="date"
                      value={newProject.endDate}
                      onChange={(e) => setNewProject({ ...newProject, endDate: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter className="mt-4">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button 
                  onClick={handleCreateProject}
                  disabled={!newProject.name || !newProject.location || !newProject.startDate || !newProject.endDate}
                >
                  Crear Proyecto
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Proyectos
            </CardTitle>
            <div className="text-2xl font-semibold">{stats.total}</div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              En Curso
            </CardTitle>
            <div className="text-2xl font-semibold text-green-600">{stats.enCurso}</div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Planificación
            </CardTitle>
            <div className="text-2xl font-semibold text-blue-600">{stats.planificacion}</div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completados
            </CardTitle>
            <div className="text-2xl font-semibold text-gray-600">{stats.completados}</div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Presupuesto Total
            </CardTitle>
            <div className="text-xl font-semibold">{formatCurrency(stats.totalBudget)}</div>
          </CardHeader>
        </Card>
      </div>

      {/* Lista de proyectos */}
      <div className="grid grid-cols-1 gap-4">
        {projects.map(project => (
          <Card key={project.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <FolderKanban className="size-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-xl">{project.name}</CardTitle>
                      {getStatusBadge(project.status)}
                    </div>
                    <CardDescription className="mb-4">
                      {project.description}
                    </CardDescription>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="size-4 flex-shrink-0" />
                        <span className="truncate">{project.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="size-4 flex-shrink-0" />
                        <span>{formatDate(project.startDate)} - {formatDate(project.endDate)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <TrendingUp className="size-4 flex-shrink-0" />
                        <span>Presupuesto: {formatCurrency(project.budget)}</span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Progreso del proyecto</span>
                        <span className="font-medium">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} />
                    </div>
                  </div>
                </div>
                {canManageProjects && (
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openEditDialog(project)}
                    >
                      <Edit className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setProjectToDelete(project)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {projects.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <FolderKanban className="size-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No hay proyectos registrados</p>
          </CardContent>
        </Card>
      )}

      {/* Dialog de Edición */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Editar Proyecto</DialogTitle>
            <DialogDescription>
              Modifica los datos del proyecto
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Nombre del Proyecto *</Label>
              <Input
                id="edit-name"
                value={editProject.name}
                onChange={(e) => setEditProject({ ...editProject, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">Descripción</Label>
              <Textarea
                id="edit-description"
                value={editProject.description}
                onChange={(e) => setEditProject({ ...editProject, description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-location">Ubicación *</Label>
              <Input
                id="edit-location"
                value={editProject.location}
                onChange={(e) => setEditProject({ ...editProject, location: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-status">Estado</Label>
                <Select
                  value={editProject.status}
                  onValueChange={(value: Project['status']) => setEditProject({ ...editProject, status: value })}
                >
                  <SelectTrigger id="edit-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="planificacion">Planificación</SelectItem>
                    <SelectItem value="en-curso">En Curso</SelectItem>
                    <SelectItem value="pausado">Pausado</SelectItem>
                    <SelectItem value="completado">Completado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-budget">Presupuesto (€)</Label>
                <Input
                  id="edit-budget"
                  type="number"
                  value={editProject.budget}
                  onChange={(e) => setEditProject({ ...editProject, budget: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-start">Fecha de Inicio *</Label>
                <Input
                  id="edit-start"
                  type="date"
                  value={editProject.startDate}
                  onChange={(e) => setEditProject({ ...editProject, startDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-end">Fecha de Fin *</Label>
                <Input
                  id="edit-end"
                  type="date"
                  value={editProject.endDate}
                  onChange={(e) => setEditProject({ ...editProject, endDate: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-progress">Progreso (%)</Label>
              <div className="flex items-center gap-4">
                <Input
                  id="edit-progress"
                  type="number"
                  min="0"
                  max="100"
                  value={editProject.progress}
                  onChange={(e) => setEditProject({ ...editProject, progress: parseInt(e.target.value) || 0 })}
                  className="w-24"
                />
                <Progress value={editProject.progress} className="flex-1" />
              </div>
            </div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancelar
            </Button>
            <Button 
              onClick={handleEditProject}
              disabled={!editProject.name || !editProject.location || !editProject.startDate || !editProject.endDate}
            >
              Guardar Cambios
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* AlertDialog de Eliminación */}
      <AlertDialog open={!!projectToDelete} onOpenChange={(open) => !open && setProjectToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente el proyecto{' '}
              <strong>{projectToDelete?.name}</strong> y todos sus datos asociados.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteProject} className="bg-red-600 hover:bg-red-700">
              Eliminar Proyecto
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

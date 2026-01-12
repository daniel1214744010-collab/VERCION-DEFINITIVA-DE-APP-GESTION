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
import { Plus, CheckCircle2, Clock, AlertCircle, ChevronDown, ChevronRight } from 'lucide-react';
import { Progress } from './ui/progress';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pendiente' | 'en-progreso' | 'completada';
  priority: 'baja' | 'media' | 'alta';
  assignedTo: string;
  assignedToName: string;
  createdBy: string;
  createdByName: string;
  dueDate: string;
  subtasks: Subtask[];
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  assignedTo: string;
  assignedToName: string;
}

interface TasksViewProps {
  user: User;
}

// Mock data
const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Cimentación del edificio A',
    description: 'Completar la cimentación del primer bloque',
    status: 'en-progreso',
    priority: 'alta',
    assignedTo: '4',
    assignedToName: 'Pedro López',
    createdBy: '2',
    createdByName: 'María García',
    dueDate: '2026-01-15',
    subtasks: [
      { id: '1-1', title: 'Excavación', completed: true, assignedTo: '4', assignedToName: 'Pedro López' },
      { id: '1-2', title: 'Colocación de acero', completed: true, assignedTo: '4', assignedToName: 'Pedro López' },
      { id: '1-3', title: 'Vaciado de concreto', completed: false, assignedTo: '4', assignedToName: 'Pedro López' },
    ]
  },
  {
    id: '2',
    title: 'Instalación eléctrica piso 2',
    description: 'Instalar toda la red eléctrica del segundo piso',
    status: 'pendiente',
    priority: 'media',
    assignedTo: '5',
    assignedToName: 'Ana Martínez',
    createdBy: '3',
    createdByName: 'Juan Pérez',
    dueDate: '2026-01-20',
    subtasks: [
      { id: '2-1', title: 'Trazado de ductos', completed: false, assignedTo: '5', assignedToName: 'Ana Martínez' },
      { id: '2-2', title: 'Instalación de cajas', completed: false, assignedTo: '5', assignedToName: 'Ana Martínez' },
    ]
  },
  {
    id: '3',
    title: 'Acabados área común',
    description: 'Pintura y acabados finales del lobby',
    status: 'completada',
    priority: 'baja',
    assignedTo: '4',
    assignedToName: 'Pedro López',
    createdBy: '2',
    createdByName: 'María García',
    dueDate: '2026-01-10',
    subtasks: [
      { id: '3-1', title: 'Preparación de superficies', completed: true, assignedTo: '4', assignedToName: 'Pedro López' },
      { id: '3-2', title: 'Pintura', completed: true, assignedTo: '4', assignedToName: 'Pedro López' },
    ]
  },
];

export function TasksView({ user }: TasksViewProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [expandedTasks, setExpandedTasks] = useState<Set<string>>(new Set(['1']));
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'media' as Task['priority'],
    assignedTo: '4',
    dueDate: '',
  });

  const canCreateTasks = user.role === 'admin' || user.role === 'supervisor' || user.role === 'jefe';

  // Filtrar tareas según el rol
  const filteredTasks = user.role === 'obrero' 
    ? tasks.filter(task => task.assignedTo === user.id)
    : tasks;

  const toggleTaskExpanded = (taskId: string) => {
    const newExpanded = new Set(expandedTasks);
    if (newExpanded.has(taskId)) {
      newExpanded.delete(taskId);
    } else {
      newExpanded.add(taskId);
    }
    setExpandedTasks(newExpanded);
  };

  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          subtasks: task.subtasks.map(st => 
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          )
        };
      }
      return task;
    }));
  };

  const handleCreateTask = () => {
    const task: Task = {
      id: String(Date.now()),
      title: newTask.title,
      description: newTask.description,
      status: 'pendiente',
      priority: newTask.priority,
      assignedTo: newTask.assignedTo,
      assignedToName: newTask.assignedTo === '4' ? 'Pedro López' : 'Ana Martínez',
      createdBy: user.id,
      createdByName: user.name,
      dueDate: newTask.dueDate,
      subtasks: [],
    };
    setTasks([...tasks, task]);
    setIsCreateDialogOpen(false);
    setNewTask({
      title: '',
      description: '',
      priority: 'media',
      assignedTo: '4',
      dueDate: '',
    });
  };

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'completada':
        return <CheckCircle2 className="size-4 text-green-600" />;
      case 'en-progreso':
        return <Clock className="size-4 text-blue-600" />;
      case 'pendiente':
        return <AlertCircle className="size-4 text-orange-600" />;
    }
  };

  const getStatusBadge = (status: Task['status']) => {
    const variants: Record<Task['status'], string> = {
      'completada': 'bg-green-100 text-green-800',
      'en-progreso': 'bg-blue-100 text-blue-800',
      'pendiente': 'bg-orange-100 text-orange-800',
    };
    return (
      <Badge className={variants[status]} variant="secondary">
        {status.replace('-', ' ').charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getPriorityBadge = (priority: Task['priority']) => {
    const variants: Record<Task['priority'], string> = {
      'alta': 'bg-red-100 text-red-800',
      'media': 'bg-yellow-100 text-yellow-800',
      'baja': 'bg-gray-100 text-gray-800',
    };
    return (
      <Badge className={variants[priority]} variant="outline">
        {priority.charAt(0).toUpperCase() + priority.slice(1)}
      </Badge>
    );
  };

  const getTaskProgress = (task: Task) => {
    if (task.subtasks.length === 0) return 0;
    const completed = task.subtasks.filter(st => st.completed).length;
    return Math.round((completed / task.subtasks.length) * 100);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Tareas</h2>
          <p className="text-muted-foreground">
            {user.role === 'obrero' ? 'Tus tareas asignadas' : 'Gestión de tareas del proyecto'}
          </p>
        </div>
        {canCreateTasks && (
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="size-4 mr-2" />
                Nueva Tarea
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Crear Nueva Tarea</DialogTitle>
                <DialogDescription>
                  Asigna una nueva tarea a un miembro del equipo
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título</Label>
                  <Input
                    id="title"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    placeholder="Ej: Instalación de ventanas"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descripción</Label>
                  <Textarea
                    id="description"
                    value={newTask.description}
                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                    placeholder="Describe los detalles de la tarea..."
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="priority">Prioridad</Label>
                    <Select
                      value={newTask.priority}
                      onValueChange={(value: Task['priority']) => setNewTask({ ...newTask, priority: value })}
                    >
                      <SelectTrigger id="priority">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="baja">Baja</SelectItem>
                        <SelectItem value="media">Media</SelectItem>
                        <SelectItem value="alta">Alta</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dueDate">Fecha límite</Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={newTask.dueDate}
                      onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="assignedTo">Asignar a</Label>
                  <Select
                    value={newTask.assignedTo}
                    onValueChange={(value) => setNewTask({ ...newTask, assignedTo: value })}
                  >
                    <SelectTrigger id="assignedTo">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="4">Pedro López (Obrero)</SelectItem>
                      <SelectItem value="5">Ana Martínez (Obrero)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button 
                  className="w-full" 
                  onClick={handleCreateTask}
                  disabled={!newTask.title || !newTask.dueDate}
                >
                  Crear Tarea
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="grid gap-4">
        {filteredTasks.map(task => {
          const isExpanded = expandedTasks.has(task.id);
          const progress = getTaskProgress(task);

          return (
            <Card key={task.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <button
                        onClick={() => toggleTaskExpanded(task.id)}
                        className="hover:bg-slate-100 rounded p-1"
                      >
                        {isExpanded ? (
                          <ChevronDown className="size-4" />
                        ) : (
                          <ChevronRight className="size-4" />
                        )}
                      </button>
                      {getStatusIcon(task.status)}
                      <CardTitle className="text-lg">{task.title}</CardTitle>
                    </div>
                    <CardDescription>{task.description}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    {getPriorityBadge(task.priority)}
                    {getStatusBadge(task.status)}
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground mt-4">
                  <div>
                    <span className="font-medium">Asignado a:</span> {task.assignedToName}
                  </div>
                  <div>
                    <span className="font-medium">Fecha límite:</span> {new Date(task.dueDate).toLocaleDateString('es-ES')}
                  </div>
                </div>
                {task.subtasks.length > 0 && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Progreso</span>
                      <span className="font-medium">{progress}%</span>
                    </div>
                    <Progress value={progress} />
                  </div>
                )}
              </CardHeader>
              {isExpanded && task.subtasks.length > 0 && (
                <CardContent>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm mb-3">Subtareas:</h4>
                    {task.subtasks.map(subtask => (
                      <div
                        key={subtask.id}
                        className="flex items-center gap-3 p-3 rounded-lg border bg-slate-50"
                      >
                        <input
                          type="checkbox"
                          checked={subtask.completed}
                          onChange={() => toggleSubtask(task.id, subtask.id)}
                          className="size-4 rounded cursor-pointer"
                          disabled={user.role === 'obrero' && subtask.assignedTo !== user.id}
                        />
                        <div className="flex-1">
                          <span className={subtask.completed ? 'line-through text-muted-foreground' : ''}>
                            {subtask.title}
                          </span>
                          <div className="text-xs text-muted-foreground">
                            {subtask.assignedToName}
                          </div>
                        </div>
                        {subtask.completed && (
                          <CheckCircle2 className="size-4 text-green-600" />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>

      {filteredTasks.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No hay tareas asignadas</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { User } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { AlertCircle, CheckCircle, XCircle, Info, Trash2, Download, RefreshCw, Settings, Bug, Activity, Database } from 'lucide-react';
import { toast } from 'sonner';
import { ScrollArea } from './ui/scroll-area';

interface ErrorLog {
  id: string;
  timestamp: string;
  type: 'error' | 'warning' | 'info';
  message: string;
  stack?: string;
  userId?: string;
  userName?: string;
}

interface SystemStats {
  totalUsers: number;
  totalTasks: number;
  totalReports: number;
  storageUsed: string;
  lastBackup: string;
}

interface AdminSettingsViewProps {
  user: User;
}

export function AdminSettingsView({ user }: AdminSettingsViewProps) {
  const [errorLogs, setErrorLogs] = useState<ErrorLog[]>([]);
  const [systemStats, setSystemStats] = useState<SystemStats>({
    totalUsers: 0,
    totalTasks: 0,
    totalReports: 0,
    storageUsed: '0 KB',
    lastBackup: 'Nunca',
  });
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    taskReminders: true,
  });

  useEffect(() => {
    // Cargar logs del localStorage
    loadErrorLogs();
    calculateSystemStats();
    
    // Configurar error handler global
    const errorHandler = (event: ErrorEvent) => {
      logError({
        type: 'error',
        message: event.message,
        stack: event.error?.stack,
      });
    };

    const unhandledRejectionHandler = (event: PromiseRejectionEvent) => {
      logError({
        type: 'error',
        message: `Unhandled Promise Rejection: ${event.reason}`,
      });
    };

    window.addEventListener('error', errorHandler);
    window.addEventListener('unhandledrejection', unhandledRejectionHandler);

    return () => {
      window.removeEventListener('error', errorHandler);
      window.removeEventListener('unhandledrejection', unhandledRejectionHandler);
    };
  }, []);

  const loadErrorLogs = () => {
    const stored = localStorage.getItem('construction_error_logs');
    if (stored) {
      try {
        setErrorLogs(JSON.parse(stored));
      } catch (e) {
        console.error('Error loading logs:', e);
      }
    }
  };

  const logError = (error: Omit<ErrorLog, 'id' | 'timestamp'>) => {
    const newLog: ErrorLog = {
      id: String(Date.now()),
      timestamp: new Date().toISOString(),
      userId: user.id,
      userName: user.name,
      ...error,
    };

    setErrorLogs(prev => {
      const updated = [newLog, ...prev].slice(0, 100); // Mantener solo los últimos 100
      localStorage.setItem('construction_error_logs', JSON.stringify(updated));
      return updated;
    });
  };

  const calculateSystemStats = () => {
    const users = localStorage.getItem('construction_users');
    const tasks = localStorage.getItem('construction_tasks');
    const reports = localStorage.getItem('construction_reports');
    
    // Calcular tamaño del storage
    let totalSize = 0;
    for (let key in localStorage) {
      if (key.startsWith('construction_')) {
        totalSize += localStorage[key].length + key.length;
      }
    }

    const formatBytes = (bytes: number) => {
      if (bytes < 1024) return bytes + ' B';
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
      return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    };

    setSystemStats({
      totalUsers: users ? JSON.parse(users).length : 0,
      totalTasks: tasks ? JSON.parse(tasks).length : 0,
      totalReports: reports ? JSON.parse(reports).length : 0,
      storageUsed: formatBytes(totalSize),
      lastBackup: localStorage.getItem('construction_last_backup') || 'Nunca',
    });
  };

  const handleClearLogs = () => {
    localStorage.removeItem('construction_error_logs');
    setErrorLogs([]);
    toast.success('Logs eliminados correctamente');
  };

  const handleExportLogs = () => {
    const dataStr = JSON.stringify(errorLogs, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `error-logs-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Logs exportados correctamente');
  };

  const handleBackupData = () => {
    const backup: any = {};
    for (let key in localStorage) {
      if (key.startsWith('construction_')) {
        backup[key] = localStorage[key];
      }
    }

    const dataStr = JSON.stringify(backup, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    localStorage.setItem('construction_last_backup', new Date().toISOString());
    calculateSystemStats();
    toast.success('Backup creado correctamente');
  };

  const handleClearAllData = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar TODOS los datos? Esta acción no se puede deshacer.')) {
      for (let key in localStorage) {
        if (key.startsWith('construction_')) {
          localStorage.removeItem(key);
        }
      }
      toast.success('Todos los datos han sido eliminados');
      window.location.reload();
    }
  };

  const getLogIcon = (type: ErrorLog['type']) => {
    switch (type) {
      case 'error':
        return <XCircle className="size-4 text-red-600" />;
      case 'warning':
        return <AlertCircle className="size-4 text-orange-600" />;
      case 'info':
        return <Info className="size-4 text-blue-600" />;
    }
  };

  const getLogBadge = (type: ErrorLog['type']) => {
    const variants = {
      error: 'bg-red-100 text-red-800',
      warning: 'bg-orange-100 text-orange-800',
      info: 'bg-blue-100 text-blue-800',
    };
    return (
      <Badge className={variants[type]} variant="secondary">
        {type.toUpperCase()}
      </Badge>
    );
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Configuración y Sistema</h2>
        <p className="text-muted-foreground">
          Administra la configuración, monitorea errores y gestiona el sistema
        </p>
      </div>

      <Tabs defaultValue="logs" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="logs">
            <Bug className="size-4 mr-2" />
            Logs de Errores
          </TabsTrigger>
          <TabsTrigger value="system">
            <Activity className="size-4 mr-2" />
            Sistema
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings className="size-4 mr-2" />
            Configuración
          </TabsTrigger>
        </TabsList>

        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Registro de Errores</CardTitle>
                  <CardDescription>
                    Historial de errores y advertencias del sistema ({errorLogs.length} entradas)
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleExportLogs} disabled={errorLogs.length === 0}>
                    <Download className="size-4 mr-2" />
                    Exportar
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleClearLogs} disabled={errorLogs.length === 0}>
                    <Trash2 className="size-4 mr-2" />
                    Limpiar
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px] pr-4">
                {errorLogs.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <CheckCircle className="size-12 text-green-600 mb-4" />
                    <p className="text-muted-foreground">
                      No hay errores registrados. El sistema funciona correctamente.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {errorLogs.map(log => (
                      <Card key={log.id} className="border-l-4" style={{ borderLeftColor: log.type === 'error' ? '#dc2626' : log.type === 'warning' ? '#ea580c' : '#2563eb' }}>
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3 flex-1">
                              {getLogIcon(log.type)}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  {getLogBadge(log.type)}
                                  <span className="text-xs text-muted-foreground">
                                    {formatTimestamp(log.timestamp)}
                                  </span>
                                </div>
                                <p className="text-sm font-medium break-words">{log.message}</p>
                                {log.userName && (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    Usuario: {log.userName}
                                  </p>
                                )}
                                {log.stack && (
                                  <details className="mt-2">
                                    <summary className="text-xs text-muted-foreground cursor-pointer hover:text-foreground">
                                      Ver stack trace
                                    </summary>
                                    <pre className="mt-2 p-2 bg-slate-100 rounded text-xs overflow-auto">
                                      {log.stack}
                                    </pre>
                                  </details>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Usuarios Totales
                </CardTitle>
                <div className="text-2xl font-semibold">{systemStats.totalUsers}</div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Tareas Totales
                </CardTitle>
                <div className="text-2xl font-semibold">{systemStats.totalTasks}</div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Reportes Totales
                </CardTitle>
                <div className="text-2xl font-semibold">{systemStats.totalReports}</div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Almacenamiento
                </CardTitle>
                <div className="text-2xl font-semibold">{systemStats.storageUsed}</div>
              </CardHeader>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Gestión de Datos</CardTitle>
              <CardDescription>
                Administra los datos almacenados en el sistema
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium">Crear Backup</p>
                  <p className="text-sm text-muted-foreground">
                    Último backup: {systemStats.lastBackup !== 'Nunca' ? formatTimestamp(systemStats.lastBackup) : 'Nunca'}
                  </p>
                </div>
                <Button onClick={handleBackupData}>
                  <Database className="size-4 mr-2" />
                  Crear Backup
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium">Actualizar Estadísticas</p>
                  <p className="text-sm text-muted-foreground">
                    Recalcula las estadísticas del sistema
                  </p>
                </div>
                <Button variant="outline" onClick={calculateSystemStats}>
                  <RefreshCw className="size-4 mr-2" />
                  Actualizar
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                <div>
                  <p className="font-medium text-red-900">Eliminar Todos los Datos</p>
                  <p className="text-sm text-red-600">
                    ⚠️ Esta acción es irreversible. Se eliminarán todos los datos.
                  </p>
                </div>
                <Button variant="destructive" onClick={handleClearAllData}>
                  <Trash2 className="size-4 mr-2" />
                  Eliminar Todo
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notificaciones</CardTitle>
              <CardDescription>
                Configura cómo quieres recibir notificaciones
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="email-notifications">Notificaciones por Email</Label>
                  <p className="text-sm text-muted-foreground">
                    Recibe alertas por correo electrónico
                  </p>
                </div>
                <Switch
                  id="email-notifications"
                  checked={notifications.email}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, email: checked }))}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="push-notifications">Notificaciones Push</Label>
                  <p className="text-sm text-muted-foreground">
                    Recibe notificaciones en el navegador
                  </p>
                </div>
                <Switch
                  id="push-notifications"
                  checked={notifications.push}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, push: checked }))}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="task-reminders">Recordatorios de Tareas</Label>
                  <p className="text-sm text-muted-foreground">
                    Recordatorios automáticos de tareas pendientes
                  </p>
                </div>
                <Switch
                  id="task-reminders"
                  checked={notifications.taskReminders}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, taskReminders: checked }))}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Información de la Aplicación</CardTitle>
              <CardDescription>
                Detalles sobre la versión y configuración
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-muted-foreground">Versión:</span>
                <span className="font-medium">1.0.0</span>
                
                <span className="text-muted-foreground">Tipo:</span>
                <span className="font-medium">PWA (Progressive Web App)</span>
                
                <span className="text-muted-foreground">Modo:</span>
                <span className="font-medium">Offline-First</span>
                
                <span className="text-muted-foreground">Almacenamiento:</span>
                <span className="font-medium">LocalStorage</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

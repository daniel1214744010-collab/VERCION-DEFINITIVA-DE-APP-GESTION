import { useState } from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { TasksView } from './TasksView';
import { ReportsView } from './ReportsView';
import { UsersView } from './UsersView';
import { ProjectsView } from './ProjectsView';
import { AdminSettingsView } from './AdminSettingsView';
import { MaterialsCalculatorViewEnhanced } from './MaterialsCalculatorViewEnhanced';
import { MyDocumentsView } from './MyDocumentsView';
import { LogOut, HardHat, ListTodo, FileText, Users, FolderKanban, Settings, Calculator, FolderOpen } from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  users: User[];
  setUsers: (users: User[]) => void;
}

export function Dashboard({ user, onLogout, users, setUsers }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('tasks');

  const canManageUsers = user.role === 'admin' || user.role === 'supervisor';
  const isAdmin = user.role === 'admin';

  const getTabCount = () => {
    let count = 5; // tasks, reports, projects, calculator, documents
    if (canManageUsers) count++;
    if (isAdmin) count++;
    return count;
  };

  return (
    <div className="size-full flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-lg">
              <HardHat className="size-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-semibold">Control de Obra</h1>
              <p className="text-sm text-muted-foreground">
                {user.name} - {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={onLogout}>
            <LogOut className="size-4 mr-2" />
            Salir
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="container mx-auto p-4 max-w-7xl">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <div className="mb-6 overflow-x-auto">
              <TabsList className="inline-flex w-auto min-w-full">
                <TabsTrigger value="tasks" className="flex-shrink-0">
                  <ListTodo className="size-4 mr-2" />
                  <span className="hidden sm:inline">Tareas</span>
                </TabsTrigger>
                <TabsTrigger value="reports" className="flex-shrink-0">
                  <FileText className="size-4 mr-2" />
                  <span className="hidden sm:inline">Reportes</span>
                </TabsTrigger>
                {canManageUsers && (
                  <TabsTrigger value="users" className="flex-shrink-0">
                    <Users className="size-4 mr-2" />
                    <span className="hidden sm:inline">Usuarios</span>
                  </TabsTrigger>
                )}
                <TabsTrigger value="projects" className="flex-shrink-0">
                  <FolderKanban className="size-4 mr-2" />
                  <span className="hidden sm:inline">Proyectos</span>
                </TabsTrigger>
                <TabsTrigger value="calculator" className="flex-shrink-0">
                  <Calculator className="size-4 mr-2" />
                  <span className="hidden sm:inline">Calculadora</span>
                </TabsTrigger>
                <TabsTrigger value="documents" className="flex-shrink-0">
                  <FolderOpen className="size-4 mr-2" />
                  <span className="hidden sm:inline">Docs</span>
                </TabsTrigger>
                {isAdmin && (
                  <TabsTrigger value="settings" className="flex-shrink-0">
                    <Settings className="size-4 mr-2" />
                    <span className="hidden sm:inline">Sistema</span>
                  </TabsTrigger>
                )}
              </TabsList>
            </div>

            <TabsContent value="tasks">
              <TasksView user={user} />
            </TabsContent>

            <TabsContent value="reports">
              <ReportsView user={user} />
            </TabsContent>

            {canManageUsers && (
              <TabsContent value="users">
                <UsersView user={user} users={users} setUsers={setUsers} />
              </TabsContent>
            )}

            <TabsContent value="projects">
              <ProjectsView user={user} />
            </TabsContent>

            <TabsContent value="calculator">
              <MaterialsCalculatorViewEnhanced />
            </TabsContent>

            <TabsContent value="documents">
              <MyDocumentsView user={user} />
            </TabsContent>

            {isAdmin && (
              <TabsContent value="settings">
                <AdminSettingsView user={user} />
              </TabsContent>
            )}
          </Tabs>
        </div>
      </main>
    </div>
  );
}
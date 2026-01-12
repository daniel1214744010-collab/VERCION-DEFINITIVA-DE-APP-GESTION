import { useState } from 'react';
import { User, UserRole } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Plus, Mail, Shield, UserCircle, Edit, Trash2, Phone, Briefcase, Eye, EyeOff } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { toast } from 'sonner';

interface UsersViewProps {
  user: User;
  users: User[];
  setUsers: (users: User[]) => void;
}

export function UsersView({ user, users, setUsers }: UsersViewProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'obrero' as UserRole,
    phone: '',
    position: '',
  });

  const [editUser, setEditUser] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'obrero' as UserRole,
    phone: '',
    position: '',
  });

  const handleCreateUser = () => {
    // Validaciones
    if (!newUser.name || !newUser.email || !newUser.password) {
      toast.error('Por favor completa todos los campos obligatorios');
      return;
    }

    if (newUser.password !== newUser.confirmPassword) {
      toast.error('Las contraseñas no coinciden');
      return;
    }

    if (newUser.password.length < 6) {
      toast.error('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    // Verificar que el email no exista
    if (users.some(u => u.email.toLowerCase() === newUser.email.toLowerCase())) {
      toast.error('Ya existe un usuario con este correo electrónico');
      return;
    }

    const userToCreate: User = {
      id: String(Date.now()),
      name: newUser.name,
      email: newUser.email,
      password: newUser.password,
      role: newUser.role,
      phone: newUser.phone,
      position: newUser.position || getRoleDefaultPosition(newUser.role),
      createdAt: new Date().toISOString(),
    };

    setUsers([...users, userToCreate]);
    toast.success(`Usuario ${userToCreate.name} creado exitosamente`);
    setIsCreateDialogOpen(false);
    resetNewUserForm();
  };

  const handleEditUser = () => {
    if (!selectedUser) return;

    // Validaciones
    if (!editUser.name || !editUser.email) {
      toast.error('Por favor completa todos los campos obligatorios');
      return;
    }

    // Si cambió la contraseña, validar
    if (editUser.password) {
      if (editUser.password !== editUser.confirmPassword) {
        toast.error('Las contraseñas no coinciden');
        return;
      }
      if (editUser.password.length < 6) {
        toast.error('La contraseña debe tener al menos 6 caracteres');
        return;
      }
    }

    // Verificar que el email no exista en otro usuario
    if (users.some(u => u.id !== selectedUser.id && u.email.toLowerCase() === editUser.email.toLowerCase())) {
      toast.error('Ya existe otro usuario con este correo electrónico');
      return;
    }

    const updatedUser: User = {
      ...selectedUser,
      name: editUser.name,
      email: editUser.email,
      password: editUser.password || selectedUser.password,
      role: editUser.role,
      phone: editUser.phone,
      position: editUser.position || getRoleDefaultPosition(editUser.role),
    };

    setUsers(users.map(u => u.id === selectedUser.id ? updatedUser : u));
    toast.success(`Usuario ${updatedUser.name} actualizado exitosamente`);
    setIsEditDialogOpen(false);
    setSelectedUser(null);
  };

  const handleDeleteUser = () => {
    if (!userToDelete) return;

    // No permitir eliminar el último admin
    if (userToDelete.role === 'admin' && users.filter(u => u.role === 'admin').length === 1) {
      toast.error('No puedes eliminar el último administrador');
      setUserToDelete(null);
      return;
    }

    // No permitir eliminarse a sí mismo
    if (userToDelete.id === user.id) {
      toast.error('No puedes eliminar tu propia cuenta');
      setUserToDelete(null);
      return;
    }

    setUsers(users.filter(u => u.id !== userToDelete.id));
    toast.success(`Usuario ${userToDelete.name} eliminado exitosamente`);
    setUserToDelete(null);
  };

  const openEditDialog = (userToEdit: User) => {
    setSelectedUser(userToEdit);
    setEditUser({
      name: userToEdit.name,
      email: userToEdit.email,
      password: '',
      confirmPassword: '',
      role: userToEdit.role,
      phone: userToEdit.phone || '',
      position: userToEdit.position || '',
    });
    setIsEditDialogOpen(true);
  };

  const resetNewUserForm = () => {
    setNewUser({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'obrero',
      phone: '',
      position: '',
    });
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const getRoleDefaultPosition = (role: UserRole): string => {
    const positions: Record<UserRole, string> = {
      'admin': 'Administrador del Sistema',
      'supervisor': 'Supervisor de Obra',
      'jefe': 'Jefe de Construcción',
      'obrero': 'Operario',
    };
    return positions[role];
  };

  const getRoleBadge = (role: UserRole) => {
    const variants: Record<UserRole, { bg: string; label: string }> = {
      'admin': { bg: 'bg-purple-100 text-purple-800', label: 'Administrador' },
      'supervisor': { bg: 'bg-blue-100 text-blue-800', label: 'Supervisor' },
      'jefe': { bg: 'bg-green-100 text-green-800', label: 'Jefe de Obra' },
      'obrero': { bg: 'bg-gray-100 text-gray-800', label: 'Obrero' },
    };
    return (
      <Badge className={variants[role].bg} variant="secondary">
        {variants[role].label}
      </Badge>
    );
  };

  const getRoleIcon = (role: UserRole) => {
    if (role === 'admin') return <Shield className="size-4 text-purple-600" />;
    return <UserCircle className="size-4 text-blue-600" />;
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Agrupar usuarios por rol
  const usersByRole = users.reduce((acc, u) => {
    if (!acc[u.role]) acc[u.role] = [];
    acc[u.role].push(u);
    return acc;
  }, {} as Record<UserRole, User[]>);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Gestión de Usuarios</h2>
          <p className="text-muted-foreground">
            Administra equipos, roles y credenciales de acceso
          </p>
        </div>
        {user.role === 'admin' && (
          <Dialog open={isCreateDialogOpen} onOpenChange={(open) => {
            setIsCreateDialogOpen(open);
            if (!open) resetNewUserForm();
          }}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="size-4 mr-2" />
                Nuevo Usuario
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Usuario</DialogTitle>
                <DialogDescription>
                  Crea una cuenta con credenciales de acceso para un nuevo miembro del equipo
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="user-name">Nombre Completo *</Label>
                  <Input
                    id="user-name"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                    placeholder="Ej: Roberto Sánchez"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="user-email">Correo Electrónico *</Label>
                  <Input
                    id="user-email"
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    placeholder="correo@ejemplo.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="user-password">Contraseña *</Label>
                  <div className="relative">
                    <Input
                      id="user-password"
                      type={showPassword ? 'text' : 'password'}
                      value={newUser.password}
                      onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                      placeholder="Mínimo 6 caracteres"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="user-confirm-password">Confirmar Contraseña *</Label>
                  <div className="relative">
                    <Input
                      id="user-confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={newUser.confirmPassword}
                      onChange={(e) => setNewUser({ ...newUser, confirmPassword: e.target.value })}
                      placeholder="Repetir contraseña"
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showConfirmPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="user-role">Rol *</Label>
                  <Select
                    value={newUser.role}
                    onValueChange={(value: UserRole) => setNewUser({ ...newUser, role: value })}
                  >
                    <SelectTrigger id="user-role">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="obrero">Obrero</SelectItem>
                      <SelectItem value="jefe">Jefe de Obra</SelectItem>
                      <SelectItem value="supervisor">Supervisor</SelectItem>
                      <SelectItem value="admin">Administrador</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="user-phone">Teléfono</Label>
                  <Input
                    id="user-phone"
                    type="tel"
                    value={newUser.phone}
                    onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                    placeholder="+34 600 000 000"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="user-position">Cargo / Posición</Label>
                  <Input
                    id="user-position"
                    value={newUser.position}
                    onChange={(e) => setNewUser({ ...newUser, position: e.target.value })}
                    placeholder="Ej: Electricista, Albañil, etc."
                  />
                </div>
              </div>
              <DialogFooter className="mt-4">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button 
                  onClick={handleCreateUser}
                  disabled={!newUser.name || !newUser.email || !newUser.password || !newUser.confirmPassword}
                >
                  Crear Usuario
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Usuarios
            </CardTitle>
            <div className="text-2xl font-semibold">{users.length}</div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Supervisores
            </CardTitle>
            <div className="text-2xl font-semibold text-blue-600">
              {users.filter(u => u.role === 'supervisor').length}
            </div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Jefes de Obra
            </CardTitle>
            <div className="text-2xl font-semibold text-green-600">
              {users.filter(u => u.role === 'jefe').length}
            </div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Obreros
            </CardTitle>
            <div className="text-2xl font-semibold text-gray-600">
              {users.filter(u => u.role === 'obrero').length}
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* Lista de usuarios agrupada por rol */}
      <div className="space-y-6">
        {(['admin', 'supervisor', 'jefe', 'obrero'] as UserRole[]).map(role => {
          const roleUsers = usersByRole[role] || [];
          if (roleUsers.length === 0) return null;

          const roleLabels: Record<UserRole, string> = {
            'admin': 'Administradores',
            'supervisor': 'Supervisores',
            'jefe': 'Jefes de Obra',
            'obrero': 'Obreros',
          };

          return (
            <div key={role}>
              <h3 className="text-lg font-semibold mb-3">{roleLabels[role]}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {roleUsers.map(u => (
                  <Card key={u.id}>
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <Avatar className="size-12">
                          <AvatarFallback className="text-sm">
                            {getInitials(u.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            {getRoleIcon(u.role)}
                            <CardTitle className="text-base truncate">{u.name}</CardTitle>
                          </div>
                          <div className="space-y-1 text-sm text-muted-foreground mb-2">
                            <div className="flex items-center gap-2">
                              <Mail className="size-3 flex-shrink-0" />
                              <span className="truncate">{u.email}</span>
                            </div>
                            {u.phone && (
                              <div className="flex items-center gap-2">
                                <Phone className="size-3 flex-shrink-0" />
                                <span>{u.phone}</span>
                              </div>
                            )}
                            {u.position && (
                              <div className="flex items-center gap-2">
                                <Briefcase className="size-3 flex-shrink-0" />
                                <span className="truncate">{u.position}</span>
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-2 flex-wrap">
                            {getRoleBadge(u.role)}
                            {user.role === 'admin' && (
                              <div className="flex gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => openEditDialog(u)}
                                  className="h-7 px-2"
                                >
                                  <Edit className="size-3" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setUserToDelete(u)}
                                  className="h-7 px-2 text-red-600 hover:text-red-700"
                                  disabled={u.id === user.id}
                                >
                                  <Trash2 className="size-3" />
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Dialog de Edición */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Editar Usuario</DialogTitle>
            <DialogDescription>
              Modifica los datos del usuario. Deja las contraseñas vacías si no quieres cambiarlas.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Nombre Completo *</Label>
              <Input
                id="edit-name"
                value={editUser.name}
                onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-email">Correo Electrónico *</Label>
              <Input
                id="edit-email"
                type="email"
                value={editUser.email}
                onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-password">Nueva Contraseña</Label>
              <div className="relative">
                <Input
                  id="edit-password"
                  type={showPassword ? 'text' : 'password'}
                  value={editUser.password}
                  onChange={(e) => setEditUser({ ...editUser, password: e.target.value })}
                  placeholder="Dejar vacío para no cambiar"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-confirm-password">Confirmar Nueva Contraseña</Label>
              <div className="relative">
                <Input
                  id="edit-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={editUser.confirmPassword}
                  onChange={(e) => setEditUser({ ...editUser, confirmPassword: e.target.value })}
                  placeholder="Repetir contraseña"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showConfirmPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-role">Rol *</Label>
              <Select
                value={editUser.role}
                onValueChange={(value: UserRole) => setEditUser({ ...editUser, role: value })}
              >
                <SelectTrigger id="edit-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="obrero">Obrero</SelectItem>
                  <SelectItem value="jefe">Jefe de Obra</SelectItem>
                  <SelectItem value="supervisor">Supervisor</SelectItem>
                  <SelectItem value="admin">Administrador</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-phone">Teléfono</Label>
              <Input
                id="edit-phone"
                type="tel"
                value={editUser.phone}
                onChange={(e) => setEditUser({ ...editUser, phone: e.target.value })}
                placeholder="+34 600 000 000"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="edit-position">Cargo / Posición</Label>
              <Input
                id="edit-position"
                value={editUser.position}
                onChange={(e) => setEditUser({ ...editUser, position: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleEditUser} disabled={!editUser.name || !editUser.email}>
              Guardar Cambios
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* AlertDialog de Eliminación */}
      <AlertDialog open={!!userToDelete} onOpenChange={(open) => !open && setUserToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente el usuario{' '}
              <strong>{userToDelete?.name}</strong> y su acceso al sistema.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteUser} className="bg-red-600 hover:bg-red-700">
              Eliminar Usuario
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

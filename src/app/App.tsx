import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { LoginScreen } from './components/LoginScreen';
import { Toaster } from './components/ui/sonner';

export type UserRole = 'admin' | 'supervisor' | 'jefe' | 'obrero';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  password: string;
  phone?: string;
  position?: string;
  createdAt: string;
}

// Inicializar usuarios con datos del localStorage o valores por defecto
const getInitialUsers = (): User[] => {
  const stored = localStorage.getItem('construction_users');
  if (stored) {
    return JSON.parse(stored);
  }
  return [
    { 
      id: '1', 
      name: 'Carlos Rodríguez', 
      role: 'admin', 
      email: 'admin@obra.com',
      password: 'admin123',
      phone: '+34 600 123 456',
      position: 'Administrador del Sistema',
      createdAt: new Date().toISOString()
    },
    { 
      id: '2', 
      name: 'María García', 
      role: 'supervisor', 
      email: 'maria@obra.com',
      password: 'super123',
      phone: '+34 600 234 567',
      position: 'Supervisora de Obra',
      createdAt: new Date().toISOString()
    },
    { 
      id: '3', 
      name: 'Juan Pérez', 
      role: 'jefe', 
      email: 'juan@obra.com',
      password: 'jefe123',
      phone: '+34 600 345 678',
      position: 'Jefe de Construcción',
      createdAt: new Date().toISOString()
    },
    { 
      id: '4', 
      name: 'Pedro López', 
      role: 'obrero', 
      email: 'pedro@obra.com',
      password: 'obrero123',
      phone: '+34 600 456 789',
      position: 'Operario',
      createdAt: new Date().toISOString()
    },
    { 
      id: '5', 
      name: 'Ana Martínez', 
      role: 'obrero', 
      email: 'ana@obra.com',
      password: 'obrero123',
      phone: '+34 600 567 890',
      position: 'Operaria',
      createdAt: new Date().toISOString()
    },
  ];
};

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(getInitialUsers());

  // Guardar usuarios en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('construction_users', JSON.stringify(users));
  }, [users]);

  // Cargar sesión si existe
  useEffect(() => {
    const sessionUser = localStorage.getItem('construction_session');
    if (sessionUser) {
      const user = JSON.parse(sessionUser);
      // Verificar que el usuario aún existe
      const userExists = users.find(u => u.id === user.id);
      if (userExists) {
        setCurrentUser(userExists);
      }
    }
  }, [users]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('construction_session', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('construction_session');
  };

  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} users={users} />;
  }

  return (
    <>
      <Dashboard user={currentUser} onLogout={handleLogout} users={users} setUsers={setUsers} />
      <Toaster />
    </>
  );
}
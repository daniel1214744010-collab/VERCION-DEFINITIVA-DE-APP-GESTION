# 📚 Documentación del Código - Sistema de Control de Obra

## Índice de Archivos y Componentes

---

## 📁 Estructura Completa del Proyecto

### 1. Archivos de Configuración

#### `package.json`
```json
{
  "name": "@figma/my-make-file",
  "version": "0.0.1",
  "type": "module",
  "dependencies": {
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "@radix-ui/*": "múltiples versiones",
    "lucide-react": "0.487.0",
    "tailwindcss": "4.1.12",
    "vite": "6.3.5"
  }
}
```

**Propósito:** Define las dependencias del proyecto y scripts de construcción.

---

### 2. Componentes Principales

#### `/src/app/App.tsx`
**Función:** Componente raíz de la aplicación
**Características:**
- Sistema de autenticación
- Gestión de usuarios (4 roles)
- Manejo de estado global
- Routing entre login y dashboard

**Usuarios Pre-configurados:**
- admin@obra.com / admin123 (Administrador)
- supervisor@obra.com / super123 (Supervisor)
- jefe@obra.com / jefe123 (Jefe de Obra)
- obrero@obra.com / obrero123 (Obrero)

---

#### `/src/app/components/Dashboard.tsx`
**Función:** Panel principal de navegación
**Características:**
- Sistema de tabs dinámico
- Header con información del usuario
- Navegación entre módulos
- Control de permisos por rol

**Tabs disponibles:**
1. Tareas
2. Reportes
3. Usuarios (solo supervisores/admin)
4. Proyectos
5. Calculadora de Materiales
6. Mis Documentos
7. Configuración (solo admin)

---

#### `/src/app/components/LoginScreen.tsx`
**Función:** Pantalla de inicio de sesión
**Características:**
- Validación de credenciales
- UI moderna y responsive
- Mensajes de error
- Persistencia de sesión (localStorage)

---

### 3. Módulos Funcionales

#### `/src/app/components/TasksView.tsx`
**Función:** Gestión de tareas y subtareas
**Características:**
- Crear tareas con subtareas anidadas
- Asignar a usuarios específicos
- Estados: Pendiente, En Progreso, Completada
- Filtros por estado y usuario
- Exportación a JSON
- Estadísticas visuales

**Permisos:**
- **Obrero:** Solo ve sus tareas asignadas
- **Jefe/Supervisor/Admin:** Ven todas las tareas y pueden asignar

---

#### `/src/app/components/ReportsView.tsx`
**Función:** Sistema de reportes de obra
**Características:**
- 3 tipos de reportes:
  - Progreso
  - Incidentes
  - Retrasos
- Formularios dinámicos
- Timeline visual
- Exportación de datos
- Badges de estado

---

#### `/src/app/components/UsersView.tsx`
**Función:** Gestión de usuarios (Admin/Supervisor)
**Características:**
- CRUD completo de usuarios
- 4 roles con permisos diferenciados
- Estados activo/inactivo
- Búsqueda y filtros
- Estadísticas por rol

---

#### `/src/app/components/ProjectsView.tsx`
**Función:** Gestión de proyectos de obra
**Características:**
- Crear y editar proyectos
- Asignación de responsables
- Estados: En Planificación, En Ejecución, Completado
- Progreso visual con barras
- Filtros avanzados

---

#### `/src/app/components/MaterialsCalculatorViewEnhanced.tsx`
**Función:** Calculadora profesional de materiales (NUEVO)
**Características:**
- **7 módulos de cálculo:**

  1. **Concreto:**
     - 4 dosificaciones (1:2:3, 1:2:2, 1:3:4, 1:1.5:2.5)
     - Cálculo de cemento, arena, grava, agua
     - Resistencias de 140 a 350 kg/cm²

  2. **Ladrillos (10 tipos):**
     - Ladrillo Común Macizo/Hueco
     - King Kong
     - Caravista
     - Bloques 10/15/20 cm
     - Ladrillos Huecos 8/12/15 cm
     - Cálculo de mortero necesario

  3. **Drywall (NUEVO):**
     - 3 tipos: Simple, Doble, Reforzado
     - Placas de yeso
     - Perfiles metálicos (rieles y montantes)
     - Tornillos, masilla, cinta
     - Aislación térmica/acústica

  4. **Mortero:**
     - 4 dosificaciones (1:3 a 1:6)
     - 4 espesores (1.0 a 2.5 cm)
     - Estimación de costos

  5. **Acero:**
     - Diámetros de 6mm a 32mm
     - Peso teórico y calculado
     - Total de barras y peso

  6. **Pintura:**
     - 5 tipos (látex, esmalte, texturada, anticorrosiva, acrílica)
     - Cálculo de litros y galones
     - Número de capas

  7. **Pisos:**
     - Diferentes tamaños de cerámica
     - Factor de desperdicio configurable
     - Adhesivo y fragüe

- **Historial de 30 cálculos**
- **Exportación a JSON**
- **Copiar resultados al portapapeles**
- **Diseño con gradientes**

---

#### `/src/app/components/MyDocumentsView.tsx`
**Función:** Zona personal de documentos (NUEVO)
**Características:**
- **Subida de archivos:**
  - PDF, PNG, JPG (máx 5MB)
  - Almacenamiento en Base64
  
- **Tipos de documentos:**
  - Bitácoras de obra
  - Informes técnicos
  - Planos/Diseños
  - Facturas/Comprobantes
  - Otros

- **Gestión avanzada:**
  - Sistema de etiquetas (tags)
  - Búsqueda en tiempo real
  - Filtros por tipo
  - Vista previa integrada (PDF/imágenes)
  - Descarga directa
  - Metadatos completos

- **Dashboard estadístico:**
  - Total de documentos
  - Contadores por tipo
  - Gráficos visuales

- **Privacidad:**
  - Cada usuario tiene su propia zona
  - Documentos separados por usuario en localStorage

---

#### `/src/app/components/AdminSettingsView.tsx`
**Función:** Configuración del sistema (solo admin)
**Características:**
- Gestión de configuraciones globales
- Panel de administración
- Logs del sistema

---

### 4. Componentes UI (shadcn/ui)

Ubicación: `/src/app/components/ui/`

**Componentes disponibles:**
- `button.tsx` - Botones con variantes
- `card.tsx` - Tarjetas de contenido
- `input.tsx` - Campos de entrada
- `select.tsx` - Selectores dropdown
- `dialog.tsx` - Modales/Diálogos
- `tabs.tsx` - Sistema de pestañas
- `badge.tsx` - Etiquetas de estado
- `scroll-area.tsx` - Áreas con scroll
- `separator.tsx` - Separadores visuales
- `textarea.tsx` - Áreas de texto
- `label.tsx` - Etiquetas de formulario
- `checkbox.tsx` - Casillas de verificación
- `switch.tsx` - Interruptores
- `table.tsx` - Tablas de datos
- `alert.tsx` - Alertas/Notificaciones
- `progress.tsx` - Barras de progreso
- Y 30+ componentes más...

---

### 5. Estilos

#### `/src/styles/theme.css`
**Función:** Variables CSS de tema
**Contenido:**
- Colores primarios/secundarios
- Tipografía
- Espaciados
- Bordes y sombras

#### `/src/styles/tailwind.css`
**Función:** Importa Tailwind CSS v4

#### `/src/styles/index.css`
**Función:** Estilos globales de la aplicación

---

## 🔧 Funciones Clave del Código

### Almacenamiento (LocalStorage)

```typescript
// Guardar datos
localStorage.setItem('users', JSON.stringify(users));
localStorage.setItem('tasks', JSON.stringify(tasks));
localStorage.setItem('user_documents_{userId}', JSON.stringify(docs));
localStorage.setItem('construction_calculations_v2', JSON.stringify(calcs));

// Recuperar datos
const users = JSON.parse(localStorage.getItem('users') || '[]');
```

### Sistema de Permisos

```typescript
const canManageUsers = ['admin', 'supervisor'].includes(user.role);
const isAdmin = user.role === 'admin';
const canAssignTasks = ['admin', 'supervisor', 'jefe'].includes(user.role);
```

### Exportación de Datos

```typescript
const exportData = () => {
  const dataStr = JSON.stringify(data, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `data-${Date.now()}.json`;
  link.click();
};
```

---

## 📊 Flujo de Datos

```
1. Login → App.tsx verifica credenciales
2. Dashboard → Carga componentes según rol
3. Componentes → Leen/escriben en localStorage
4. Estado local → useState/useEffect
5. Exportación → JSON descargable
```

---

## 🎨 Sistema de Diseño

### Colores Principales
- **Primary:** Azul (#3b82f6)
- **Secondary:** Gris (#64748b)
- **Success:** Verde (#22c55e)
- **Warning:** Amarillo (#f59e0b)
- **Error:** Rojo (#ef4444)

### Tipografía
- **Fuente:** System UI, sans-serif
- **Tamaños:** 12px - 48px
- **Pesos:** 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Espaciado
- **Base:** 4px (0.25rem)
- **Escala:** 4px, 8px, 12px, 16px, 24px, 32px, 48px

---

## 🔐 Seguridad

**⚠️ IMPORTANTE PARA PRODUCCIÓN:**

El código actual es para **demostración/desarrollo**:
- Las contraseñas se guardan en texto plano
- No hay encriptación
- No hay validación de sesiones
- LocalStorage es visible

**Para producción, implementa:**
- Hashing de contraseñas (bcrypt)
- JWT para sesiones
- HTTPS obligatorio
- Validación en backend
- Supabase/Firebase para auth real

---

## 📈 Métricas del Código

- **Componentes React:** 12 principales
- **Componentes UI:** 40+ (shadcn)
- **Líneas de código:** ~8,000
- **Funcionalidades:** 20+
- **Tipos de usuario:** 4 roles
- **Módulos:** 7 principales

---

## 🚀 Cómo Extender el Código

### Agregar un Nuevo Módulo

1. **Crea el componente:**
```typescript
// /src/app/components/MyNewView.tsx
export function MyNewView({ user }: { user: User }) {
  return (
    <div>
      <h2>Mi Nuevo Módulo</h2>
      {/* Tu código aquí */}
    </div>
  );
}
```

2. **Importa en Dashboard:**
```typescript
import { MyNewView } from './MyNewView';
```

3. **Agrega el tab:**
```typescript
<TabsTrigger value="mynew">
  <Icon className="size-4 mr-2" />
  Mi Módulo
</TabsTrigger>

<TabsContent value="mynew">
  <MyNewView user={user} />
</TabsContent>
```

---

## 📞 Recursos Adicionales

- **React Docs:** https://react.dev/
- **Tailwind CSS:** https://tailwindcss.com/
- **Radix UI:** https://www.radix-ui.com/
- **Lucide Icons:** https://lucide.dev/
- **Vite:** https://vitejs.dev/

---

## ✅ Checklist de Despliegue

- [ ] Código descargado
- [ ] Dependencias instaladas (`npm install`)
- [ ] Proyecto compila sin errores (`npm run build`)
- [ ] Funcionalidades probadas en local
- [ ] Variables de entorno configuradas (si aplica)
- [ ] Base de datos configurada (si aplica)
- [ ] Desplegado en servidor/hosting
- [ ] URL de producción funcional
- [ ] Backup de datos inicial

---

**Última actualización:** Enero 2026  
**Autor:** Sistema de Control de Obra  
**Versión del código:** 2.0.0  

---

¡Este documento contiene toda la información técnica del proyecto! 🚀

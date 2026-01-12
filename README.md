# 🏗️ Sistema de Control de Obra

## Aplicación Web Completa para Gestión de Obras de Construcción

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8.svg)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.3.5-646cff.svg)](https://vitejs.dev/)

---

## 📸 Vista Previa

Una aplicación moderna y profesional para gestionar obras de construcción con múltiples roles de usuario, calculadora de materiales avanzada y zona de documentos personales.

---

## ✨ Características Principales

### 👥 Gestión de Usuarios con 4 Roles
- **Administrador:** Acceso total al sistema
- **Supervisor:** Gestión de usuarios y reportes
- **Jefe de Obra:** Asignación de tareas y seguimiento
- **Obrero:** Visualización de tareas asignadas

### 📋 Sistema de Tareas
- Creación y asignación de tareas
- Subtareas anidadas ilimitadas
- Estados: Pendiente, En Progreso, Completada
- Filtros avanzados
- Exportación de datos

### 📊 Reportes de Obra
- Reportes de progreso
- Registro de incidentes
- Control de retrasos
- Timeline visual
- Exportación a JSON

### 🧮 Calculadora de Materiales Profesional
**7 Módulos Completos:**
1. **Concreto** - 4 dosificaciones
2. **Ladrillos** - 10 tipos diferentes
3. **Drywall** - 3 configuraciones (NUEVO)
4. **Mortero** - 4 dosificaciones
5. **Acero** - Cálculo de peso
6. **Pintura** - 5 tipos
7. **Pisos** - Cerámicos y porcelanatos

**Funcionalidades:**
- Cálculos basados en estándares de construcción
- Historial de 30 cálculos
- Exportación a JSON
- Copiar resultados al portapapeles
- Diseño moderno con gradientes

### 📁 Zona de Documentos Personal (NUEVO)
- Subida de bitácoras PDF
- Informes técnicos
- Planos y diseños
- Sistema de etiquetas
- Búsqueda en tiempo real
- Vista previa integrada
- Privada por usuario

### 🏗️ Gestión de Proyectos
- CRUD completo de proyectos
- Estados y progreso visual
- Asignación de responsables
- Fechas de inicio y fin

---

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js 18 o superior
- npm o pnpm

### Instalación

1. **Descarga el proyecto** desde Figma Make o clona el repositorio

2. **Instala las dependencias:**
```bash
npm install
# o
pnpm install
```

3. **Inicia el servidor de desarrollo:**
```bash
npm run dev
# o
pnpm dev
```

4. **Abre tu navegador:**
```
http://localhost:5173
```

### Compilar para Producción
```bash
npm run build
```

---

## 🔑 Usuarios de Prueba

| Email | Contraseña | Rol |
|-------|-----------|-----|
| admin@obra.com | admin123 | Administrador |
| supervisor@obra.com | super123 | Supervisor |
| jefe@obra.com | jefe123 | Jefe de Obra |
| obrero@obra.com | obrero123 | Obrero |

---

## 📦 Tecnologías Utilizadas

### Core
- **React** 18.3.1 - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** 6.3.5 - Build tool

### Styling
- **Tailwind CSS** 4.1 - Framework CSS
- **Radix UI** - Componentes accesibles
- **shadcn/ui** - Sistema de componentes
- **Lucide React** - Iconos

### Funcionalidades
- **React Hook Form** - Gestión de formularios
- **Motion** - Animaciones
- **Sonner** - Notificaciones
- **Recharts** - Gráficos
- **React DnD** - Drag & Drop

---

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── App.tsx                                   # Componente raíz
│   └── components/
│       ├── Dashboard.tsx                         # Panel principal
│       ├── LoginScreen.tsx                       # Login
│       ├── TasksView.tsx                         # Tareas
│       ├── ReportsView.tsx                       # Reportes
│       ├── UsersView.tsx                         # Usuarios
│       ├── ProjectsView.tsx                      # Proyectos
│       ├── MaterialsCalculatorViewEnhanced.tsx   # Calculadora
│       ├── MyDocumentsView.tsx                   # Documentos
│       ├── AdminSettingsView.tsx                 # Configuración
│       └── ui/                                   # Componentes UI
└── styles/
    ├── index.css
    ├── theme.css
    └── tailwind.css
```

---

## 🎯 Casos de Uso

### Para Obreros
- ✅ Ver tareas asignadas
- ✅ Marcar tareas como completadas
- ✅ Subir bitácoras diarias
- ✅ Usar calculadora de materiales
- ✅ Gestionar documentos personales

### Para Jefes de Obra
- ✅ Asignar tareas a obreros
- ✅ Crear reportes de progreso
- ✅ Calcular materiales para presupuestos
- ✅ Gestionar documentación de obra

### Para Supervisores
- ✅ Gestionar usuarios
- ✅ Revisar todos los reportes
- ✅ Asignar tareas
- ✅ Acceso completo a cálculos

### Para Administradores
- ✅ Control total del sistema
- ✅ Configuración global
- ✅ Gestión de proyectos
- ✅ Exportación de datos

---

## 📊 Almacenamiento de Datos

**Estado Actual:** LocalStorage (client-side)

**Datos Guardados:**
- Usuarios y roles
- Tareas y subtareas
- Proyectos
- Reportes
- Cálculos de materiales (últimos 30)
- Documentos PDF/imágenes (hasta 5MB c/u)

**⚠️ Para Producción:**
- Migrar a Supabase/Firebase
- Base de datos PostgreSQL/MongoDB
- Almacenamiento en la nube (AWS S3, Cloudinary)
- Autenticación JWT/OAuth

---

## 🛠️ Configuración

### Variables de Tema
Edita `/src/styles/theme.css`:
```css
@theme {
  --color-primary: #3b82f6;
  --color-secondary: #64748b;
  /* ... más variables */}
```

### Agregar Nuevo Módulo
1. Crea componente en `/src/app/components/`
2. Importa en `Dashboard.tsx`
3. Agrega tab y permisos

---

## 🚀 Despliegue

### Opción 1: Vercel (Recomendado)
```bash
# Instala Vercel CLI
npm i -g vercel

# Despliega
vercel
```

### Opción 2: Netlify
1. `npm run build`
2. Arrastra carpeta `dist/` a Netlify

### Opción 3: GitHub Pages
1. Configura GitHub Pages
2. Sube carpeta `dist/`

---

## 📄 Documentación Adicional

- [📥 Guía de Descarga e Instalación](./GUIA_DESCARGA_E_INSTALACION.md)
- [📚 Documentación del Código Completo](./DOCUMENTACION_CODIGO_COMPLETO.md)
- [✨ Mejoras Recientes](./MEJORAS_RECIENTES.md)

---

## 🔐 Seguridad

**⚠️ IMPORTANTE:**  
La versión actual es para demostración. Para producción:

- [ ] Implementar autenticación real (JWT/OAuth)
- [ ] Hash de contraseñas (bcrypt)
- [ ] HTTPS obligatorio
- [ ] Validación en backend
- [ ] Rate limiting
- [ ] Sanitización de inputs

---

## 📈 Métricas del Proyecto

- **Componentes:** 50+
- **Líneas de código:** ~8,000
- **Módulos funcionales:** 7
- **Tipos de usuario:** 4
- **Funcionalidades:** 20+

---

## 🤝 Contribuir

¿Quieres mejorar el proyecto?

1. Fork el repositorio
2. Crea una rama: `git checkout -b feature/nueva-funcionalidad`
3. Commit cambios: `git commit -m 'Agrega nueva funcionalidad'`
4. Push: `git push origin feature/nueva-funcionalidad`
5. Abre un Pull Request

---

## 📝 Roadmap

### Próximas Funcionalidades
- [ ] Integración con Supabase
- [ ] App móvil (React Native)
- [ ] Notificaciones push
- [ ] Chat en tiempo real
- [ ] Firma digital de documentos
- [ ] Exportación a PDF de reportes
- [ ] Gráficos de progreso avanzados
- [ ] Modo oscuro
- [ ] Multi-idioma

---

## 🐛 Problemas Conocidos

- Límite de 5MB por documento (LocalStorage)
- Sin sincronización entre dispositivos
- Datos se pierden al limpiar caché del navegador

**Solución:** Migrar a base de datos real

---

## 📞 Soporte

¿Necesitas ayuda?
- 📧 Email: soporte@controldeobra.com
- 📖 Docs: [Ver documentación completa](./DOCUMENTACION_CODIGO_COMPLETO.md)
- 🐛 Issues: Reporta bugs en GitHub

---

## 📜 Licencia

MIT License - Código abierto y gratuito

---

## 🙏 Agradecimientos

- **shadcn/ui** - Sistema de componentes
- **Radix UI** - Componentes primitivos accesibles
- **Lucide** - Iconos hermosos
- **Tailwind CSS** - Framework CSS increíble
- **Vercel** - Hosting y despliegue

---

## 📊 Estadísticas

![React](https://img.shields.io/badge/React-18.3.1-61dafb?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=for-the-badge&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-4.1-38bdf8?style=for-the-badge&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-6.3.5-646cff?style=for-the-badge&logo=vite)

---

**Hecho con ❤️ para la industria de la construcción**

**Versión:** 2.0.0  
**Última actualización:** Enero 2026  
**Estado:** ✅ Producción Ready (con backend real)

---

⭐ **Si te gusta este proyecto, dale una estrella!** ⭐

# 📥 Guía Completa de Descarga e Instalación

## Sistema de Control de Obra - Aplicación Completa

---

## 🌐 Opción 1: Descargar desde Figma Make (RECOMENDADO)

### Descarga Directa del Proyecto
Esta aplicación está actualmente ejecutándose en **Figma Make**. Para descargar el código completo:

1. **Desde la interfaz de Figma Make:**
   - Haz clic en el menú superior derecho (⋮)
   - Selecciona "Export project" o "Download code"
   - Recibirás un archivo ZIP con todo el código fuente

2. **URL del Proyecto Desplegado:**
   - Versión anterior: https://obras-git-main-daniels-projects-e1553c3a.vercel.app/
   - (La versión actual se puede descargar desde Figma Make)

---

## 💻 Opción 2: Instalación Manual del Código

### Requisitos Previos
Antes de comenzar, asegúrate de tener instalado:

- **Node.js** versión 18 o superior → [Descargar Node.js](https://nodejs.org/)
- **npm** o **pnpm** (viene con Node.js)
- Un editor de código como **VS Code** → [Descargar VS Code](https://code.visualstudio.com/)

### Pasos de Instalación

1. **Descarga el código:**
   - Desde Figma Make: Exporta el proyecto como ZIP
   - Descomprime el archivo en tu computadora

2. **Abre la terminal en la carpeta del proyecto:**
   ```bash
   cd /ruta/a/tu/proyecto
   ```

3. **Instala las dependencias:**
   ```bash
   npm install
   # o si usas pnpm:
   pnpm install
   ```

4. **Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   # o
   pnpm dev
   ```

5. **Abre tu navegador:**
   - La aplicación estará disponible en: `http://localhost:5173`

---

## 📦 Estructura del Proyecto

```
proyecto-control-obra/
├── src/
│   ├── app/
│   │   ├── App.tsx                          # Componente principal
│   │   └── components/
│   │       ├── Dashboard.tsx                # Panel principal
│   │       ├── LoginScreen.tsx              # Pantalla de login
│   │       ├── TasksView.tsx                # Vista de tareas
│   │       ├── ReportsView.tsx              # Vista de reportes
│   │       ├── UsersView.tsx                # Gestión de usuarios
│   │       ├── ProjectsView.tsx             # Gestión de proyectos
│   │       ├── MaterialsCalculatorViewEnhanced.tsx  # Calculadora de materiales
│   │       ├── MyDocumentsView.tsx          # Zona de documentos
│   │       ├── AdminSettingsView.tsx        # Configuración de admin
│   │       └── ui/                          # Componentes de UI (shadcn)
│   └── styles/
│       ├── index.css                        # Estilos principales
│       ├── theme.css                        # Variables de tema
│       └── tailwind.css                     # Configuración Tailwind
├── package.json                             # Dependencias del proyecto
├── vite.config.ts                           # Configuración de Vite
├── MEJORAS_RECIENTES.md                     # Documentación de mejoras
└── README.md                                # Este archivo
```

---

## 🚀 Compilar para Producción

Para crear una versión optimizada lista para desplegar:

```bash
npm run build
# o
pnpm build
```

Esto creará una carpeta `dist/` con los archivos compilados y optimizados.

---

## 🌍 Opciones de Despliegue

### Opción A: Vercel (GRATIS - RECOMENDADO)

1. Crea una cuenta en [Vercel](https://vercel.com)
2. Conecta tu proyecto desde GitHub/GitLab
3. Vercel detectará automáticamente que es un proyecto Vite
4. ¡Despliega con un clic!

### Opción B: Netlify (GRATIS)

1. Crea una cuenta en [Netlify](https://netlify.com)
2. Arrastra la carpeta `dist/` a Netlify Drop
3. Tu app estará en línea en segundos

### Opción C: GitHub Pages (GRATIS)

1. Sube tu código a un repositorio de GitHub
2. Configura GitHub Pages en la configuración del repo
3. Usa la carpeta `dist/` como fuente

### Opción D: Servidor Propio

1. Compila el proyecto: `npm run build`
2. Sube la carpeta `dist/` a tu servidor
3. Configura tu servidor web (Apache/Nginx) para servir los archivos

---

## 📱 Características de la Aplicación

### ✅ **Módulos Disponibles:**

1. **📋 Gestión de Tareas**
   - Crear, asignar y completar tareas
   - Subtareas anidadas
   - Estados: Pendiente, En Progreso, Completada

2. **📊 Reportes**
   - Reportes de progreso
   - Incidentes
   - Retrasos
   - Exportación de datos

3. **👥 Gestión de Usuarios**
   - 4 roles: Administrador, Supervisor, Jefe de Obra, Obrero
   - Permisos diferenciados por rol

4. **🏗️ Proyectos**
   - Gestión de obras
   - Seguimiento de avances

5. **🧮 Calculadora de Materiales (NUEVA)**
   - **Concreto**: 4 dosificaciones
   - **Ladrillos**: 10 tipos diferentes
   - **Drywall**: 3 tipos de tabique (NUEVO)
   - **Mortero**: 4 dosificaciones
   - **Acero**: Cálculo de peso
   - **Pintura**: 5 tipos
   - **Pisos**: Cálculo de cerámicos

6. **📁 Mis Documentos (NUEVA)**
   - Subida de bitácoras PDF
   - Informes técnicos
   - Planos y diseños
   - Sistema de etiquetas y búsqueda
   - Vista previa integrada

7. **⚙️ Configuración del Sistema**
   - Solo para administradores
   - Gestión de configuraciones globales

---

## 🔑 Usuarios de Prueba

La aplicación incluye usuarios de prueba pre-configurados:

| Usuario | Contraseña | Rol |
|---------|-----------|-----|
| admin@obra.com | admin123 | Administrador |
| supervisor@obra.com | super123 | Supervisor |
| jefe@obra.com | jefe123 | Jefe de Obra |
| obrero@obra.com | obrero123 | Obrero |

---

## 🛠️ Tecnologías Utilizadas

- **Frontend Framework:** React 18.3.1 + TypeScript
- **Build Tool:** Vite 6.3.5
- **Styling:** Tailwind CSS v4
- **UI Components:** Radix UI + shadcn/ui
- **Icons:** Lucide React
- **Forms:** React Hook Form
- **Animations:** Motion (Framer Motion)
- **Notifications:** Sonner
- **Charts:** Recharts
- **Drag & Drop:** React DnD
- **Storage:** LocalStorage (client-side)

---

## 📊 Almacenamiento de Datos

**⚠️ IMPORTANTE:** La aplicación actual usa **LocalStorage** del navegador para guardar:
- Usuarios
- Tareas
- Proyectos
- Reportes
- Cálculos de materiales
- Documentos (hasta 5MB por archivo)

**Limitaciones:**
- Los datos se guardan solo en el navegador
- Si borras el caché, pierdes los datos
- No hay sincronización entre dispositivos

**Para Producción:**
- Se recomienda integrar Supabase o Firebase
- Base de datos PostgreSQL o MongoDB
- Almacenamiento en la nube para documentos

---

## 🔧 Personalización

### Cambiar Colores del Tema

Edita el archivo `/src/styles/theme.css`:

```css
@theme {
  --color-primary: #3b82f6; /* Azul principal */
  --color-secondary: #64748b; /* Gris secundario */
  /* ... más colores */
}
```

### Agregar Nuevos Módulos

1. Crea un nuevo componente en `/src/app/components/`
2. Importa y agrega al Dashboard en `/src/app/components/Dashboard.tsx`
3. Define permisos por rol si es necesario

---

## 📞 Soporte y Recursos

### Documentación Adicional:
- [MEJORAS_RECIENTES.md](./MEJORAS_RECIENTES.md) - Últimas funcionalidades
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite Guide](https://vitejs.dev/)

### Problemas Comunes:

**Error: "Cannot find module"**
```bash
# Solución: Reinstala las dependencias
rm -rf node_modules
npm install
```

**Error: Puerto 5173 en uso**
```bash
# Solución: Cambia el puerto en vite.config.ts o cierra la app que lo usa
```

**La app no carga en el navegador**
```bash
# Solución: Verifica que el servidor esté corriendo
# Revisa la consola por errores
```

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

## 🎯 Próximos Pasos Recomendados

1. ✅ Descarga el código
2. ✅ Instala las dependencias
3. ✅ Prueba la aplicación en local
4. 🔄 Personaliza según tus necesidades
5. 🚀 Despliega en producción
6. 💾 Integra base de datos real (opcional)

---

## 💡 Consejos Finales

- **Backup:** Exporta tus datos regularmente (botón "Exportar" en cada módulo)
- **Testing:** Prueba con los usuarios de demostración antes de crear usuarios reales
- **Performance:** Los cálculos y búsquedas son instantáneos gracias a LocalStorage
- **Seguridad:** Para producción, implementa autenticación real con JWT/OAuth

---

¡Disfruta de tu aplicación de Control de Obra! 🏗️✨

**Última actualización:** Enero 2026
**Versión:** 2.0.0 (con Calculadora Mejorada + Zona de Documentos)

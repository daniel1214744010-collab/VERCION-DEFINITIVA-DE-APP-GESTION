# 📥 Cómo Descargar la Aplicación Completa

## Guía Paso a Paso para Descargar Todo el Código

---

## 🎯 Método 1: Descargar desde Figma Make (MÁS FÁCIL)

### Opción A: Exportar Proyecto Completo

1. **Desde la interfaz de Figma Make:**
   - Busca el botón de menú (⋮) en la esquina superior derecha
   - Haz clic en **"Export"** o **"Download code"**
   - Se descargará un archivo `.zip` con todo el código fuente

2. **Descomprime el archivo:**
   - Haz clic derecho en el archivo `.zip`
   - Selecciona "Extraer aquí" o "Descomprimir"
   - Tendrás una carpeta con todo el proyecto

3. **¡Listo!** Ahora tienes el código completo en tu computadora

---

### Opción B: Copiar Archivos Manualmente

Si no puedes exportar directamente, puedes copiar archivo por archivo:

1. **Abre cada archivo** en el editor de Figma Make
2. **Copia todo el contenido** (Ctrl+A, Ctrl+C)
3. **Pega en un nuevo archivo** en tu editor local (VS Code, etc.)
4. **Guarda con el mismo nombre y ruta**

**Archivos principales a copiar:**

```
📁 Proyecto/
├── 📄 package.json
├── 📄 vite.config.ts
├── 📄 postcss.config.mjs
├── 📄 README.md
├── 📄 GUIA_DESCARGA_E_INSTALACION.md
├── 📄 DOCUMENTACION_CODIGO_COMPLETO.md
├── 📄 MEJORAS_RECIENTES.md
├── 📁 src/
│   ├── 📁 app/
│   │   ├── App.tsx
│   │   └── 📁 components/
│   │       ├── Dashboard.tsx
│   │       ├── LoginScreen.tsx
│   │       ├── TasksView.tsx
│   │       ├── ReportsView.tsx
│   │       ├── UsersView.tsx
│   │       ├── ProjectsView.tsx
│   │       ├── MaterialsCalculatorViewEnhanced.tsx
│   │       ├── MyDocumentsView.tsx
│   │       ├── AdminSettingsView.tsx
│   │       └── 📁 ui/ (40+ archivos)
│   └── 📁 styles/
│       ├── index.css
│       ├── theme.css
│       ├── tailwind.css
│       └── fonts.css
```

---

## 🖥️ Método 2: Descargar desde GitHub/Repositorio

Si el proyecto está en un repositorio Git:

### Opción A: Clonar con Git

```bash
# Clona el repositorio
git clone https://github.com/tu-usuario/control-obra.git

# Entra a la carpeta
cd control-obra

# Instala dependencias
npm install

# Inicia el servidor
npm run dev
```

### Opción B: Descargar ZIP desde GitHub

1. Ve al repositorio en GitHub
2. Haz clic en el botón verde **"Code"**
3. Selecciona **"Download ZIP"**
4. Descomprime el archivo
5. Sigue los pasos de instalación

---

## 📋 Método 3: Copiar desde la Documentación

He creado archivos de documentación completos que contienen:

1. **README.md** - Información general
2. **GUIA_DESCARGA_E_INSTALACION.md** - Guía de instalación
3. **DOCUMENTACION_CODIGO_COMPLETO.md** - Código documentado
4. **MEJORAS_RECIENTES.md** - Últimas funcionalidades

**Estos archivos los puedes:**
- Descargar uno por uno desde Figma Make
- Copiar y pegar en tu computadora
- Usar como referencia para recrear el proyecto

---

## 🚀 Después de Descargar

### Paso 1: Verificar que tienes Node.js

Abre la terminal/CMD y ejecuta:

```bash
node --version
# Debe mostrar: v18.x.x o superior

npm --version
# Debe mostrar: 9.x.x o superior
```

**Si NO tienes Node.js:**
1. Ve a https://nodejs.org/
2. Descarga la versión LTS (recomendada)
3. Instala siguiendo el asistente
4. Reinicia tu computadora

---

### Paso 2: Abrir el Proyecto

```bash
# Con Terminal/CMD, ve a la carpeta del proyecto
cd ruta/a/tu/proyecto

# Por ejemplo:
cd C:\Users\TuNombre\Desktop\control-obra
# o en Mac/Linux:
cd ~/Desktop/control-obra
```

---

### Paso 3: Instalar Dependencias

```bash
npm install
```

**Esto puede tardar 2-5 minutos.** Descargará todas las bibliotecas necesarias (~200MB).

**Si hay errores:**
```bash
# Intenta con:
npm install --legacy-peer-deps

# O usa pnpm:
npm install -g pnpm
pnpm install
```

---

### Paso 4: Iniciar la Aplicación

```bash
npm run dev
```

**Deberías ver algo como:**
```
VITE v6.3.5  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

### Paso 5: Abrir en el Navegador

1. Abre tu navegador (Chrome, Firefox, Edge)
2. Ve a: `http://localhost:5173`
3. ¡Deberías ver la pantalla de login! 🎉

**Usuarios de prueba:**
- admin@obra.com / admin123
- supervisor@obra.com / super123
- jefe@obra.com / jefe123
- obrero@obra.com / obrero123

---

## 📦 Estructura Después de Descargar

```
control-obra/
├── node_modules/          (Se crea al hacer npm install)
├── src/                   (Código fuente)
├── dist/                  (Se crea al compilar)
├── package.json           (Dependencias)
├── README.md              (Documentación)
├── vite.config.ts         (Configuración de Vite)
└── ...otros archivos
```

**IMPORTANTE:**
- `node_modules/` NO se incluye en la descarga (es muy pesado)
- Se genera automáticamente con `npm install`
- `dist/` se genera con `npm run build`

---

## 💾 Compilar para Producción

Cuando quieras crear una versión final para subir a un servidor:

```bash
npm run build
```

**Esto creará:**
- Carpeta `dist/` con archivos optimizados
- HTML, CSS, JS minificados
- Listo para desplegar

---

## 🌐 Subir a Internet

### Opción 1: Vercel (GRATIS y FÁCIL)

1. Ve a https://vercel.com
2. Crea una cuenta (puedes usar GitHub/Google)
3. Haz clic en "New Project"
4. Arrastra la carpeta del proyecto
5. ¡Vercel lo detectará automáticamente!
6. Haz clic en "Deploy"
7. En 2 minutos tendrás una URL pública: `tu-proyecto.vercel.app`

### Opción 2: Netlify (GRATIS)

1. Compila el proyecto: `npm run build`
2. Ve a https://netlify.com
3. Arrastra la carpeta `dist/` al sitio
4. ¡Listo! Tendrás una URL como `tu-proyecto.netlify.app`

### Opción 3: GitHub Pages (GRATIS)

1. Sube tu código a GitHub
2. Ve a Settings → Pages
3. Selecciona la rama `main` y carpeta `/dist`
4. GitHub generará una URL

---

## 🔧 Problemas Comunes y Soluciones

### Error: "npm: command not found"
**Solución:** Instala Node.js desde https://nodejs.org/

### Error: "Cannot find module"
**Solución:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: "Port 5173 is already in use"
**Solución:**
```bash
# Mata el proceso en el puerto 5173
# Windows:
netstat -ano | findstr :5173
taskkill /PID [número] /F

# Mac/Linux:
lsof -ti:5173 | xargs kill
```

### La app se ve sin estilos
**Solución:**
```bash
# Verifica que Tailwind esté instalado
npm install -D tailwindcss @tailwindcss/vite
npm run dev
```

---

## 📞 Necesitas Ayuda?

### Recursos:
1. **Documentación completa:** Lee `DOCUMENTACION_CODIGO_COMPLETO.md`
2. **Guía de instalación:** Lee `GUIA_DESCARGA_E_INSTALACION.md`
3. **Video tutoriales de Node.js:** https://nodejs.org/en/learn
4. **Comunidad React:** https://react.dev/community

### Checklist de Verificación:

- [ ] ¿Tienes Node.js instalado? (`node --version`)
- [ ] ¿Descargaste todos los archivos?
- [ ] ¿Ejecutaste `npm install`?
- [ ] ¿El puerto 5173 está libre?
- [ ] ¿Abriste `http://localhost:5173` en el navegador?

---

## 📊 Resumen Visual

```
1. DESCARGAR
   ↓
   Figma Make → Export → archivo.zip
   
2. DESCOMPRIMIR
   ↓
   archivo.zip → carpeta del proyecto
   
3. INSTALAR
   ↓
   cd proyecto
   npm install
   
4. INICIAR
   ↓
   npm run dev
   
5. ABRIR NAVEGADOR
   ↓
   http://localhost:5173
   
6. ¡LISTO! 🎉
```

---

## 🎁 Archivos Descargables Individuales

Si solo quieres descargar archivos específicos:

### Documentación
- `README.md` - Información general del proyecto
- `GUIA_DESCARGA_E_INSTALACION.md` - Esta guía
- `DOCUMENTACION_CODIGO_COMPLETO.md` - Código completo documentado
- `MEJORAS_RECIENTES.md` - Últimas funcionalidades

### Configuración
- `package.json` - Lista de dependencias
- `vite.config.ts` - Configuración de Vite
- `postcss.config.mjs` - Configuración de PostCSS

### Componentes Principales
- `src/app/App.tsx` - Componente raíz
- `src/app/components/Dashboard.tsx` - Panel principal
- `src/app/components/MaterialsCalculatorViewEnhanced.tsx` - Calculadora
- `src/app/components/MyDocumentsView.tsx` - Zona de documentos

---

## ✅ Siguiente Paso

Una vez descargado e instalado:

1. ✅ Prueba todas las funcionalidades
2. ✅ Personaliza colores y estilos en `src/styles/theme.css`
3. ✅ Agrega tus propios módulos
4. ✅ Despliega en producción

---

**¡Feliz desarrollo! 🚀**

**Versión:** 2.0.0  
**Fecha:** Enero 2026  
**Soporte:** Ver documentación completa en los archivos .md

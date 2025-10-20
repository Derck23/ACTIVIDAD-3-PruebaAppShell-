# PWA App Shell con React

Una aplicación web progresiva (PWA) desarrollada con React que implementa el patrón App Shell para proporcionar una experiencia rápida y confiable, incluso sin conexión.

## Características

- ✅ App Shell con componentes React (Header, Navigation, Main, Footer)
- ✅ Service Worker automático con Vite PWA plugin
- ✅ Web App Manifest configurado
- ✅ Contenido dinámico en vistas separadas
- ✅ Persistencia de datos (tareas en localStorage)
- ✅ Detección de estado de conexión
- ✅ Diseño completamente responsive
- ✅ Instalable como PWA

## Tecnologías Utilizadas

- **React 18** - Biblioteca UI para componentes
- **Vite** - Build tool y dev server
- **vite-plugin-pwa** - Generación automática de Service Worker
- **Workbox** - Estrategias de caché para PWA
- **CSS3** - Estilos con variables custom y Flexbox

---

## 🚀 Instalación y Configuración

### Requisitos Previos
- Node.js 16+ y npm/yarn
- Navegador moderno (Chrome, Firefox, Edge, Safari)

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd pwa-react-app

# Instalar dependencias
npm install
```

### Scripts Disponibles

```bash
# Modo desarrollo (sin Service Worker)
npm run dev

# Build de producción (con Service Worker)
npm run build

# Previsualizar build de producción
npm run preview

# Ejecutar linter
npm run lint
```

---

## 🏗️ Arquitectura de la Aplicación

### Patrón App Shell

La aplicación utiliza el **patrón App Shell**, que separa la infraestructura de la UI del contenido:

```
┌─────────────────────────────────┐
│         Header (fijo)           │ ← App Shell
├─────────────────────────────────┤
│      Navigation (fijo)          │ ← App Shell
├─────────────────────────────────┤
│                                 │
│   Contenido Dinámico (vistas)   │ ← Contenido cambiante
│                                 │
├─────────────────────────────────┤
│         Footer (fijo)           │ ← App Shell
└─────────────────────────────────┘
```

**Beneficios:**
- ⚡ Carga inicial ultrarrápida
- 📦 Shell cacheado permanentemente
- 🔄 Contenido dinámico independiente
- 🌐 Funciona sin conexión

### Estructura de Directorios

```
src/
├── components/          # Componentes de UI
│   ├── Header.jsx       # Encabezado de la app
│   ├── Navigation.jsx   # Menú de navegación
│   ├── Footer.jsx       # Pie de página
│   ├── common/          # Componentes reutilizables
│   │   └── ConnectionStatus.jsx  # Indicador de conexión
│   └── views/           # Vistas/páginas de la app
│       ├── HomeView.jsx
│       ├── NewsView.jsx
│       ├── ProductsView.jsx
│       └── TasksView.jsx
├── hooks/               # Custom hooks
│   └── useOnlineStatus.js  # Hook para detectar conectividad
├── utils/               # Utilidades
│   └── serviceWorker.js    # Configuración del SW
├── App.jsx              # Componente principal
└── main.jsx             # Punto de entrada
```

### Componentes Principales

#### `App.jsx`
Componente raíz que implementa el App Shell:
- Gestiona el estado de navegación
- Renderiza Header, Navigation, Footer (shell fijo)
- Carga dinámicamente las vistas según navegación

#### `useOnlineStatus.js`
Custom hook que detecta cambios en la conectividad:
```javascript
const isOnline = useOnlineStatus();
// true = conectado, false = sin conexión
```

#### `ConnectionStatus.jsx`
Componente visual que muestra el estado de conexión en tiempo real.

### Estrategia de Caché (Service Worker)

Configurado en `vite.config.js` con Workbox:

```javascript
VitePWA({
  registerType: 'autoUpdate',  // Actualización automática
  workbox: {
    globPatterns: ['**/*.{js,css,html,ico,png,svg}']
  }
})
```

**Archivos cacheados:**
- ✅ HTML, CSS, JavaScript (App Shell)
- ✅ Imágenes e íconos
- ✅ Manifest y configuración

**Estrategia:** Cache-First para el App Shell, lo que garantiza carga instantánea.

### Persistencia de Datos

La vista de **Tareas** (`TasksView.jsx`) usa `localStorage` para persistir datos localmente:

```javascript
// Los datos persisten entre sesiones
localStorage.setItem('tasks', JSON.stringify(tasks));

// Funciona sin conexión
const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
```

---

## 🧪 Cómo Probar sin Conexión

### Método 1: Chrome DevTools (Recomendado)

1. **Build de producción** (el Service Worker solo funciona en producción):
   ```bash
   npm run build
   npm run preview
   ```

2. **Abrir Chrome DevTools** (F12)

3. **Navegar a la pestaña "Application"**
   - Verificar que el Service Worker está registrado
   - Ver archivos en caché en "Cache Storage"

4. **Simular modo offline:**
   - Ir a la pestaña "Network"
   - Seleccionar "Offline" en el dropdown de throttling
   - O marcar la casilla "Offline"

5. **Recargar la página** (F5)
   - ✅ La app debe cargar completamente
   - ✅ El indicador mostrará "Sin conexión"
   - ✅ La navegación entre vistas funciona
   - ✅ Las tareas guardadas se mantienen

### Método 2: Desconectar WiFi/Ethernet

1. **Build y preview:**
   ```bash
   npm run build
   npm run preview
   ```

2. **Visitar** `http://localhost:4173`

3. **Navegar por la app** para cachear todos los recursos

4. **Desconectar físicamente** WiFi o cable de red

5. **Recargar la página:**
   - ✅ App funcional sin conexión
   - ✅ Todas las vistas accesibles
   - ✅ Tareas editables localmente

### Método 3: Modo Avión

1. Build y acceso desde dispositivo móvil (misma red)
2. Activar modo avión
3. Abrir la PWA instalada

### ¿Qué Esperar en Modo Offline?

| Funcionalidad | Estado Offline |
|---------------|----------------|
| App Shell (Header, Nav, Footer) | ✅ Funciona |
| Navegación entre vistas | ✅ Funciona |
| Vista Home | ✅ Funciona |
| Vista Tareas (añadir/editar/eliminar) | ✅ Funciona |
| Vista Noticias | ⚠️ Muestra contenido estático |
| Vista Productos | ⚠️ Muestra contenido estático |
| Indicador de conexión | ✅ Muestra "Sin conexión" |
| LocalStorage | ✅ Funciona completamente |

---

## 📱 Instalación como PWA

### En Desktop (Chrome/Edge)

1. Visitar la app en producción
2. Buscar el ícono ⊕ en la barra de direcciones
3. Clic en "Instalar PWA React App Shell"
4. La app se abre como aplicación standalone

### En Mobile (Android/iOS)

**Android:**
1. Abrir en Chrome
2. Menú → "Añadir a pantalla de inicio"
3. La app aparece como app nativa

**iOS:**
1. Abrir en Safari
2. Botón "Compartir" → "Añadir a pantalla de inicio"
3. Icono aparece en home screen

---

## 🔧 Configuración Avanzada

### Personalizar el Manifest (`vite.config.js`)

```javascript
manifest: {
  name: 'Tu App Name',           // Nombre completo
  short_name: 'App',             // Nombre corto
  theme_color: '#2c3e50',        // Color de la barra
  background_color: '#ffffff',   // Color de splash screen
  display: 'standalone',         // Modo de visualización
  orientation: 'portrait'        // Orientación preferida
}
```

### Personalizar Caché

Modificar `workbox.globPatterns` en `vite.config.js`:

```javascript
workbox: {
  globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
  runtimeCaching: [

  ]
}
```

---

## 🐛 Troubleshooting

### El Service Worker no se registra
- ✅ Asegúrate de hacer `npm run build` antes de `preview`
- ✅ Service Workers solo funcionan en producción o localhost
- ✅ Verifica en DevTools > Application > Service Workers

### La app no funciona offline
- ✅ Navega por todas las vistas al menos una vez
- ✅ Espera a que el SW termine de cachear (check DevTools)
- ✅ Limpia caché antigua: DevTools > Application > Clear storage

### Los cambios no se reflejan
- ✅ El Service Worker cachea agresivamente
- ✅ Usa "Update on reload" en DevTools durante desarrollo
- ✅ O desregistra el SW manualmente

---

## 📚 Recursos Adicionales

- [Documentación de Vite PWA Plugin](https://vite-pwa-org.netlify.app/)
- [Workbox Strategies](https://developers.google.com/web/tools/workbox/modules/workbox-strategies)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

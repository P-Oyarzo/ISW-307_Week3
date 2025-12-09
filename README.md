# Confirmaciones Seguras - Progressive Web App

Una aplicación web progresiva (PWA) que demuestra el uso de alertas modales y action sheets para confirmaciones seguras de acciones críticas.

## Características

### Alertas con Inputs (AlertController)
- **Borrar Cuenta**: Requiere contraseña y confirmación explícita
- **Cambiar Contraseña**: Solicita contraseña actual y nueva con confirmación
- **Transferir Fondos**: Requiere cuenta destino, monto y contraseña

### Action Sheet
- **Opciones de Cuenta**: Menú desplegable con múltiples acciones
  - Editar Perfil
  - Configuración de Privacidad
  - Notificaciones
  - Desactivar Cuenta
  - Cerrar Sesión

### Funcionalidades PWA
- Instalable en dispositivos móviles y desktop
- Funciona offline (Service Worker)
- Diseño responsive
- Tema personalizado

## Cómo Usar

### Opción 1: Servidor Local Simple
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (si tienes http-server instalado)
npx http-server
```

Luego abre `http://localhost:8000` en tu navegador.

### Opción 2: Live Server (VS Code)
1. Instala la extensión "Live Server" en VS Code
2. Click derecho en `index.html`
3. Selecciona "Open with Live Server"

### Opción 3: Abrir directamente
Simplemente abre el archivo `index.html` en tu navegador (algunas funcionalidades PWA pueden no funcionar).

## Estructura del Proyecto

```
ISW-307_Week3/
├── index.html          # Estructura principal HTML
├── styles.css          # Estilos y diseño responsive
├── app.js              # Lógica de alertas y action sheets
├── manifest.json       # Configuración PWA
├── service-worker.js   # Cache y funcionalidad offline
└── README.md          # Este archivo
```

## Tecnologías Utilizadas

- HTML5
- CSS3 (Variables CSS, Flexbox, Animations)
- JavaScript Vanilla (ES6+)
- PWA APIs (Service Worker, Web App Manifest)

## Compatibilidad

- Chrome/Edge (Desktop & Mobile)
- Firefox (Desktop & Mobile)
- Safari (Desktop & Mobile)
- Opera

## Notas de Desarrollo

Este proyecto simula las funcionalidades de Ionic AlertController y ActionSheet usando HTML/CSS/JS vanilla, cumpliendo con los requisitos de la tarea sin necesidad del framework Ionic.

### Características Implementadas

1. **Modal de Alertas con Inputs**: Similar a `ion-alert` con campos de entrada
2. **Action Sheet**: Similar a `ion-action-sheet` con múltiples opciones
3. **Validación de Inputs**: Campos requeridos y validación en tiempo real
4. **Registro de Acciones**: Log de todas las acciones realizadas
5. **Animaciones**: Transiciones suaves y profesionales
6. **Diseño Responsive**: Adaptado para móvil, tablet y desktop

## Instalación como PWA

### En Android (Chrome)
1. Abre la app en Chrome
2. Toca el menú (⋮)
3. Selecciona "Añadir a pantalla de inicio"

### En iOS (Safari)
1. Abre la app en Safari
2. Toca el botón compartir
3. Selecciona "Añadir a pantalla de inicio"

### En Desktop (Chrome/Edge)
1. Abre la app en el navegador
2. Busca el ícono de instalación en la barra de direcciones
3. Click en "Instalar"

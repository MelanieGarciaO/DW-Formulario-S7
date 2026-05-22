# Formulario de Asesoría para Cafetería Boutique

## 📋 Descripción del Proyecto

Este proyecto es una aplicación de formulario interactivo desarrollado en **React** con **Tailwind CSS**, diseñado específicamente para solicitar asesoría en la creación y desarrollo de una cafetería boutique. El formulario implementa una arquitectura modular y de componentes, siguiendo los principios de **Clean Code** y **Clean Architecture**, con un enfoque en la experiencia de usuario y la accesibilidad web.

La aplicación está desarrollada como trabajo práctico para la materia **Desarrollo Web**, donde se aplican conceptos de programación frontend modernos, gestión de estado en React, y diseño responsivo con Tailwind CSS.

---

## ✨ Características Principales

### 🎯 Funcionalidades Implementadas

- **Formulario Modular**: Cada campo de entrada es un componente independiente reutilizable
- **Validación de Datos**: Validación en tiempo de envío con mensajes de error personalizados
- **Teléfono Nacional**: Restricción de entrada a números ecuatorianos (10 dígitos, comenzando con 09)
- **Pantalla de Éxito**: Feedback visual después del envío exitoso del formulario
- **Responsivo**: Diseño adaptable a dispositivos móviles, tablets y desktop
- **Animaciones Sutiles**: Efectos de elevación y glow en interacciones
- **Semántica HTML**: Uso correcto de etiquetas semánticas para mejorar accesibilidad
- **Accesibilidad Web**: Labels asociados, atributos `aria-invalid`, mensajes de error con `role="alert"`

### 🎨 Diseño Visual

- Paleta de colores **cálida y boutique**: tonos ámbar, naranjas y beige
- Degradados sutiles en fondos y tarjetas para mayor profundidad
- Botón principal con gradiente naranja llamativo
- Inputs con fondo blanco estándar y bordes neutros
- Animaciones fluidas con transiciones CSS
- Tipografía refinada con anti-aliasing

---

## 🏗️ Estructura del Proyecto

```
formulario-react/
├── src/
│   ├── components/
│   │   └── form/
│   │       ├── Formulario.jsx          # Componente principal del formulario
│   │       ├── SuccessScreen.jsx       # Pantalla de confirmación de envío
│   │       └── inputs/
│   │           ├── NombreInput.jsx     # Campo: nombre completo
│   │           ├── EmailInput.jsx      # Campo: correo electrónico
│   │           ├── TelefonoInput.jsx   # Campo: teléfono (validado para Ecuador)
│   │           └── MensajeInput.jsx    # Campo: mensaje/detalles
│   ├── App.jsx                         # Componente raíz
│   ├── App.css                         # Estilos globales y animaciones personalizadas
│   ├── index.css                       # Importación de Tailwind CSS
│   └── main.jsx                        # Punto de entrada de la aplicación
├── package.json                        # Dependencias y scripts
├── vite.config.js                      # Configuración de Vite
├── index.html                          # Plantilla HTML
└── README.md                           # Este archivo
```

---

## 🛠️ Tecnologías Utilizadas

### Frontend Framework
- **React 19.2.6**: Librería para construir interfaces de usuario con componentes

### Estilos
- **Tailwind CSS 4.3.0**: Framework CSS de utilidades para diseño responsivo
- **Tailwind CSS Vite 4.3.0**: Plugin de Tailwind para Vite

### Build & Dev
- **Vite 8.0.12**: Herramienta de construcción rápida y moderna
- **Vite React Plugin 6.0.1**: Plugin oficial de React para Vite

### Linting
- **ESLint 10.3.0**: Herramienta de análisis estático de código
- **ESLint Plugin React Hooks 7.1.1**: Reglas de ESLint para React Hooks

---

## 📦 Instalación y Configuración

### Requisitos Previos
- Node.js (versión 16 o superior)
- npm (gestor de paquetes)

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/MelanieGarciaO/DW-Formulario-S7.git
   cd formulario-react
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en `http://localhost:5173`

4. **Construir para producción**
   ```bash
   npm run build
   ```

5. **Vista previa de producción**
   ```bash
   npm run preview
   ```

---

## 🎮 Uso de la Aplicación

### Flujo de Usuario

1. **Rellenar el Formulario**
   - El usuario completa los cuatro campos obligatorios:
     - **Nombre Completo**: Acepta texto libre
     - **Correo Electrónico**: Validado como formato de email
     - **Teléfono de Contacto**: Restringido a 10 dígitos comenzando con 09 (Ecuador)
     - **Mensaje/Detalles**: Área de texto para describir necesidades

2. **Interacción Visual**
   - Los inputs se elevan sutilmente al pasar el mouse
   - Al hacer foco, los campos se elevan más y muestran un glow ámbar
   - El cursor parpadeante aparece solo en campos editables

3. **Validación**
   - Al pulsar "Enviar solicitud", se validan todos los campos
   - Si hay errores (ej: teléfono sin 10 dígitos), se muestra mensaje de error y el campo se resalta en rojo
   - El formulario impide el envío si algún campo es inválido

4. **Confirmación de Envío**
   - Tras envío exitoso, aparece una pantalla de confirmación personalizada
   - Muestra el nombre del usuario en la confirmación
   - Botón para enviar otro mensaje regresa al formulario

---

## 🧩 Componentes Desarrollados

### `Formulario.jsx`
**Propósito**: Componente principal que gestiona el estado del formulario y la lógica de validación.

**Funcionalidades**:
- Gestiona el estado de los campos con `useState`
- Valida el teléfono en `handleSubmit`: exactamente 10 dígitos y comienza con 09
- Maneja errores y su limpieza al editar
- Renderiza condicionalmente entre formulario y pantalla de éxito

```jsx
const [formValues, setFormValues] = useState({
  nombre: '', email: '', telefono: '', mensaje: ''
})
const [errors, setErrors] = useState({ telefono: '' })
```

---

### Componentes de Input (`inputs/`)

Cada input es un componente independiente que encapsula su propia lógica, estilos y validación visual.

#### `NombreInput.jsx`
- Campo de texto para nombre completo
- Label semántico con `htmlFor`
- Estilos boutique con borde ámbar suave

#### `EmailInput.jsx`
- Campo de email con `type="email"`
- Validación HTML5 nativa como respaldo
- Placeholder descriptivo

#### `TelefonoInput.jsx` ⭐
- **Funcionalidad especial**: Saneamiento de entrada en tiempo real
- Elimina automáticamente caracteres no numéricos
- Limita la entrada a exactamente 10 dígitos
- Recibe prop `error` para mostrar mensajes de validación
- Cambia borde y fondo rojo si hay error
- Mensaje de error accesible con `role="alert"`

```jsx
const handleLocalChange = (e) => {
  const digits = (e.target.value || '').replace(/\D/g, '')
  const limited = digits.slice(0, 10)
  onChange({ target: { name: e.target.name, value: limited } })
}
```

#### `MensajeInput.jsx`
- Área de texto (`textarea`) con 5 filas por defecto
- No redimensionable (`resize-none`)
- Mismos estilos que otros inputs para consistencia

---

### `SuccessScreen.jsx`
**Propósito**: Pantalla de confirmación tras envío exitoso.

**Características**:
- Muestra personalización con el nombre del usuario
- Mensaje de confirmación cálido y boutique
- Botón para volver al formulario
- Mismo diseño visual que el formulario para coherencia

---

## 🎨 Sistema de Estilos

### `App.css` - Estilos Globales

#### Variables de Paleta
```css
:root {
  --bg-ivory: #fff4e6;
  --accent-amber: #f97316;
  --accent-dark: #8a4b12;
  --card-shadow: 0 30px 90px -55px rgba(122,73,11,0.28);
}
```

#### Animaciones
- **fade-in**: Animación de entrada del encabezado
- **Input hover**: Elevación de 2px con transición suave
- **Input focus**: Elevación de 4px + glow ámbar

#### Clases de Utilidad
- `.btn-amber`: Botones con gradiente naranja
- `.input-amber`: Inputs con borde y estilos de validación
- `.coffee-badge`: Insignia boutique con ícono

### `index.css`
Importa Tailwind CSS que proporciona:
- Sistema de grid responsivo
- Utilidades de spacing, tipografía y colores
- Breakpoints para mobile-first design

---

## ✅ Validaciones Implementadas

### Teléfono (Ecuador)
1. **Saneamiento en tiempo real**: Solo acepta dígitos (0-9)
2. **Límite de caracteres**: Máximo 10 dígitos
3. **Formato requerido**: Exactamente 10 dígitos
4. **Patrón nacional**: Debe comenzar con 09 (móviles)

**Mensajes de error personalizados**:
- "El teléfono debe tener exactamente 10 dígitos"
- "El teléfono debe comenzar con 09 (número móvil en Ecuador)"

### Otros Campos
- Todos los campos son obligatorios (`required`)
- Email se valida con `type="email"` de HTML5

---

## 🌐 Semántica HTML y Accesibilidad

El proyecto implementa mejores prácticas de accesibilidad:

```html
<!-- Labels asociados a inputs -->
<label htmlFor="telefono">Teléfono de contacto</label>
<input id="telefono" name="telefono" />

<!-- Validación accesible -->
<input aria-invalid={error ? 'true' : 'false'} />
<p role="alert">{error}</p>

<!-- Elementos semánticos -->
<section>          <!-- Sección principal -->
  <article>        <!-- Contenedor de contenido -->
    <header>       <!-- Encabezado -->
    <form>         <!-- Formulario -->
      <label>      <!-- Etiquetas descriptivas -->
```

---

## 💻 Scripts Disponibles

En el archivo `package.json` están definidos los siguientes scripts:

| Script | Comando | Descripción |
|--------|---------|-------------|
| **dev** | `npm run dev` | Inicia servidor de desarrollo con Vite |
| **build** | `npm run build` | Construye la aplicación para producción |
| **preview** | `npm run preview` | Vista previa local de la build |
| **lint** | `npm run lint` | Ejecuta ESLint para verificar calidad de código |

---

## 📱 Diseño Responsivo

El proyecto está optimizado para múltiples dispositivos:

- **Mobile** (< 640px): Layout de una columna, inputs y botón apilados
- **Tablet** (640px - 1024px): Layout adaptado con mejor espaciado
- **Desktop** (> 1024px): Layout óptimo con máximo ancho de 4xl (56rem)

---

## 🔄 Flujo de Datos (Data Flow)

```
Formulario (estado central)
├── handleChange → actualiza formValues
├── handleSubmit → valida y envía
├── handleReset → limpia y regresa al formulario
│
├── NombreInput (prop: value, onChange, error)
├── EmailInput (prop: value, onChange, error)
├── TelefonoInput (prop: value, onChange, error) ← Saneamiento local
├── MensajeInput (prop: value, onChange, error)
│
└── SuccessScreen (condicional, prop: nombre, onReset)
```

---

## 🚀 Mejoras Futuras Sugeridas

- [ ] Integración con backend para guardar datos en base de datos
- [ ] Envío de email de confirmación al usuario
- [ ] Sistema de dos factores o verificación de email
- [ ] Más campos opcionales (empresa, presupuesto, etc.)
- [ ] Chatbot para responder preguntas comunes
- [ ] Integración con calendario para agendar consultas
- [ ] Sistema de rating post-consulta
- [ ] Análisis de datos con analytics

---

## 👤 Información del Proyecto

**Materia**: Desarrollo Web  
**Semestre**: 7 (S7)  
**Autor**: Melanie García O.  
**Repositorio**: [DW-Formulario-S7](https://github.com/MelanieGarciaO/DW-Formulario-S7)  
**Rama Principal**: main

---

## 📄 Licencia

Este proyecto es de código abierto bajo fines educativos.

---

## 📞 Contacto y Soporte

Para preguntas sobre la implementación, estructura o mejoras del proyecto, contacta al desarrollador a través del repositorio de GitHub.

---

## 📚 Referencias y Recursos

- [Documentación oficial de React](https://react.dev)
- [Documentación oficial de Tailwind CSS](https://tailwindcss.com)
- [Vite - Guía oficial](https://vitejs.dev)
- [Web Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Web Docs - HTML Semántico](https://developer.mozilla.org/es/docs/Glossary/Semantics)

---

**Última actualización**: 22 de mayo de 2026

# Editorial Ab Initio — E-Commerce de Libros Jurídicos

Aplicación web de e-comercio electrónico desarrollada con **React** y **Firebase**, orientada a la venta de códigos comentados, constituciones, doctrina y jurisprudencia para estudiantes y profesionales del derecho.

---

## Funcionalidades principales

- **Catálogo dinámico y filtrado por categorías:** Visualización de ejemplares almacenados en Cloud Firestore con navegación por categorías (*Códigos*, *Constituciones*, *Doctrina* y *Jurisprudencia*) y sección de ofertas destacadas en portada.
- **Búsqueda en tiempo real y paginación:** Filtrado instantáneo por título, autor, categoría o descripción desde la barra de navegación, acompañado de un paginador responsivo para recorrer el catálogo.
- **Detalle de producto y control de stock:** Ficha individual con descripción, precio, cálculo de descuentos, disponibilidad en tiempo real y bloqueo automático cuando un ejemplar se encuentra sin stock.
- **Carrito de compras y cupones:** Gestión de cantidades, subtotal, envío sin cargo en compras seleccionadas y validación de cupones de descuento almacenados en Firestore.
- **Autenticación y control de acceso por roles:** Registro e inicio de sesión con Firebase Authentication y protección de rutas administrativas mediante `ProtectedRoute`.
- **Panel de gestión (`/gestion`):** Interfaz exclusiva para usuarios con rol `admin` que permite crear, editar y eliminar libros del catálogo (CRUD completo), así como administrar cupones de descuento.
- **Diseño responsivo y SEO dinámico:** Adaptación a dispositivos móviles, tablets y escritorio, junto con actualización dinámica de metadatos (`<title>` y `<meta name="description">`) en cada vista.

---

## Tecnologías utilizadas

- **React 19** + **Vite**
- **React Router DOM** (navegación SPA y rutas dinámicas/protegidas)
- **Firebase** (Authentication y Cloud Firestore)
- **React-Bootstrap** y **Bootstrap 5** (grilla responsiva, barra de navegación y paginación)
- **Styled-Components** (estilizado modular de componentes)
- **React Icons** (iconografía de interfaz)
- **React Helmet Async** (gestión dinámica de etiquetas SEO)

---

## Instalación y ejecución en entorno local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/melisa-latorre/entregafinal-react-editorial.git
   cd entregafinal-react-editorial
   ```

   

2. **Instalar las dependencias:**
   ```bash
   npm install
   ```

3. **Configurar Firebase:**
   Asegurate de contar con las credenciales de tu proyecto de Firebase (Authentication con proveedor *Correo electrónico/Contraseña* habilitado y Cloud Firestore con las colecciones `productos`, `usuarios` y `cupones`) configuradas en `src/firebase/config.js` (o mediante variables de entorno `.env` según corresponda).

4. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Luego abrí en el navegador la dirección local indicada por Vite (habitualmente `http://localhost:5173`).

5. **Generar la versión optimizada para producción:**
   ```bash
   npm run build
   ```

---

## Estructura del proyecto

```text
public/
└── _redirects                 # Regla de redirección SPA para Netlify
src/
├── componentes/
│   ├── accesoDenegado/        # Vista para intentos de acceso sin permisos
│   ├── carrito/               # Vista del carrito y aplicación de cupones
│   ├── contacto/              # Formulario de contacto
│   ├── gestion/               # Panel CRUD de productos y cupones (admin)
│   ├── layout/                # Menú de navegación responsivo, footer y layout general
│   ├── login/                 # Inicio de sesión
│   ├── nosotros/              # Información institucional de la editorial
│   ├── productos/             # Catálogo, tarjetas con styled-components y detalle
│   ├── protectedRoute/        # Guarda de rutas por autenticación y rol
│   ├── registro/              # Registro de nuevos usuarios
│   └── spinner/               # Indicador visual de carga
├── context/
│   ├── AuthContext.jsx        # Estado global de sesión y rol de usuario
│   └── CartContext.jsx        # Estado global del carrito y término de búsqueda
├── firebase/
│   └── config.js              # Inicialización de Firebase Auth y Firestore
├── services/
│   └── productosService.js    # Operaciones CRUD contra Cloud Firestore
├── App.jsx                    # Definición de rutas y vista de inicio
└── main.jsx                   # Punto de entrada con HelmetProvider y AuthProvider
```

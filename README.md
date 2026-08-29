# 💻 Adrián Beneroso — Full Stack Developer Portfolio

Portfolio personal desarrollado con **React + Vite** para mostrar mis conocimientos, tecnologías y proyectos de desarrollo web.

La aplicación está conectada a una **API REST desarrollada con Spring Boot**, desde la que obtiene y gestiona los proyectos y tecnologías mostrados en el portfolio.

El objetivo del proyecto es aplicar en una aplicación real los conocimientos adquiridos en desarrollo **frontend y backend**, creando una base sobre la que continuar desarrollando proyectos full stack más completos.

---

## 🚀 Demo

🌐 **Portfolio:** Próximamente

🔗 **Repositorio frontend:**
https://github.com/AdrianBene/frontend-portfolio

---

## 📋 Características

### 🌐 Portfolio público

* Página principal con presentación personal.
* Información sobre el perfil como desarrollador.
* Visualización de proyectos.
* Página individual para cada proyecto.
* Listado de tecnologías utilizadas.
* Información sobre conocimientos y experiencia.
* Página de contacto.
* Descarga del CV.
* Diseño responsive.

### 📂 Gestión de proyectos

Los proyectos se obtienen dinámicamente desde la API REST.

Cada proyecto puede contener:

* Nombre.
* Descripción.
* Estado.
* Tecnologías utilizadas.
* Imágenes.
* Enlace al repositorio de GitHub.
* Enlace a la página web del proyecto.

Los proyectos se muestran mediante tarjetas y disponen de una página de detalle independiente.

### 🛠️ Gestión de tecnologías

Las tecnologías se obtienen desde el backend y se organizan por categorías:

* Frontend
* Backend
* Bases de datos
* Herramientas
* Despliegue

Cada tecnología puede incluir:

* Nombre.
* Categoría.
* Icono.

### ⚙️ Dashboard

El proyecto incluye un dashboard para administrar el contenido del portfolio.

#### Proyectos

* Crear proyectos.
* Consultar proyectos.
* Modificar proyectos.
* Eliminar proyectos.
* Asociar tecnologías.
* Añadir imágenes.
* Eliminar imágenes existentes.
* Añadir nuevas imágenes durante una modificación.

#### Tecnologías

* Crear tecnologías.
* Consultar tecnologías.
* Modificar tecnologías.
* Eliminar tecnologías.
* Añadir o modificar iconos.

### 📧 Formulario de contacto

La página de contacto utiliza **EmailJS** para enviar los mensajes directamente desde el frontend.

El formulario permite introducir:

* Nombre.
* Email.
* Asunto.
* Mensaje.

---

## 🧩 Tecnologías utilizadas

### Frontend

* **React 19**
* **Vite**
* **JavaScript**
* **Tailwind CSS**
* **React Router**
* **Lucide React**

### Integraciones

* **EmailJS** — envío del formulario de contacto.
* **REST API** — comunicación con el backend.

### Herramientas

* ESLint
* Git
* GitHub

---

## 🏗️ Arquitectura

El frontend está organizado separando páginas, componentes, rutas y recursos estáticos.

```text
src/
│
├── assets/
│
├── components/
│   ├── Navbar
│   └── Footer
│
├── pages/
│   ├── Home.jsx
│   ├── Project.jsx
│   ├── DetailProyect.jsx
│   ├── Technologies.jsx
│   ├── AboutMe.jsx
│   ├── Contact.jsx
│   └── Dashboard.jsx
│
├── routes/
│   └── AppRoutes.jsx
│
├── App.jsx
└── main.jsx
```

El sistema de routing utiliza **React Router**, incluyendo las páginas principales del portfolio, el detalle dinámico de proyectos y el dashboard.

---

## 🔌 Comunicación con el backend

El frontend consume una API REST desarrollada con **Spring Boot**.

La comunicación se realiza mediante `fetch()` utilizando diferentes métodos HTTP:

```text
GET     → Obtener proyectos y tecnologías
POST    → Crear proyectos y tecnologías
PUT     → Modificar proyectos y tecnologías
DELETE  → Eliminar proyectos y tecnologías
```

### Endpoints principales

```text
GET /api/projects
GET /api/technologies

POST /api/projects
POST /api/technologies

PUT /api/projects/{id}
PUT /api/technologies/{id}

DELETE /api/projects/{id}
DELETE /api/technologies/{id}
```

El frontend utiliza los datos proporcionados por la API para construir dinámicamente las diferentes páginas del portfolio.

---

## 🖼️ Gestión de imágenes

Los proyectos pueden contener varias imágenes.

Para gestionar las imágenes se utiliza `FormData`, permitiendo enviar conjuntamente:

* Datos del proyecto en formato JSON.
* Nuevas imágenes.
* Imágenes que deben eliminarse.

### Flujo

```text
React
  │
  ├── Datos del proyecto
  │
  ├── Nuevas imágenes
  │
  └── Imágenes eliminadas
          │
          ▼
      FormData
          │
          ▼
    Spring Boot API
```

Esto permite actualizar un proyecto sin tener que volver a subir todas sus imágenes.

---

## 🧭 Navegación

La aplicación utiliza rutas dinámicas para acceder al detalle de cada proyecto.

Ejemplo:

```text
/projects/1
/projects/2
/projects/3
```

La ruta:

```text
/projects/:id
```

permite obtener el identificador del proyecto y mostrar su información correspondiente.

---

## 📄 Páginas principales

### 🏠 Home

Página principal del portfolio con:

* Presentación personal.
* Rol profesional.
* Tecnologías principales.
* Acceso a proyectos.
* Descarga del CV.
* Presentación visual mediante un bloque de código interactivo.

### 📂 Proyectos

Muestra los proyectos obtenidos desde la API mediante tarjetas responsive.

Cada tarjeta incluye:

* Imagen principal.
* Nombre.
* Descripción.
* Tecnologías.
* Acceso al detalle.
* Enlace a GitHub.

### 🔎 Detalle del proyecto

Página dinámica para consultar la información completa de cada proyecto.

### 🛠️ Tecnologías

Las tecnologías se obtienen desde la API y se distribuyen en diferentes categorías:

```text
Frontend
Backend
Base de datos
Herramientas
Despliegue
```

### 👤 Sobre mí

Página con información personal y profesional.

### 📧 Contacto

Formulario de contacto integrado con EmailJS.

### ⚙️ Dashboard

Panel utilizado para administrar proyectos y tecnologías mediante operaciones CRUD.

---

## ⚙️ Instalación

### Requisitos

Antes de ejecutar el proyecto necesitas tener instalado:

* Node.js
* npm
* Git

También necesitarás tener disponible el backend Spring Boot si quieres utilizar las funcionalidades que dependen de la API.

### 1. Clonar el repositorio

```bash
git clone https://github.com/AdrianBene/frontend-portfolio.git
```

Entrar en el proyecto:

```bash
cd frontend-portfolio
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crear un archivo:

```text
.env
```

con las variables necesarias para EmailJS:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

> No subas el archivo `.env` al repositorio. Utiliza un `.env.example` para compartir la estructura de las variables necesarias.

### 4. Ejecutar en desarrollo

```bash
npm run dev
```

Vite iniciará el servidor de desarrollo.

---

## 🏭 Build de producción

Para generar la versión optimizada para producción:

```bash
npm run build
```

Para comprobar localmente la build:

```bash
npm run preview
```

Para ejecutar ESLint:

```bash
npm run lint
```

---

## 🔄 Flujo de funcionamiento

La aplicación sigue principalmente este flujo:

```text
                 ┌───────────────────┐
                 │      Usuario      │
                 └─────────┬─────────┘
                           │
                           ▼
                 ┌───────────────────┐
                 │   React + Vite    │
                 └─────────┬─────────┘
                           │
                     HTTP / REST
                           │
                           ▼
                 ┌───────────────────┐
                 │   Spring Boot     │
                 │      API REST     │
                 └─────────┬─────────┘
                           │
                           ▼
                 ┌───────────────────┐
                 │       MySQL       │
                 └───────────────────┘
```

### Administración

```text
Dashboard
    │
    ├── Proyectos
    │     ├── Crear
    │     ├── Consultar
    │     ├── Modificar
    │     └── Eliminar
    │
    └── Tecnologías
          ├── Crear
          ├── Consultar
          ├── Modificar
          └── Eliminar
```

---

## 🎯 Objetivos del proyecto

Este proyecto ha servido para poner en práctica conceptos de desarrollo full stack:

* Desarrollo de interfaces con React.
* Componentización.
* Gestión de estado con React Hooks.
* Routing.
* Consumo de APIs REST.
* Operaciones CRUD.
* Comunicación entre frontend y backend.
* Envío de información mediante JSON.
* Envío de archivos mediante `multipart/form-data`.
* Gestión de imágenes.
* Formularios controlados.
* Integración con servicios externos.
* Diseño responsive.
* Organización de un proyecto frontend.

El objetivo principal no es únicamente mostrar información personal, sino utilizar el portfolio como **proyecto de aprendizaje y base para desarrollar aplicaciones web más completas y orientadas a casos de uso reales**.

---

## 🔮 Próximas mejoras

* [ ] Desplegar frontend y backend.
* [ ] Configurar variables de entorno para diferentes entornos.
* [ ] Mejorar el manejo de errores y estados de carga.
* [ ] Refactorizar partes del dashboard en componentes más pequeños.
* [ ] Centralizar las llamadas a la API en servicios.
* [ ] Añadir tests.
* [ ] Mejorar accesibilidad.
* [ ] Optimizar imágenes.
* [ ] Mejorar la experiencia del dashboard.
* [ ] Incorporar autenticación y autorización para proteger el panel administrativo.

---

## 👨‍💻 Autor

**Adrián Beneroso**

Full Stack Developer en formación.

Interesado en el desarrollo de aplicaciones web modernas utilizando tecnologías de frontend y backend.

### Tecnologías principales

```text
JavaScript
React
Vite
Tailwind CSS
Java
Spring Boot
Spring Data JPA
MySQL
Git
GitHub
```

---

## 📜 Licencia

Este proyecto ha sido desarrollado como portfolio personal y proyecto de aprendizaje.

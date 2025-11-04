# Sistema de Gestión de Biblioteca
## Library Management System

**Versión / Version:** 1.0  
**Institución / Institution:** IberoAmericana  
**Integrantes / Members:** Jesús Herazo Moreno – Tatiana Cabrera  
**Programa / Program:** Ingeniería de Software  
**Ciudad y año / City and year:** Medellín – 2025

---

## 📋 Descripción / Description

Sistema web para la gestión integral de recursos bibliográficos en instituciones educativas. Permite gestionar catálogo de libros, registrar préstamos, procesar devoluciones y generar reportes estadísticos.

Web system for comprehensive management of bibliographic resources in educational institutions. Allows managing book catalog, registering loans, processing returns and generating statistical reports.

---

## 🏗️ Arquitectura del Sistema / System Architecture

### Arquitectura MVC (Model-View-Controller)

El sistema está implementado siguiendo el patrón arquitectónico MVC para garantizar separación de responsabilidades y mantenibilidad del código.

The system is implemented following the MVC architectural pattern to ensure separation of concerns and code maintainability.

```
SistemaBiblioteca/
│
├── index.html              # Página de inicio / Home page
├── login.html               # Página de login / Login page
├── menu.html                # Menú principal / Main menu
├── libros.html              # Gestión de libros / Book management
├── prestamos.html           # Registro de préstamos / Loan registration
├── devoluciones.html        # Procesamiento de devoluciones / Return processing
├── reportes.html            # Reportes y estadísticas / Reports and statistics
│
├── css/
│   └── estilos.css         # Estilos globales / Global styles
│
└── js/
    ├── core/               # Componentes centrales / Core components
    │   ├── Config.js       # Configuración del sistema / System configuration
    │   └── DatabaseManager.js  # Singleton para gestión de datos / Singleton for data management
    │
    ├── models/             # Modelos de datos / Data models
    │   ├── Libro.js        # Modelo Libro / Book model
    │   ├── Prestamo.js     # Modelo Préstamo / Loan model
    │   └── Usuario.js      # Modelo Usuario / User model
    │
    ├── dao/                # Data Access Objects
    │   ├── LibroDAO.js     # DAO para libros / Book DAO
    │   ├── PrestamoDAO.js  # DAO para préstamos / Loan DAO
    │   └── UsuarioDAO.js   # DAO para usuarios / User DAO
    │
    ├── views/              # Vistas / Views
    │   ├── LibroView.js    # Vista de libros / Book view
    │   ├── PrestamoView.js # Vista de préstamos / Loan view
    │   ├── DevolucionView.js  # Vista de devoluciones / Return view
    │   └── ReporteView.js  # Vista de reportes / Report view
    │
    ├── controllers/        # Controladores / Controllers
    │   ├── LibroController.js      # Controlador de libros / Book controller
    │   ├── PrestamoController.js   # Controlador de préstamos / Loan controller
    │   ├── DevolucionController.js # Controlador de devoluciones / Return controller
    │   └── ReporteController.js    # Controlador de reportes / Report controller
    │
    ├── main.js             # Punto de entrada principal / Main entry point
    └── datos.js            # Datos de ejemplo / Example data (compatibilidad / compatibility)
```

---

## 🎯 Patrones de Diseño Aplicados / Applied Design Patterns

### 1. Singleton (DatabaseManager)

**Ubicación / Location:** `js/core/DatabaseManager.js`

**Justificación / Justification:**
- Garantiza una única instancia para gestionar el acceso a localStorage
- Evita múltiples conexiones y mantiene la consistencia de datos
- Optimiza el uso de recursos del navegador

- Ensures a single instance to manage localStorage access
- Prevents multiple connections and maintains data consistency
- Optimizes browser resource usage

**Implementación / Implementation:**
```javascript
class DatabaseManager {
    static instance = null;
    
    static getInstance() {
        if (!DatabaseManager.instance) {
            DatabaseManager.instance = new DatabaseManager();
        }
        return DatabaseManager.instance;
    }
}
```

### 2. DAO (Data Access Object)

**Ubicación / Location:** `js/dao/`

**Justificación / Justification:**
- Separa la lógica de acceso a datos de la lógica de negocio
- Facilita el cambio de fuente de datos (localStorage → API → Base de datos)
- Permite reutilización y mantenimiento más sencillo

- Separates data access logic from business logic
- Facilitates changing data source (localStorage → API → Database)
- Allows reuse and easier maintenance

**Implementación / Implementation:**
```javascript
class LibroDAO {
    constructor(dbManager) {
        this.dbManager = dbManager;
    }
    
    getAll() { /* ... */ }
    create(libro) { /* ... */ }
    update(id, libro) { /* ... */ }
    delete(id) { /* ... */ }
}
```

### 3. MVC (Model-View-Controller)

**Justificación / Justification:**
- **Model:** Representa los datos y lógica de negocio
- **View:** Maneja la presentación y la interacción con el usuario
- **Controller:** Coordina entre Model y View, maneja la lógica de aplicación

- **Model:** Represents data and business logic
- **View:** Handles presentation and user interaction
- **Controller:** Coordinates between Model and View, handles application logic

**Flujo de datos / Data flow:**
```
Usuario → View → Controller → DAO → DatabaseManager → localStorage
Usuario ← View ← Controller ← DAO ← DatabaseManager ← localStorage
```

---

## 📊 Casos de Uso Implementados / Implemented Use Cases

| Actor | Caso de Uso | Archivos Relacionados | Estado |
|-------|-------------|----------------------|--------|
| Estudiante | Consultar catálogo | `libros.html`, `LibroController.js`, `LibroView.js` | ✅ |
| Bibliotecario | Registrar préstamo | `prestamos.html`, `PrestamoController.js`, `PrestamoView.js` | ✅ |
| Bibliotecario | Registrar devolución | `devoluciones.html`, `DevolucionController.js`, `DevolucionView.js` | ✅ |
| Administrador | Generar reportes | `reportes.html`, `ReporteController.js`, `ReporteView.js` | ✅ |

---

## 🚀 Instalación y Uso / Installation and Usage

### Requisitos / Requirements
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- No requiere servidor web (funciona abriendo archivos HTML directamente)

- Modern web browser (Chrome, Firefox, Edge, Safari)
- No web server required (works by opening HTML files directly)

### Instalación / Installation

1. **Clonar o descargar el repositorio / Clone or download repository:**
   ```bash
   git clone https://github.com/jesuaJM/Sistema-Gestion-Biblioteca.git
   cd Sistema-Gestion-Biblioteca
   ```

2. **Abrir en el navegador / Open in browser:**
   - Abrir `index.html` directamente en el navegador
   - O usar un servidor local (opcional):
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js (con http-server)
     npx http-server
     ```

3. **Credenciales de prueba / Test credentials:**
   - Usuario / Username: `admin`
   - Contraseña / Password: `1234`

### Uso / Usage

1. Iniciar sesión con las credenciales de prueba
2. Navegar por el menú principal
3. Gestionar libros, préstamos, devoluciones y reportes

1. Login with test credentials
2. Navigate through main menu
3. Manage books, loans, returns and reports

---

## 💾 Almacenamiento de Datos / Data Storage

El sistema utiliza **localStorage** del navegador para simular una base de datos. Los datos persisten entre sesiones del navegador.

The system uses browser's **localStorage** to simulate a database. Data persists between browser sessions.

### Estructura de Datos / Data Structure

**Libros / Books:**
```javascript
{
    id: number,
    titulo: string,
    autor: string,
    isbn: string,
    disponible: boolean
}
```

**Préstamos / Loans:**
```javascript
{
    id: number,
    libroId: number,
    usuario: string,
    fechaPrestamo: string (ISO),
    fechaEsperada: string (ISO),
    fechaDevolucion: string (ISO) | null,
    activo: boolean
}
```

---

## 🔧 Tecnologías Utilizadas / Technologies Used

- **HTML5** - Estructura de páginas
- **CSS3** - Estilos y diseño responsive
- **JavaScript (ES6+)** - Lógica de aplicación
- **localStorage API** - Almacenamiento local

---

## 📝 Modelo de Base de Datos / Database Model

### Entidades / Entities

**Usuarios:**
- id_usuario (PK)
- nombre
- correo
- rol (estudiante, bibliotecario, administrador)
- contraseña

**Libros:**
- id_libro (PK)
- titulo
- autor
- isbn
- disponibilidad (boolean)

**Prestamos:**
- id_prestamo (PK)
- id_usuario (FK)
- id_libro (FK)
- fecha_inicio
- fecha_fin
- estado (activo/inactivo)

**Reportes:**
- id_reporte (PK)
- tipo
- fecha
- descripcion

### Relaciones / Relationships

- Un usuario puede tener varios préstamos (1:N)
- Un libro puede estar en cero o un préstamo activo (1:0..1)
- Un préstamo pertenece a un usuario y un libro (N:1, N:1)

---

## 🧪 Pruebas de Usabilidad / Usability Testing

El sistema ha sido diseñado siguiendo principios de usabilidad y está listo para pruebas con usuarios finales.

The system has been designed following usability principles and is ready for testing with end users.

### Tareas de Prueba / Test Tasks

1. Iniciar sesión
2. Buscar un libro
3. Registrar un préstamo
4. Registrar una devolución
5. Generar un reporte

---

## 📚 Referencias / References

- **Arquitectura MVC:** Patrón arquitectónico estándar para aplicaciones web
- **Patrón Singleton:** Design Patterns: Elements of Reusable Object-Oriented Software (Gang of Four)
- **Patrón DAO:** Java Data Access Object Pattern
- **localStorage API:** MDN Web Docs

---

## 👥 Contribuidores / Contributors

- Jesús Herazo Moreno
- Tatiana Cabrera

---

## 📄 Licencia / License

Este proyecto es parte de un trabajo académico para la IberoAmericana.

This project is part of an academic work for IberoAmericana.

---

## 🔗 Enlaces / Links

- **Repositorio GitHub:** https://github.com/jesuaJM/Sistema-Gestion-Biblioteca
- **Prototipo Figma:** (Enlace a agregar / Link to add)
- **Pruebas Maze:** (Enlace a agregar / Link to add)

---

## 📞 Contacto / Contact

Para más información sobre el proyecto, contactar a los integrantes del equipo.

For more information about the project, contact the team members.

---

**Última actualización / Last update:** Enero 2025


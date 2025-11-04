# Documentación de Arquitectura y Patrones
## Architecture and Patterns Documentation

---

## 📐 Arquitectura del Sistema / System Architecture

### Modelo Vista Controlador (MVC)

El sistema implementa el patrón arquitectónico MVC para garantizar:

The system implements the MVC architectural pattern to ensure:

- **Separación de responsabilidades / Separation of concerns**
- **Mantenibilidad del código / Code maintainability**
- **Escalabilidad / Scalability**
- **Reutilización de componentes / Component reusability**

#### Componentes MVC:

**1. Model (Modelo)**
- Ubicación: `js/models/`
- Responsabilidad: Representar datos y lógica de negocio
- Archivos:
  - `Libro.js` - Entidad libro con validación
  - `Prestamo.js` - Entidad préstamo con validación
  - `Usuario.js` - Entidad usuario con validación

- Location: `js/models/`
- Responsibility: Represent data and business logic
- Files:
  - `Libro.js` - Book entity with validation
  - `Prestamo.js` - Loan entity with validation
  - `Usuario.js` - User entity with validation

**2. View (Vista)**
- Ubicación: `js/views/`
- Responsabilidad: Manejar presentación e interacción con usuario
- Archivos:
  - `LibroView.js` - Renderizado de libros
  - `PrestamoView.js` - Renderizado de préstamos
  - `DevolucionView.js` - Renderizado de devoluciones
  - `ReporteView.js` - Renderizado de reportes

- Location: `js/views/`
- Responsibility: Handle presentation and user interaction
- Files:
  - `LibroView.js` - Book rendering
  - `PrestamoView.js` - Loan rendering
  - `DevolucionView.js` - Return rendering
  - `ReporteView.js` - Report rendering

**3. Controller (Controlador)**
- Ubicación: `js/controllers/`
- Responsabilidad: Coordinar entre Model y View, manejar lógica de aplicación
- Archivos:
  - `LibroController.js` - Lógica de gestión de libros
  - `PrestamoController.js` - Lógica de préstamos
  - `DevolucionController.js` - Lógica de devoluciones
  - `ReporteController.js` - Lógica de reportes

- Location: `js/controllers/`
- Responsibility: Coordinate between Model and View, handle application logic
- Files:
  - `LibroController.js` - Book management logic
  - `PrestamoController.js` - Loan logic
  - `DevolucionController.js` - Return logic
  - `ReporteController.js` - Report logic

---

## 🎨 Patrones de Diseño Aplicados / Applied Design Patterns

### 1. Singleton (Patrón Creacional)

**Archivo / File:** `js/core/DatabaseManager.js`

**Propósito / Purpose:**
Garantizar que existe una única instancia del gestor de base de datos en toda la aplicación.

Ensure that only one instance of the database manager exists in the entire application.

**Implementación / Implementation:**
```javascript
class DatabaseManager {
    static instance = null;
    
    constructor() {
        if (DatabaseManager.instance) {
            return DatabaseManager.instance;
        }
        // Inicialización...
        DatabaseManager.instance = this;
    }
    
    static getInstance() {
        if (!DatabaseManager.instance) {
            DatabaseManager.instance = new DatabaseManager();
        }
        return DatabaseManager.instance;
    }
}
```

**Justificación / Justification:**
- Evita múltiples conexiones a localStorage
- Mantiene consistencia de datos
- Optimiza el uso de recursos
- Facilita el cambio futuro a base de datos real

- Prevents multiple connections to localStorage
- Maintains data consistency
- Optimizes resource usage
- Facilitates future change to real database

**Uso en el código / Usage in code:**
```javascript
const dbManager = DatabaseManager.getInstance();
const libroDAO = new LibroDAO(dbManager);
```

---

### 2. DAO - Data Access Object (Patrón Estructural)

**Archivos / Files:** `js/dao/LibroDAO.js`, `js/dao/PrestamoDAO.js`, `js/dao/UsuarioDAO.js`

**Propósito / Purpose:**
Abstraer y encapsular el acceso a datos, separando la lógica de negocio de la lógica de acceso a datos.

Abstract and encapsulate data access, separating business logic from data access logic.

**Estructura / Structure:**
```javascript
class LibroDAO {
    constructor(dbManager) {
        this.dbManager = dbManager;
        this.storageKey = 'libros';
    }
    
    getAll() { /* ... */ }
    getById(id) { /* ... */ }
    create(libro) { /* ... */ }
    update(id, libro) { /* ... */ }
    delete(id) { /* ... */ }
}
```

**Justificación / Justification:**
- **Separación de responsabilidades:** Los controladores no conocen detalles de almacenamiento
- **Facilidad de cambio:** Cambiar de localStorage a API o base de datos solo requiere modificar DAOs
- **Reutilización:** Los DAOs pueden ser usados por múltiples controladores
- **Testabilidad:** Fácil de probar con mocks

- **Separation of concerns:** Controllers don't know storage details
- **Easy to change:** Changing from localStorage to API or database only requires modifying DAOs
- **Reusability:** DAOs can be used by multiple controllers
- **Testability:** Easy to test with mocks

**Ventajas / Advantages:**
- Si mañana necesitamos cambiar a una API REST, solo modificamos los DAOs
- Si necesitamos cambiar a MySQL, solo modificamos los DAOs
- Los controladores permanecen sin cambios

- If tomorrow we need to change to a REST API, we only modify the DAOs
- If we need to change to MySQL, we only modify the DAOs
- Controllers remain unchanged

---

### 3. MVC - Model View Controller (Patrón Arquitectónico)

**Flujo de datos / Data flow:**

```
┌─────────┐      ┌──────────────┐      ┌──────────┐      ┌─────────┐
│  Usuario│─────▶│    View      │─────▶│Controller│─────▶│   DAO   │
│  User   │◀─────│              │◀─────│          │◀─────│         │
└─────────┘      └──────────────┘      └──────────┘      └─────────┘
                                                              │
                                                              ▼
                                                       ┌──────────────┐
                                                       │DatabaseManager│
                                                       │  (Singleton)  │
                                                       └──────────────┘
```

**Ejemplo práctico / Practical example:**

**Caso de uso: Registrar préstamo / Use case: Register loan**

1. **View (PrestamoView):** Usuario llena formulario y hace clic en "Registrar"
2. **Controller (PrestamoController):** Recibe datos del formulario, valida
3. **Model (Prestamo):** Crea instancia con validación
4. **DAO (PrestamoDAO):** Guarda en base de datos
5. **DatabaseManager:** Gestiona localStorage
6. **Controller:** Actualiza vista con resultado

1. **View (PrestamoView):** User fills form and clicks "Register"
2. **Controller (PrestamoController):** Receives form data, validates
3. **Model (Prestamo):** Creates instance with validation
4. **DAO (PrestamoDAO):** Saves to database
5. **DatabaseManager:** Manages localStorage
6. **Controller:** Updates view with result

---

## 🔗 Mapeo de Casos de Uso a Código / Use Case to Code Mapping

| Caso de Uso | Actor | Model | View | Controller | DAO |
|-------------|-------|-------|------|------------|-----|
| Consultar catálogo | Estudiante | Libro | LibroView | LibroController | LibroDAO |
| Registrar préstamo | Bibliotecario | Prestamo | PrestamoView | PrestamoController | PrestamoDAO |
| Registrar devolución | Bibliotecario | Prestamo | DevolucionView | DevolucionController | PrestamoDAO |
| Generar reportes | Administrador | - | ReporteView | ReporteController | LibroDAO, PrestamoDAO |

---

## 📦 Estructura de Carpetas y Responsabilidades / Folder Structure and Responsibilities

```
js/
├── core/              # Componentes centrales del sistema
│                     # Core system components
│   ├── Config.js     # Configuración global
│   └── DatabaseManager.js  # Singleton para datos
│
├── models/           # Entidades del dominio
│                    # Domain entities
│   ├── Libro.js     # Modelo de libro con validación
│   ├── Prestamo.js  # Modelo de préstamo con validación
│   └── Usuario.js   # Modelo de usuario con validación
│
├── dao/              # Capa de acceso a datos
│                     # Data access layer
│   ├── LibroDAO.js  # Operaciones CRUD de libros
│   ├── PrestamoDAO.js  # Operaciones CRUD de préstamos
│   └── UsuarioDAO.js   # Operaciones CRUD de usuarios
│
├── views/            # Capa de presentación
│                     # Presentation layer
│   ├── LibroView.js
│   ├── PrestamoView.js
│   ├── DevolucionView.js
│   └── ReporteView.js
│
└── controllers/      # Capa de control
                       # Control layer
    ├── LibroController.js
    ├── PrestamoController.js
    ├── DevolucionController.js
    └── ReporteController.js
```

---

## 🎯 Beneficios de la Arquitectura / Architecture Benefits

### 1. Mantenibilidad / Maintainability
- Código organizado por responsabilidades
- Fácil de entender y modificar
- Cambios localizados

- Code organized by responsibilities
- Easy to understand and modify
- Localized changes

### 2. Escalabilidad / Scalability
- Fácil agregar nuevas funcionalidades
- Estructura preparada para crecimiento
- Componentes reutilizables

- Easy to add new features
- Structure ready for growth
- Reusable components

### 3. Testabilidad / Testability
- Componentes independientes
- Fácil de hacer unit tests
- Mocks sencillos

- Independent components
- Easy to do unit tests
- Simple mocks

### 4. Flexibilidad / Flexibility
- Cambiar vista sin afectar lógica
- Cambiar almacenamiento sin afectar negocio
- Fácil migración a otras tecnologías

- Change view without affecting logic
- Change storage without affecting business
- Easy migration to other technologies

---

## 📝 Convenciones de Código / Code Conventions

### Nomenclatura / Naming:
- **Clases:** PascalCase (`LibroController`)
- **Métodos:** camelCase (`guardarLibro`)
- **Constantes:** UPPER_SNAKE_CASE (`STORAGE_KEY`)
- **Archivos:** PascalCase para clases (`Libro.js`)

### Documentación / Documentation:
- Todos los archivos tienen comentarios JSDoc
- Comentarios bilingües (español/inglés)
- Documentación de casos de uso relacionados

- All files have JSDoc comments
- Bilingual comments (Spanish/English)
- Documentation of related use cases

---

## 🔄 Flujo de Desarrollo / Development Flow

1. **Requerimiento / Requirement:** Identificar caso de uso
2. **Modelo / Model:** Crear/actualizar modelo con validación
3. **DAO / DAO:** Implementar operaciones de datos
4. **Vista / View:** Crear interfaz de usuario
5. **Controlador / Controller:** Conectar modelo, vista y DAO
6. **Pruebas / Testing:** Validar funcionalidad

---

**Última actualización / Last update:** Enero 2025


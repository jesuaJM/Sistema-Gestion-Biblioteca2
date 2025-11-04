# Sistema de Gestión de Biblioteca

**Versión:** 1.0  
**Institución:** IberoAmericana  
**Integrantes:** Jesús Herazo Moreno – Tatiana Cabrera  
**Programa:** Ingeniería de Software  
**Ciudad y año:** Medellín – 2025

---

## 📋 Descripción

Sistema web para la gestión integral de recursos bibliográficos en instituciones educativas. Permite gestionar catálogo de libros, registrar préstamos, procesar devoluciones y generar reportes estadísticos.

---

## 🏗️ Arquitectura del Sistema

### Arquitectura MVC (Model-View-Controller)

El sistema está implementado siguiendo el patrón arquitectónico MVC para garantizar separación de responsabilidades y mantenibilidad del código.

```
SistemaBiblioteca/
│
├── index.html              # Página de inicio
├── login.html               # Página de login
├── registro.html            # Página de registro
├── menu.html                # Menú principal
├── libros.html              # Gestión de libros
├── prestamos.html           # Registro de préstamos
├── devoluciones.html        # Procesamiento de devoluciones
├── reportes.html            # Reportes y estadísticas
│
├── css/
│   └── estilos.css         # Estilos globales
│
└── js/
    ├── core/               # Componentes centrales
    │   ├── Config.js       # Configuración del sistema
    │   └── DatabaseManager.js  # Singleton para gestión de datos
    │
    ├── models/             # Modelos de datos
    │   ├── Libro.js        # Modelo Libro
    │   ├── Prestamo.js     # Modelo Préstamo
    │   └── Usuario.js      # Modelo Usuario
    │
    ├── dao/                # Data Access Objects
    │   ├── LibroDAO.js     # DAO para libros
    │   ├── PrestamoDAO.js  # DAO para préstamos
    │   └── UsuarioDAO.js   # DAO para usuarios
    │
    ├── views/              # Vistas
    │   ├── LibroView.js    # Vista de libros
    │   ├── PrestamoView.js # Vista de préstamos
    │   ├── DevolucionView.js  # Vista de devoluciones
    │   └── ReporteView.js  # Vista de reportes
    │
    ├── controllers/        # Controladores
    │   ├── LibroController.js      # Controlador de libros
    │   ├── PrestamoController.js   # Controlador de préstamos
    │   ├── DevolucionController.js # Controlador de devoluciones
    │   └── ReporteController.js    # Controlador de reportes
    │
    ├── main.js             # Punto de entrada principal
    └── datos.js            # Datos de ejemplo (compatibilidad)
```

---

## 🎯 Patrones de Diseño Aplicados

### 1. Singleton (DatabaseManager)

**Ubicación:** `js/core/DatabaseManager.js`

**Justificación:**
- Garantiza una única instancia para gestionar el acceso a localStorage
- Evita múltiples conexiones y mantiene la consistencia de datos
- Optimiza el uso de recursos del navegador

**Implementación:**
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

**Ubicación:** `js/dao/`

**Justificación:**
- Separa la lógica de acceso a datos de la lógica de negocio
- Facilita el cambio de fuente de datos (localStorage → API → Base de datos)
- Permite reutilización y mantenimiento más sencillo

**Implementación:**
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

**Justificación:**
- **Model:** Representa los datos y lógica de negocio
- **View:** Maneja la presentación y la interacción con el usuario
- **Controller:** Coordina entre Model y View, maneja la lógica de aplicación

**Flujo de datos:**
```
Usuario → View → Controller → DAO → DatabaseManager → localStorage
Usuario ← View ← Controller ← DAO ← DatabaseManager ← localStorage
```

---

## 📊 Casos de Uso Implementados

| Actor | Caso de Uso | Archivos Relacionados | Estado |
|-------|-------------|----------------------|--------|
| Estudiante | Consultar catálogo | `libros.html`, `LibroController.js`, `LibroView.js` | ✅ |
| Bibliotecario | Registrar préstamo | `prestamos.html`, `PrestamoController.js`, `PrestamoView.js` | ✅ |
| Bibliotecario | Registrar devolución | `devoluciones.html`, `DevolucionController.js`, `DevolucionView.js` | ✅ |
| Administrador | Generar reportes | `reportes.html`, `ReporteController.js`, `ReporteView.js` | ✅ |

---

## 🚀 Instalación y Uso

### Requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- No requiere servidor web (funciona abriendo archivos HTML directamente)

### Instalación

1. **Clonar o descargar el repositorio:**
   ```bash
   git clone https://github.com/jesuaJM/Sistema-Gestion-Biblioteca.git
   cd Sistema-Gestion-Biblioteca
   ```

2. **Abrir en el navegador:**
   - Abrir `index.html` directamente en el navegador
   - O usar un servidor local (opcional):
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js (con http-server)
     npx http-server
     ```

3. **Credenciales de prueba:**
   - Usuario: `admin`
   - Contraseña: `1234`

### Uso

1. Iniciar sesión con las credenciales de prueba o registrarse
2. Navegar por el menú principal
3. Gestionar libros, préstamos, devoluciones y reportes

---

## 💾 Almacenamiento de Datos

El sistema utiliza **localStorage** del navegador para simular una base de datos. Los datos persisten entre sesiones del navegador.

### Estructura de Datos

**Libros:**
```javascript
{
    id: number,
    titulo: string,
    autor: string,
    isbn: string,
    disponible: boolean
}
```

**Préstamos:**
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

**Usuarios:**
```javascript
{
    id: number,
    nombre: string,
    correo: string,
    rol: string,
    contraseña: string
}
```

---

## 🔧 Tecnologías Utilizadas

- **HTML5** - Estructura de páginas
- **CSS3** - Estilos y diseño responsive
- **JavaScript (ES6+)** - Lógica de aplicación
- **localStorage API** - Almacenamiento local

---

## 📝 Modelo de Base de Datos

### Entidades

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

### Relaciones

- Un usuario puede tener varios préstamos (1:N)
- Un libro puede estar en cero o un préstamo activo (1:0..1)
- Un préstamo pertenece a un usuario y un libro (N:1, N:1)

---

## 🧪 Pruebas de Usabilidad

El sistema ha sido diseñado siguiendo principios de usabilidad y está listo para pruebas con usuarios finales.

### Tareas de Prueba

1. Iniciar sesión
2. Registrar un nuevo usuario
3. Buscar un libro
4. Registrar un préstamo
5. Registrar una devolución
6. Generar un reporte

---

## 📚 Referencias

- **Arquitectura MVC:** Patrón arquitectónico estándar para aplicaciones web
- **Patrón Singleton:** Design Patterns: Elements of Reusable Object-Oriented Software (Gang of Four)
- **Patrón DAO:** Java Data Access Object Pattern
- **localStorage API:** MDN Web Docs

---

## 👥 Contribuidores

- Jesús Herazo Moreno
- Tatiana Cabrera

---

## 📄 Licencia

Este proyecto es parte de un trabajo académico para la IberoAmericana.

---

## 🔗 Enlaces

- **Repositorio GitHub:** https://github.com/jesuaJM/Sistema-Gestion-Biblioteca
- **Prototipo Figma:** (Enlace a agregar)
- **Pruebas Maze:** (Enlace a agregar)

---

## 📞 Contacto

Para más información sobre el proyecto, contactar a los integrantes del equipo.

---

**Última actualización:** Enero 2025

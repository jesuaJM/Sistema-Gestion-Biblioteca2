/**
 * main.js - Punto de entrada principal del Sistema de Biblioteca
 * Main entry point of the Library System
 * 
 * Arquitectura MVC implementada:
 * - Model: js/models/ (Libro, Prestamo, Usuario)
 * - View: js/views/ (LibroView, PrestamoView, DevolucionView, ReporteView)
 * - Controller: js/controllers/ (LibroController, PrestamoController, etc.)
 * 
 * Patrones aplicados:
 * - Singleton: DatabaseManager (js/core/DatabaseManager.js)
 * - DAO: LibroDAO, PrestamoDAO, UsuarioDAO (js/dao/)
 * 
 * MVC Architecture implemented:
 * - Model: js/models/ (Book, Loan, User)
 * - View: js/views/ (BookView, LoanView, ReturnView, ReportView)
 * - Controller: js/controllers/ (BookController, LoanController, etc.)
 * 
 * Applied patterns:
 * - Singleton: DatabaseManager (js/core/DatabaseManager.js)
 * - DAO: BookDAO, LoanDAO, UserDAO (js/dao/)
 */

// Instancias globales de controladores (se inicializan según la página)
// Global controller instances (initialized according to page)
let libroController = null;
let prestamoController = null;
let devolucionController = null;
let reporteController = null;

// Inicialización cuando se carga la página
// Initialization when page loads
document.addEventListener('DOMContentLoaded', function() {
    inicializarEventListeners();
    inicializarControladores();
});

/**
 * Inicializar event listeners globales
 * Initialize global event listeners
 */
function inicializarEventListeners() {
    // Login form - Caso de uso: Iniciar sesión
    // Login form - Use case: Login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Validación simple / Simple validation
            if (username && password) {
                // Autenticar usando DAO
                const dbManager = DatabaseManager.getInstance();
                const usuarioDAO = new UsuarioDAO(dbManager);
                const usuario = usuarioDAO.authenticate(username, password);
                
                if (usuario) {
                    // Guardar sesión (simplificado)
                    sessionStorage.setItem('usuario', JSON.stringify(usuario.toJSON()));
                    window.location.href = Config.get('routes.menu');
                } else {
                    alert('Usuario o contraseña incorrectos / Incorrect username or password');
                }
            } else {
                alert('Por favor ingresa usuario y contraseña / Please enter username and password');
            }
        });
    }

    // Registro form - Caso de uso: Registrar usuario
    // Registration form - Use case: Register user
    const registroForm = document.getElementById('registroForm');
    if (registroForm) {
        registroForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const rol = document.getElementById('rol').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            // Validar campos / Validate fields
            if (!nombre || !correo || !rol || !password || !confirmPassword) {
                alert('Por favor completa todos los campos / Please fill all fields');
                return;
            }
            
            // Validar que las contraseñas coincidan / Validate passwords match
            if (password !== confirmPassword) {
                alert('Las contraseñas no coinciden / Passwords do not match');
                return;
            }
            
            // Validar longitud de contraseña / Validate password length
            if (password.length < 4) {
                alert('La contraseña debe tener al menos 4 caracteres / Password must be at least 4 characters');
                return;
            }
            
            // Crear usuario usando DAO
            // Create user using DAO
            const dbManager = DatabaseManager.getInstance();
            const usuarioDAO = new UsuarioDAO(dbManager);
            
            const nuevoUsuario = new Usuario({
                nombre: nombre,
                correo: correo,
                rol: rol,
                contraseña: password
            });
            
            const resultado = usuarioDAO.create(nuevoUsuario);
            
            if (resultado.success) {
                alert('Usuario registrado correctamente / User registered successfully');
                // Redirigir al login / Redirect to login
                window.location.href = Config.get('routes.login');
            } else {
                alert(resultado.error || 'Error al registrar usuario / Error registering user');
            }
        });
    }

    // Cerrar modales con X
    // Close modals with X
    const closes = document.querySelectorAll('.close');
    closes.forEach(close => {
        close.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
}

/**
 * Inicializar controladores según la página actual
 * Initialize controllers according to current page
 */
function inicializarControladores() {
    const path = window.location.pathname;
    const dbManager = DatabaseManager.getInstance();
    
    // Inicializar según la página
    // Initialize according to page
    if (path.includes('libros.html')) {
        // Caso de uso: Consultar catálogo, Gestionar libros
        // Use case: Consult catalog, Manage books
        const libroDAO = new LibroDAO(dbManager);
        const libroView = new LibroView();
        libroController = new LibroController(libroDAO, libroView);
        libroController.init();
        
    } else if (path.includes('prestamos.html')) {
        // Caso de uso: Registrar préstamo
        // Use case: Register loan
        const prestamoDAO = new PrestamoDAO(dbManager);
        const libroDAO = new LibroDAO(dbManager);
        const prestamoView = new PrestamoView();
        prestamoController = new PrestamoController(prestamoDAO, libroDAO, prestamoView);
        prestamoController.init();
        
    } else if (path.includes('devoluciones.html')) {
        // Caso de uso: Registrar devolución
        // Use case: Register return
        const prestamoDAO = new PrestamoDAO(dbManager);
        const libroDAO = new LibroDAO(dbManager);
        const devolucionView = new DevolucionView();
        devolucionController = new DevolucionController(prestamoDAO, libroDAO, devolucionView);
        devolucionController.init();
        
    } else if (path.includes('reportes.html')) {
        // Caso de uso: Generar reportes
        // Use case: Generate reports
        const libroDAO = new LibroDAO(dbManager);
        const prestamoDAO = new PrestamoDAO(dbManager);
        const reporteView = new ReporteView();
        reporteController = new ReporteController(libroDAO, prestamoDAO, reporteView);
        reporteController.init();
    }
}

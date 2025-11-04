/**
 * PrestamoController - Controlador para Préstamos
 * Loan Controller
 * 
 * Patrón MVC: Controla la lógica de negocio de préstamos
 * MVC Pattern: Controls loan business logic
 * 
 * Caso de uso relacionado: Registrar préstamo
 * Related use case: Register loan
 * 
 * @class PrestamoController
 */
class PrestamoController {
    /**
     * Constructor del controlador
     * Controller constructor
     * @param {PrestamoDAO} prestamoDAO - DAO de préstamos
     * @param {LibroDAO} libroDAO - DAO de libros
     * @param {PrestamoView} prestamoView - Vista de préstamos
     */
    constructor(prestamoDAO, libroDAO, prestamoView) {
        this.prestamoDAO = prestamoDAO;
        this.libroDAO = libroDAO;
        this.prestamoView = prestamoView;
    }

    /**
     * Inicializar controlador
     * Initialize controller
     */
    init() {
        this.cargarPrestamos();
        this.cargarLibrosDisponibles();
        this.setupEventListeners();
    }

    /**
     * Configurar event listeners
     * Setup event listeners
     */
    setupEventListeners() {
        const btnNuevo = document.getElementById('btnNuevoPrestamo');
        if (btnNuevo) {
            btnNuevo.addEventListener('click', () => this.mostrarFormulario());
        }

        const formPrestamo = document.getElementById('formPrestamo');
        if (formPrestamo) {
            formPrestamo.addEventListener('submit', (e) => this.guardar(e));
        }

        const btnCancelar = document.getElementById('btnCancelarPrestamo');
        if (btnCancelar) {
            btnCancelar.addEventListener('click', () => this.cancelar());
        }

        // Cerrar modal con X
        const closeBtn = document.querySelector('#modalPrestamo .close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.cancelar());
        }
    }

    /**
     * Cargar y mostrar préstamos
     * Load and display loans
     */
    cargarPrestamos() {
        const prestamos = this.prestamoDAO.getAll();
        const libros = this.libroDAO.getAll();
        this.prestamoView.renderPrestamos(prestamos, libros);
    }

    /**
     * Cargar libros disponibles en el select
     * Load available books in select
     */
    cargarLibrosDisponibles() {
        const libros = this.libroDAO.getAvailable();
        this.prestamoView.loadLibrosInSelect(libros);
    }

    /**
     * Mostrar formulario de préstamo
     * Show loan form
     */
    mostrarFormulario() {
        this.cargarLibrosDisponibles();
        this.prestamoView.showModal();
    }

    /**
     * Guardar préstamo
     * Save loan
     * @param {Event} e - Evento del formulario
     */
    guardar(e) {
        e.preventDefault();
        
        const formData = this.prestamoView.getFormData();
        
        // Validar que se seleccionó un libro
        if (!formData.libroId) {
            this.prestamoView.showError('Por favor selecciona un libro / Please select a book');
            return;
        }
        
        // Verificar disponibilidad
        const libro = this.libroDAO.getById(formData.libroId);
        if (!libro || !libro.disponible) {
            this.prestamoView.showError('El libro seleccionado no está disponible / Selected book is not available');
            return;
        }
        
        // Crear préstamo
        const prestamo = new Prestamo({
            libroId: formData.libroId,
            usuario: formData.usuario,
            fechaPrestamo: new Date().toISOString(),
            fechaEsperada: formData.fechaDevolucion,
            activo: true
        });
        
        const validation = prestamo.validate();
        if (!validation.valid) {
            this.prestamoView.showError(validation.errors.join('\n'));
            return;
        }
        
        // Guardar préstamo
        const resultado = this.prestamoDAO.create(prestamo);
        if (!resultado) {
            this.prestamoView.showError('Error al registrar el préstamo / Error registering loan');
            return;
        }
        
        // Marcar libro como no disponible
        libro.disponible = false;
        this.libroDAO.update(libro.id, libro);
        
        this.prestamoView.showSuccess('Préstamo registrado correctamente / Loan registered successfully');
        this.cargarPrestamos();
        this.cancelar();
    }

    /**
     * Procesar devolución de préstamo
     * Process loan return
     * @param {number} id - ID del préstamo
     */
    procesarDevolucion(id) {
        const prestamo = this.prestamoDAO.getById(id);
        if (!prestamo || !prestamo.activo) {
            this.prestamoView.showError('Préstamo no encontrado o ya devuelto / Loan not found or already returned');
            return;
        }
        
        // Procesar devolución
        const resultado = this.prestamoDAO.returnLoan(id);
        if (!resultado) {
            this.prestamoView.showError('Error al procesar la devolución / Error processing return');
            return;
        }
        
        // Marcar libro como disponible
        const libro = this.libroDAO.getById(prestamo.libroId);
        if (libro) {
            libro.disponible = true;
            this.libroDAO.update(libro.id, libro);
        }
        
        this.prestamoView.showSuccess('Devolución procesada correctamente / Return processed successfully');
        this.cargarPrestamos();
    }

    /**
     * Cancelar formulario
     * Cancel form
     */
    cancelar() {
        this.prestamoView.closeModal();
    }
}


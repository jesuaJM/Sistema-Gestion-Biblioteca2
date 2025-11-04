/**
 * DevolucionController - Controlador para Devoluciones
 * Return Controller
 * 
 * Patrón MVC: Controla la lógica de negocio de devoluciones
 * MVC Pattern: Controls return business logic
 * 
 * Caso de uso relacionado: Registrar devolución
 * Related use case: Register return
 * 
 * @class DevolucionController
 */
class DevolucionController {
    /**
     * Constructor del controlador
     * Controller constructor
     * @param {PrestamoDAO} prestamoDAO - DAO de préstamos
     * @param {LibroDAO} libroDAO - DAO de libros
     * @param {DevolucionView} devolucionView - Vista de devoluciones
     */
    constructor(prestamoDAO, libroDAO, devolucionView) {
        this.prestamoDAO = prestamoDAO;
        this.libroDAO = libroDAO;
        this.devolucionView = devolucionView;
    }

    /**
     * Inicializar controlador
     * Initialize controller
     */
    init() {
        this.cargarDevoluciones();
    }

    /**
     * Cargar y mostrar devoluciones pendientes
     * Load and display pending returns
     */
    cargarDevoluciones() {
        const prestamos = this.prestamoDAO.getActive();
        const libros = this.libroDAO.getAll();
        this.devolucionView.renderDevoluciones(prestamos, libros);
    }

    /**
     * Procesar devolución
     * Process return
     * @param {number} id - ID del préstamo
     */
    procesar(id) {
        const prestamo = this.prestamoDAO.getById(id);
        if (!prestamo || !prestamo.activo) {
            this.devolucionView.showError('Préstamo no encontrado o ya devuelto / Loan not found or already returned');
            return;
        }
        
        // Procesar devolución
        const resultado = this.prestamoDAO.returnLoan(id);
        if (!resultado) {
            this.devolucionView.showError('Error al procesar la devolución / Error processing return');
            return;
        }
        
        // Marcar libro como disponible
        const libro = this.libroDAO.getById(prestamo.libroId);
        if (libro) {
            libro.disponible = true;
            this.libroDAO.update(libro.id, libro);
        }
        
        this.devolucionView.showSuccess('Devolución procesada correctamente / Return processed successfully');
        this.cargarDevoluciones();
    }
}


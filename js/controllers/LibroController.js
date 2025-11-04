/**
 * LibroController - Controlador para Libros
 * Book Controller
 * 
 * Patrón MVC: Controla la lógica de negocio de libros
 * MVC Pattern: Controls book business logic
 * 
 * Casos de uso relacionados:
 * - Consultar catálogo
 * - Registrar libro (como bibliotecario/administrador)
 * 
 * Related use cases:
 * - Consult catalog
 * - Register book (as librarian/administrator)
 * 
 * @class LibroController
 */
class LibroController {
    /**
     * Constructor del controlador
     * Controller constructor
     * @param {LibroDAO} libroDAO - DAO de libros
     * @param {LibroView} libroView - Vista de libros
     */
    constructor(libroDAO, libroView) {
        this.libroDAO = libroDAO;
        this.libroView = libroView;
        this.libroEditando = null;
    }

    /**
     * Inicializar controlador
     * Initialize controller
     */
    init() {
        this.cargarLibros();
        this.setupEventListeners();
    }

    /**
     * Configurar event listeners
     * Setup event listeners
     */
    setupEventListeners() {
        const btnAgregar = document.getElementById('btnAgregarLibro');
        if (btnAgregar) {
            btnAgregar.addEventListener('click', () => this.mostrarFormularioNuevo());
        }

        const formLibro = document.getElementById('formLibro');
        if (formLibro) {
            formLibro.addEventListener('submit', (e) => this.guardar(e));
        }

        const btnCancelar = document.getElementById('btnCancelar');
        if (btnCancelar) {
            btnCancelar.addEventListener('click', () => this.cancelar());
        }

        // Cerrar modal con X
        const closeBtn = document.querySelector('#modalLibro .close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.cancelar());
        }
    }

    /**
     * Cargar y mostrar libros
     * Load and display books
     */
    cargarLibros() {
        const libros = this.libroDAO.getAll();
        this.libroView.renderLibros(libros);
    }

    /**
     * Mostrar formulario para nuevo libro
     * Show form for new book
     */
    mostrarFormularioNuevo() {
        this.libroEditando = null;
        this.libroView.showModal('Agregar Libro / Add Book');
    }

    /**
     * Editar libro
     * Edit book
     * @param {number} id - ID del libro
     */
    editar(id) {
        const libro = this.libroDAO.getById(id);
        if (libro) {
            this.libroEditando = libro;
            this.libroView.showModal('Editar Libro / Edit Book', libro);
        }
    }

    /**
     * Guardar libro (crear o actualizar)
     * Save book (create or update)
     * @param {Event} e - Evento del formulario
     */
    guardar(e) {
        e.preventDefault();
        
        const formData = this.libroView.getFormData();
        
        let libro;
        if (this.libroEditando) {
            // Actualizar libro existente
            libro = new Libro({
                id: this.libroEditando.id,
                ...formData,
                disponible: this.libroEditando.disponible
            });
            
            const resultado = this.libroDAO.update(libro.id, libro);
            if (resultado) {
                this.libroView.showSuccess('Libro actualizado correctamente / Book updated successfully');
            } else {
                this.libroView.showError('Error al actualizar el libro / Error updating book');
                return;
            }
        } else {
            // Crear nuevo libro
            libro = new Libro(formData);
            const resultado = this.libroDAO.create(libro);
            if (resultado) {
                this.libroView.showSuccess('Libro agregado correctamente / Book added successfully');
            } else {
                this.libroView.showError('Error al agregar el libro / Error adding book');
                return;
            }
        }
        
        this.cargarLibros();
        this.cancelar();
    }

    /**
     * Eliminar libro
     * Delete book
     * @param {number} id - ID del libro
     */
    eliminar(id) {
        if (confirm('¿Estás seguro de eliminar este libro? / Are you sure you want to delete this book?')) {
            const libro = this.libroDAO.getById(id);
            
            // Verificar si el libro está prestado
            const prestamoDAO = new PrestamoDAO(DatabaseManager.getInstance());
            const prestamos = prestamoDAO.getByBookId(id);
            const prestamoActivo = prestamos.find(p => p.activo);
            
            if (prestamoActivo) {
                this.libroView.showError('No se puede eliminar un libro que está prestado / Cannot delete a book that is on loan');
                return;
            }
            
            const resultado = this.libroDAO.delete(id);
            if (resultado) {
                this.libroView.showSuccess('Libro eliminado correctamente / Book deleted successfully');
                this.cargarLibros();
            } else {
                this.libroView.showError('Error al eliminar el libro / Error deleting book');
            }
        }
    }

    /**
     * Cancelar edición/creación
     * Cancel edit/create
     */
    cancelar() {
        this.libroEditando = null;
        this.libroView.closeModal();
    }
}


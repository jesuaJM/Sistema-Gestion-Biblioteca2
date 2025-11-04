/**
 * PrestamoDAO - Data Access Object para Préstamos
 * Loan Data Access Object
 * 
 * Patrón DAO: Separa la lógica de acceso a datos
 * DAO Pattern: Separates data access logic
 * 
 * Caso de uso relacionado: Registrar préstamo, Registrar devolución
 * Related use case: Register loan, Register return
 * 
 * @class PrestamoDAO
 */
class PrestamoDAO {
    /**
     * Constructor del DAO
     * DAO constructor
     * @param {DatabaseManager} dbManager - Instancia del gestor de base de datos
     */
    constructor(dbManager) {
        this.dbManager = dbManager;
        this.storageKey = 'prestamos';
    }

    /**
     * Obtener todos los préstamos
     * Get all loans
     * @returns {Prestamo[]}
     */
    getAll() {
        const data = this.dbManager.load(this.storageKey) || [];
        return data.map(item => Prestamo.fromJSON(item));
    }

    /**
     * Obtener préstamo por ID
     * Get loan by ID
     * @param {number} id - ID del préstamo
     * @returns {Prestamo|null}
     */
    getById(id) {
        const prestamos = this.getAll();
        const prestamo = prestamos.find(p => p.id === id);
        return prestamo ? Prestamo.fromJSON(prestamo.toJSON()) : null;
    }

    /**
     * Obtener préstamos activos
     * Get active loans
     * @returns {Prestamo[]}
     */
    getActive() {
        const prestamos = this.getAll();
        return prestamos.filter(p => p.activo);
    }

    /**
     * Obtener préstamos vencidos
     * Get overdue loans
     * @returns {Prestamo[]}
     */
    getOverdue() {
        const prestamos = this.getActive();
        return prestamos.filter(p => p.isOverdue());
    }

    /**
     * Crear nuevo préstamo
     * Create new loan
     * @param {Prestamo} prestamo - Instancia del préstamo
     * @returns {Prestamo|null}
     */
    create(prestamo) {
        const validation = prestamo.validate();
        if (!validation.valid) {
            console.error('Errores de validación / Validation errors:', validation.errors);
            return null;
        }

        const prestamos = this.getAll();
        
        // Generar ID si no existe
        if (!prestamo.id) {
            const maxId = prestamos.length > 0 ? Math.max(...prestamos.map(p => p.id)) : 0;
            prestamo.id = maxId + 1;
        }

        prestamos.push(prestamo);
        const success = this.dbManager.save(this.storageKey, prestamos.map(p => p.toJSON()));
        
        return success ? prestamo : null;
    }

    /**
     * Actualizar préstamo existente
     * Update existing loan
     * @param {number} id - ID del préstamo
     * @param {Prestamo} prestamoActualizado - Datos actualizados
     * @returns {Prestamo|null}
     */
    update(id, prestamoActualizado) {
        const prestamos = this.getAll();
        const index = prestamos.findIndex(p => p.id === id);
        
        if (index === -1) {
            return null;
        }

        prestamoActualizado.id = id; // Asegurar que el ID no cambie
        prestamos[index] = prestamoActualizado;
        const success = this.dbManager.save(this.storageKey, prestamos.map(p => p.toJSON()));
        
        return success ? prestamos[index] : null;
    }

    /**
     * Procesar devolución de préstamo
     * Process loan return
     * @param {number} id - ID del préstamo
     * @returns {Prestamo|null}
     */
    returnLoan(id) {
        const prestamo = this.getById(id);
        if (!prestamo || !prestamo.activo) {
            return null;
        }

        prestamo.activo = false;
        prestamo.fechaDevolucion = new Date().toISOString();
        
        return this.update(id, prestamo);
    }

    /**
     * Obtener préstamos por libro
     * Get loans by book
     * @param {number} libroId - ID del libro
     * @returns {Prestamo[]}
     */
    getByBookId(libroId) {
        const prestamos = this.getAll();
        return prestamos.filter(p => p.libroId === libroId);
    }

    /**
     * Obtener préstamos por usuario
     * Get loans by user
     * @param {string} usuario - Nombre del usuario
     * @returns {Prestamo[]}
     */
    getByUser(usuario) {
        const prestamos = this.getAll();
        return prestamos.filter(p => p.usuario === usuario);
    }
}


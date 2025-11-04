/**
 * Modelo Prestamo
 * Loan Model
 * 
 * Representa la entidad Préstamo del sistema
 * Represents the Loan entity of the system
 * 
 * Caso de uso relacionado: Registrar préstamo, Registrar devolución
 * Related use case: Register loan, Register return
 * 
 * @class Prestamo
 */
class Prestamo {
    /**
     * Constructor del modelo Prestamo
     * Loan model constructor
     * @param {Object} data - Datos del préstamo
     * @param {number} data.id - ID único del préstamo
     * @param {number} data.libroId - ID del libro prestado
     * @param {string} data.usuario - Nombre del usuario
     * @param {string} data.fechaPrestamo - Fecha de préstamo (ISO string)
     * @param {string} data.fechaEsperada - Fecha esperada de devolución (ISO string)
     * @param {string|null} data.fechaDevolucion - Fecha de devolución (ISO string o null)
     * @param {boolean} data.activo - Estado del préstamo
     */
    constructor(data = {}) {
        this.id = data.id || null;
        this.libroId = data.libroId || null;
        this.usuario = data.usuario || '';
        this.fechaPrestamo = data.fechaPrestamo || new Date().toISOString();
        this.fechaEsperada = data.fechaEsperada || null;
        this.fechaDevolucion = data.fechaDevolucion || null;
        this.activo = data.activo !== undefined ? data.activo : true;
    }

    /**
     * Validar datos del préstamo
     * Validate loan data
     * @returns {Object} - { valid: boolean, errors: string[] }
     */
    validate() {
        const errors = [];
        
        if (!this.libroId) {
            errors.push('El libro es requerido / Book is required');
        }
        
        if (!this.usuario || this.usuario.trim() === '') {
            errors.push('El usuario es requerido / User is required');
        }
        
        if (!this.fechaEsperada) {
            errors.push('La fecha de devolución esperada es requerida / Expected return date is required');
        } else {
            const fechaEsperada = new Date(this.fechaEsperada);
            const fechaPrestamo = new Date(this.fechaPrestamo);
            
            if (fechaEsperada <= fechaPrestamo) {
                errors.push('La fecha de devolución debe ser posterior a la fecha de préstamo / Return date must be after loan date');
            }
        }
        
        return {
            valid: errors.length === 0,
            errors: errors
        };
    }

    /**
     * Verificar si el préstamo está vencido
     * Check if loan is overdue
     * @returns {boolean}
     */
    isOverdue() {
        if (!this.activo || !this.fechaEsperada) {
            return false;
        }
        
        const hoy = new Date();
        const fechaEsperada = new Date(this.fechaEsperada);
        return fechaEsperada < hoy;
    }

    /**
     * Convertir a objeto plano para almacenamiento
     * Convert to plain object for storage
     * @returns {Object}
     */
    toJSON() {
        return {
            id: this.id,
            libroId: this.libroId,
            usuario: this.usuario,
            fechaPrestamo: this.fechaPrestamo,
            fechaEsperada: this.fechaEsperada,
            fechaDevolucion: this.fechaDevolucion,
            activo: this.activo
        };
    }

    /**
     * Crear instancia desde objeto JSON
     * Create instance from JSON object
     * @param {Object} data - Datos del préstamo
     * @returns {Prestamo}
     */
    static fromJSON(data) {
        return new Prestamo(data);
    }
}


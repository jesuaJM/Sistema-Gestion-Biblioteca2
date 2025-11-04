/**
 * Modelo Libro
 * Book Model
 * 
 * Representa la entidad Libro del sistema
 * Represents the Book entity of the system
 * 
 * Caso de uso relacionado: Consultar catálogo, Registrar préstamo
 * Related use case: Consult catalog, Register loan
 * 
 * @class Libro
 */
class Libro {
    /**
     * Constructor del modelo Libro
     * Book model constructor
     * @param {Object} data - Datos del libro
     * @param {number} data.id - ID único del libro
     * @param {string} data.titulo - Título del libro
     * @param {string} data.autor - Autor del libro
     * @param {string} data.isbn - ISBN del libro
     * @param {boolean} data.disponible - Disponibilidad del libro
     */
    constructor(data = {}) {
        this.id = data.id || null;
        this.titulo = data.titulo || '';
        this.autor = data.autor || '';
        this.isbn = data.isbn || '';
        this.disponible = data.disponible !== undefined ? data.disponible : true;
    }

    /**
     * Validar datos del libro
     * Validate book data
     * @returns {Object} - { valid: boolean, errors: string[] }
     */
    validate() {
        const errors = [];
        
        if (!this.titulo || this.titulo.trim() === '') {
            errors.push('El título es requerido / Title is required');
        }
        
        if (!this.autor || this.autor.trim() === '') {
            errors.push('El autor es requerido / Author is required');
        }
        
        if (!this.isbn || this.isbn.trim() === '') {
            errors.push('El ISBN es requerido / ISBN is required');
        }
        
        return {
            valid: errors.length === 0,
            errors: errors
        };
    }

    /**
     * Convertir a objeto plano para almacenamiento
     * Convert to plain object for storage
     * @returns {Object}
     */
    toJSON() {
        return {
            id: this.id,
            titulo: this.titulo,
            autor: this.autor,
            isbn: this.isbn,
            disponible: this.disponible
        };
    }

    /**
     * Crear instancia desde objeto JSON
     * Create instance from JSON object
     * @param {Object} data - Datos del libro
     * @returns {Libro}
     */
    static fromJSON(data) {
        return new Libro(data);
    }
}


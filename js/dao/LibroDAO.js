/**
 * LibroDAO - Data Access Object para Libros
 * Book Data Access Object
 * 
 * Patrón DAO: Separa la lógica de acceso a datos
 * DAO Pattern: Separates data access logic
 * 
 * Caso de uso relacionado: Consultar catálogo, Gestionar libros
 * Related use case: Consult catalog, Manage books
 * 
 * @class LibroDAO
 */
class LibroDAO {
    /**
     * Constructor del DAO
     * DAO constructor
     * @param {DatabaseManager} dbManager - Instancia del gestor de base de datos
     */
    constructor(dbManager) {
        this.dbManager = dbManager;
        this.storageKey = 'libros';
    }

    /**
     * Obtener todos los libros
     * Get all books
     * @returns {Libro[]}
     */
    getAll() {
        const data = this.dbManager.load(this.storageKey) || [];
        return data.map(item => Libro.fromJSON(item));
    }

    /**
     * Obtener libro por ID
     * Get book by ID
     * @param {number} id - ID del libro
     * @returns {Libro|null}
     */
    getById(id) {
        const libros = this.getAll();
        const libro = libros.find(l => l.id === id);
        return libro ? Libro.fromJSON(libro.toJSON()) : null;
    }

    /**
     * Obtener libros disponibles
     * Get available books
     * @returns {Libro[]}
     */
    getAvailable() {
        const libros = this.getAll();
        return libros.filter(l => l.disponible);
    }

    /**
     * Crear nuevo libro
     * Create new book
     * @param {Libro} libro - Instancia del libro
     * @returns {Libro|null}
     */
    create(libro) {
        const validation = libro.validate();
        if (!validation.valid) {
            console.error('Errores de validación / Validation errors:', validation.errors);
            return null;
        }

        const libros = this.getAll();
        
        // Generar ID si no existe
        if (!libro.id) {
            const maxId = libros.length > 0 ? Math.max(...libros.map(l => l.id)) : 0;
            libro.id = maxId + 1;
        }

        libros.push(libro);
        const success = this.dbManager.save(this.storageKey, libros.map(l => l.toJSON()));
        
        return success ? libro : null;
    }

    /**
     * Actualizar libro existente
     * Update existing book
     * @param {number} id - ID del libro
     * @param {Libro} libroActualizado - Datos actualizados
     * @returns {Libro|null}
     */
    update(id, libroActualizado) {
        const libros = this.getAll();
        const index = libros.findIndex(l => l.id === id);
        
        if (index === -1) {
            return null;
        }

        libroActualizado.id = id; // Asegurar que el ID no cambie
        const validation = libroActualizado.validate();
        if (!validation.valid) {
            console.error('Errores de validación / Validation errors:', validation.errors);
            return null;
        }

        libros[index] = libroActualizado;
        const success = this.dbManager.save(this.storageKey, libros.map(l => l.toJSON()));
        
        return success ? libros[index] : null;
    }

    /**
     * Eliminar libro
     * Delete book
     * @param {number} id - ID del libro
     * @returns {boolean}
     */
    delete(id) {
        const libros = this.getAll();
        const filtered = libros.filter(l => l.id !== id);
        
        if (filtered.length === libros.length) {
            return false; // No se encontró el libro
        }

        return this.dbManager.save(this.storageKey, filtered.map(l => l.toJSON()));
    }

    /**
     * Buscar libros por título o autor
     * Search books by title or author
     * @param {string} query - Término de búsqueda
     * @returns {Libro[]}
     */
    search(query) {
        const libros = this.getAll();
        const lowerQuery = query.toLowerCase();
        
        return libros.filter(l => 
            l.titulo.toLowerCase().includes(lowerQuery) ||
            l.autor.toLowerCase().includes(lowerQuery) ||
            l.isbn.includes(lowerQuery)
        );
    }
}


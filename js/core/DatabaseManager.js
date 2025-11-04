/**
 * DatabaseManager - Patrón Singleton
 * Singleton Pattern - Database Manager
 * 
 * Garantiza una única instancia para gestionar el acceso a datos
 * Ensures a single instance to manage data access
 * 
 * Caso de uso relacionado: Todos los módulos del sistema
 * Related use case: All system modules
 * 
 * @class DatabaseManager
 */
class DatabaseManager {
    /**
     * Instancia única del Singleton
     * Single instance of the Singleton
     * @private
     * @static
     */
    static instance = null;

    /**
     * Constructor privado para evitar instancias múltiples
     * Private constructor to prevent multiple instances
     * @private
     */
    constructor() {
        if (DatabaseManager.instance) {
            return DatabaseManager.instance;
        }
        
        this.storageKeys = {
            libros: 'libros',
            prestamos: 'prestamos',
            usuarios: 'usuarios'
        };
        
        this.initializeData();
        DatabaseManager.instance = this;
    }

    /**
     * Obtener instancia única (Singleton)
     * Get single instance (Singleton)
     * @returns {DatabaseManager}
     */
    static getInstance() {
        if (!DatabaseManager.instance) {
            DatabaseManager.instance = new DatabaseManager();
        }
        return DatabaseManager.instance;
    }

    /**
     * Inicializar datos por defecto si no existen
     * Initialize default data if it doesn't exist
     * @private
     */
    initializeData() {
        if (!localStorage.getItem(this.storageKeys.libros)) {
            const datosIniciales = [
                { id: 1, titulo: 'El Quijote', autor: 'Miguel de Cervantes', isbn: '978-84-376-0494-7', disponible: true },
                { id: 2, titulo: 'Cien Años de Soledad', autor: 'Gabriel García Márquez', isbn: '978-84-376-0495-4', disponible: true },
                { id: 3, titulo: '1984', autor: 'George Orwell', isbn: '978-84-376-0496-1', disponible: true }
            ];
            this.save(this.storageKeys.libros, datosIniciales);
        }
    }

    /**
     * Guardar datos en localStorage
     * Save data to localStorage
     * @param {string} key - Clave de almacenamiento
     * @param {any} data - Datos a guardar
     */
    save(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Error guardando datos / Error saving data:', error);
            return false;
        }
    }

    /**
     * Cargar datos desde localStorage
     * Load data from localStorage
     * @param {string} key - Clave de almacenamiento
     * @returns {any|null}
     */
    load(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error cargando datos / Error loading data:', error);
            return null;
        }
    }

    /**
     * Eliminar datos de localStorage
     * Delete data from localStorage
     * @param {string} key - Clave de almacenamiento
     */
    delete(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error eliminando datos / Error deleting data:', error);
            return false;
        }
    }
}


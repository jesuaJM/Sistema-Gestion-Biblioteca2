/**
 * Modelo Usuario
 * User Model
 * 
 * Representa la entidad Usuario del sistema
 * Represents the User entity of the system
 * 
 * Caso de uso relacionado: Iniciar sesión
 * Related use case: Login
 * 
 * @class Usuario
 */
class Usuario {
    /**
     * Constructor del modelo Usuario
     * User model constructor
     * @param {Object} data - Datos del usuario
     * @param {number} data.id - ID único del usuario
     * @param {string} data.nombre - Nombre del usuario
     * @param {string} data.correo - Correo electrónico
     * @param {string} data.rol - Rol del usuario (estudiante, bibliotecario, administrador)
     * @param {string} data.contraseña - Contraseña (encriptada en producción)
     */
    constructor(data = {}) {
        this.id = data.id || null;
        this.nombre = data.nombre || '';
        this.correo = data.correo || '';
        this.rol = data.rol || 'estudiante';
        this.contraseña = data.contraseña || '';
    }

    /**
     * Validar datos del usuario
     * Validate user data
     * @returns {Object} - { valid: boolean, errors: string[] }
     */
    validate() {
        const errors = [];
        
        if (!this.nombre || this.nombre.trim() === '') {
            errors.push('El nombre es requerido / Name is required');
        }
        
        if (!this.correo || this.correo.trim() === '') {
            errors.push('El correo es requerido / Email is required');
        } else if (!this.isValidEmail(this.correo)) {
            errors.push('El correo no es válido / Email is not valid');
        }
        
        if (!this.rol || !['estudiante', 'bibliotecario', 'administrador'].includes(this.rol)) {
            errors.push('El rol debe ser estudiante, bibliotecario o administrador / Role must be student, librarian or administrator');
        }
        
        return {
            valid: errors.length === 0,
            errors: errors
        };
    }

    /**
     * Validar formato de correo electrónico
     * Validate email format
     * @param {string} email - Correo a validar
     * @returns {boolean}
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Convertir a objeto plano para almacenamiento
     * Convert to plain object for storage
     * @returns {Object}
     */
    toJSON() {
        return {
            id: this.id,
            nombre: this.nombre,
            correo: this.correo,
            rol: this.rol,
            contraseña: this.contraseña
        };
    }

    /**
     * Crear instancia desde objeto JSON
     * Create instance from JSON object
     * @param {Object} data - Datos del usuario
     * @returns {Usuario}
     */
    static fromJSON(data) {
        return new Usuario(data);
    }
}


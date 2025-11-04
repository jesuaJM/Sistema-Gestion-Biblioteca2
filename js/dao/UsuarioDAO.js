/**
 * UsuarioDAO - Data Access Object para Usuarios
 * User Data Access Object
 * 
 * Patrón DAO: Separa la lógica de acceso a datos
 * DAO Pattern: Separates data access logic
 * 
 * Caso de uso relacionado: Iniciar sesión
 * Related use case: Login
 * 
 * @class UsuarioDAO
 */
class UsuarioDAO {
    /**
     * Constructor del DAO
     * DAO constructor
     * @param {DatabaseManager} dbManager - Instancia del gestor de base de datos
     */
    constructor(dbManager) {
        this.dbManager = dbManager;
        this.storageKey = 'usuarios';
    }

    /**
     * Obtener todos los usuarios
     * Get all users
     * @returns {Usuario[]}
     */
    getAll() {
        const data = this.dbManager.load(this.storageKey) || [];
        return data.map(item => Usuario.fromJSON(item));
    }

    /**
     * Obtener usuario por ID
     * Get user by ID
     * @param {number} id - ID del usuario
     * @returns {Usuario|null}
     */
    getById(id) {
        const usuarios = this.getAll();
        const usuario = usuarios.find(u => u.id === id);
        return usuario ? Usuario.fromJSON(usuario.toJSON()) : null;
    }

    /**
     * Autenticar usuario
     * Authenticate user
     * @param {string} username - Nombre de usuario
     * @param {string} password - Contraseña
     * @returns {Usuario|null}
     */
    authenticate(username, password) {
        // En un sistema real, esto debería verificar contra base de datos
        // In a real system, this should verify against database
        const config = Config.get('demoCredentials');
        
        if (username === config.username && password === config.password) {
            // Crear usuario demo / Create demo user
            return new Usuario({
                id: 1,
                nombre: 'Administrador',
                correo: 'admin@biblioteca.edu',
                rol: 'administrador',
                contraseña: password
            });
        }

        // Buscar en usuarios almacenados / Search in stored users
        const usuarios = this.getAll();
        const usuario = usuarios.find(u => 
            (u.nombre.toLowerCase() === username.toLowerCase() || 
             u.correo.toLowerCase() === username.toLowerCase()) && 
            u.contraseña === password
        );

        return usuario || null;
    }

    /**
     * Crear nuevo usuario
     * Create new user
     * @param {Usuario} usuario - Instancia del usuario
     * @returns {{success: boolean, usuario: Usuario|null, error: string|null}}
     */
    create(usuario) {
        const validation = usuario.validate();
        if (!validation.valid) {
            return {
                success: false,
                usuario: null,
                error: validation.errors.join('\n')
            };
        }

        const usuarios = this.getAll();
        
        // Verificar si el correo ya existe / Check if email already exists
        if (usuarios.some(u => u.correo === usuario.correo)) {
            return {
                success: false,
                usuario: null,
                error: 'El correo ya está registrado / Email already registered'
            };
        }
        
        // Verificar si el nombre ya existe / Check if name already exists
        if (usuarios.some(u => u.nombre === usuario.nombre)) {
            return {
                success: false,
                usuario: null,
                error: 'El nombre de usuario ya está registrado / Username already registered'
            };
        }
        
        // Generar ID si no existe
        if (!usuario.id) {
            const maxId = usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) : 0;
            usuario.id = maxId + 1;
        }

        usuarios.push(usuario);
        const success = this.dbManager.save(this.storageKey, usuarios.map(u => u.toJSON()));
        
        if (success) {
            return {
                success: true,
                usuario: usuario,
                error: null
            };
        } else {
            return {
                success: false,
                usuario: null,
                error: 'Error al guardar el usuario / Error saving user'
            };
        }
    }
}


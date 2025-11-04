/**
 * Config - Configuración del Sistema
 * System Configuration
 * 
 * Centraliza todas las configuraciones del sistema
 * Centralizes all system configurations
 * 
 * @class Config
 */
class Config {
    /**
     * Configuraciones del sistema
     * System configurations
     */
    static settings = {
        // Credenciales de prueba / Test credentials
        demoCredentials: {
            username: 'admin',
            password: '1234'
        },
        
        // Tiempo de sesión (en minutos) / Session time (in minutes)
        sessionTimeout: 30,
        
        // Configuración de préstamos / Loan configuration
        prestamos: {
            diasPrestamo: 15, // Días de préstamo por defecto / Default loan days
            maxRenovaciones: 2 // Máximo de renovaciones / Maximum renewals
        },
        
        // Rutas de la aplicación / Application routes
        routes: {
            index: 'index.html',
            login: 'login.html',
            registro: 'registro.html',
            menu: 'menu.html',
            libros: 'libros.html',
            prestamos: 'prestamos.html',
            devoluciones: 'devoluciones.html',
            reportes: 'reportes.html'
        }
    };

    /**
     * Obtener configuración
     * Get configuration
     * @param {string} key - Clave de configuración
     * @returns {any}
     */
    static get(key) {
        const keys = key.split('.');
        let value = this.settings;
        
        for (const k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = value[k];
            } else {
                return null;
            }
        }
        
        return value;
    }
}


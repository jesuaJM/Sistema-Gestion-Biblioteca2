/**
 * ReporteController - Controlador para Reportes
 * Report Controller
 * 
 * Patrón MVC: Controla la lógica de negocio de reportes
 * MVC Pattern: Controls report business logic
 * 
 * Caso de uso relacionado: Generar reportes
 * Related use case: Generate reports
 * 
 * @class ReporteController
 */
class ReporteController {
    /**
     * Constructor del controlador
     * Controller constructor
     * @param {LibroDAO} libroDAO - DAO de libros
     * @param {PrestamoDAO} prestamoDAO - DAO de préstamos
     * @param {ReporteView} reporteView - Vista de reportes
     */
    constructor(libroDAO, prestamoDAO, reporteView) {
        this.libroDAO = libroDAO;
        this.prestamoDAO = prestamoDAO;
        this.reporteView = reporteView;
    }

    /**
     * Inicializar controlador
     * Initialize controller
     */
    init() {
        this.generarReportes();
    }

    /**
     * Generar y mostrar reportes
     * Generate and display reports
     */
    generarReportes() {
        const libros = this.libroDAO.getAll();
        const prestamos = this.prestamoDAO.getAll();
        const prestamosActivos = this.prestamoDAO.getActive();
        const prestamosVencidos = this.prestamoDAO.getOverdue();
        
        // Calcular estadísticas
        const estadisticas = {
            totalLibros: libros.length,
            librosDisponibles: libros.filter(l => l.disponible).length,
            prestamosActivos: prestamosActivos.length,
            prestamosVencidos: prestamosVencidos.length
        };
        
        this.reporteView.renderEstadisticas(estadisticas);
        
        // Calcular libros más prestados
        const librosPrestados = this.calcularLibrosMasPrestados(libros, prestamos);
        this.reporteView.renderLibrosPrestados(librosPrestados);
    }

    /**
     * Calcular libros más prestados
     * Calculate most borrowed books
     * @param {Libro[]} libros - Lista de libros
     * @param {Prestamo[]} prestamos - Lista de préstamos
     * @returns {Array} - Array de objetos {titulo, autor, vecesPrestado}
     */
    calcularLibrosMasPrestados(libros, prestamos) {
        const contador = {};
        
        prestamos.forEach(prestamo => {
            const libroId = prestamo.libroId;
            if (!contador[libroId]) {
                contador[libroId] = 0;
            }
            contador[libroId]++;
        });
        
        const resultado = Object.keys(contador).map(libroId => {
            const libro = libros.find(l => l.id === parseInt(libroId));
            return {
                titulo: libro ? libro.titulo : 'N/A',
                autor: libro ? libro.autor : 'N/A',
                vecesPrestado: contador[libroId]
            };
        });
        
        // Ordenar por veces prestado (descendente)
        resultado.sort((a, b) => b.vecesPrestado - a.vecesPrestado);
        
        return resultado.slice(0, 10); // Top 10
    }
}


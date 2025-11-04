/**
 * ReporteView - Vista para Reportes
 * Report View
 * 
 * Patrón MVC: Maneja la presentación de reportes y estadísticas
 * MVC Pattern: Handles report and statistics presentation
 * 
 * Caso de uso relacionado: Generar reportes
 * Related use case: Generate reports
 * 
 * @class ReporteView
 */
class ReporteView {
    /**
     * Renderizar estadísticas principales
     * Render main statistics
     * @param {Object} estadisticas - Objeto con estadísticas
     * @param {number} estadisticas.totalLibros - Total de libros
     * @param {number} estadisticas.librosDisponibles - Libros disponibles
     * @param {number} estadisticas.prestamosActivos - Préstamos activos
     * @param {number} estadisticas.prestamosVencidos - Préstamos vencidos
     */
    renderEstadisticas(estadisticas) {
        document.getElementById('totalLibros').textContent = estadisticas.totalLibros || 0;
        document.getElementById('librosDisponibles').textContent = estadisticas.librosDisponibles || 0;
        document.getElementById('prestamosActivos').textContent = estadisticas.prestamosActivos || 0;
        document.getElementById('prestamosVencidos').textContent = estadisticas.prestamosVencidos || 0;
    }

    /**
     * Renderizar tabla de libros más prestados
     * Render most borrowed books table
     * @param {Array} librosPrestados - Array de objetos {titulo, autor, vecesPrestado}
     */
    renderLibrosPrestados(librosPrestados) {
        const tbody = document.getElementById('tbodyLibrosPrestados');
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        if (librosPrestados.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" style="text-align: center;">No hay datos disponibles / No data available</td></tr>';
            return;
        }
        
        librosPrestados.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.titulo}</td>
                <td>${item.autor}</td>
                <td>${item.vecesPrestado}</td>
            `;
            tbody.appendChild(tr);
        });
    }
}


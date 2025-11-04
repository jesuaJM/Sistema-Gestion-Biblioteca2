/**
 * DevolucionView - Vista para Devoluciones
 * Return View
 * 
 * Patrón MVC: Maneja la presentación de datos de devoluciones
 * MVC Pattern: Handles return data presentation
 * 
 * Caso de uso relacionado: Registrar devolución
 * Related use case: Register return
 * 
 * @class DevolucionView
 */
class DevolucionView {
    /**
     * Renderizar tabla de devoluciones pendientes
     * Render pending returns table
     * @param {Prestamo[]} prestamos - Lista de préstamos activos
     * @param {Libro[]} libros - Lista de libros para referencia
     */
    renderDevoluciones(prestamos, libros) {
        const tbody = document.getElementById('tbodyDevoluciones');
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        if (prestamos.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No hay devoluciones pendientes / No pending returns</td></tr>';
            return;
        }
        
        prestamos.forEach(prestamo => {
            const libro = libros.find(l => l.id === prestamo.libroId);
            const fechaEsperada = new Date(prestamo.fechaEsperada).toLocaleDateString();
            const fechaPrestamo = new Date(prestamo.fechaPrestamo).toLocaleDateString();
            const hoy = new Date();
            const vencido = prestamo.isOverdue();
            
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${prestamo.id}</td>
                <td>${libro ? libro.titulo : 'N/A'}</td>
                <td>${prestamo.usuario}</td>
                <td>${fechaPrestamo}</td>
                <td>${fechaEsperada} ${vencido ? '(Vencido / Overdue)' : ''}</td>
                <td>${vencido ? 'Vencido / Overdue' : 'Pendiente / Pending'}</td>
                <td>
                    <button class="btn btn-primary" onclick="devolucionController.procesar(${prestamo.id})">Procesar Devolución</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    /**
     * Mostrar mensaje de error
     * Show error message
     * @param {string} mensaje - Mensaje de error
     */
    showError(mensaje) {
        alert(mensaje);
    }

    /**
     * Mostrar mensaje de éxito
     * Show success message
     * @param {string} mensaje - Mensaje de éxito
     */
    showSuccess(mensaje) {
        alert(mensaje);
    }
}


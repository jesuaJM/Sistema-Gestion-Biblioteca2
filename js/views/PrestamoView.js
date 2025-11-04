/**
 * PrestamoView - Vista para Préstamos
 * Loan View
 * 
 * Patrón MVC: Maneja la presentación de datos de préstamos
 * MVC Pattern: Handles loan data presentation
 * 
 * Caso de uso relacionado: Registrar préstamo
 * Related use case: Register loan
 * 
 * @class PrestamoView
 */
class PrestamoView {
    /**
     * Renderizar tabla de préstamos
     * Render loans table
     * @param {Prestamo[]} prestamos - Lista de préstamos
     * @param {Libro[]} libros - Lista de libros para referencia
     */
    renderPrestamos(prestamos, libros) {
        const tbody = document.getElementById('tbodyPrestamos');
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        if (prestamos.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No hay préstamos registrados / No loans registered</td></tr>';
            return;
        }
        
        prestamos.forEach(prestamo => {
            const libro = libros.find(l => l.id === prestamo.libroId);
            const fechaPrestamo = new Date(prestamo.fechaPrestamo).toLocaleDateString();
            const fechaDevolucion = prestamo.fechaDevolucion ? new Date(prestamo.fechaDevolucion).toLocaleDateString() : '-';
            
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${prestamo.id}</td>
                <td>${libro ? libro.titulo : 'N/A'}</td>
                <td>${prestamo.usuario}</td>
                <td>${fechaPrestamo}</td>
                <td>${fechaDevolucion}</td>
                <td>${prestamo.activo ? 'Activo / Active' : 'Devuelto / Returned'}</td>
                <td>
                    ${prestamo.activo ? `<button class="btn btn-secondary" onclick="prestamoController.procesarDevolucion(${prestamo.id})">Devolver</button>` : ''}
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    /**
     * Cargar libros en select para préstamo
     * Load books in select for loan
     * @param {Libro[]} libros - Lista de libros disponibles
     */
    loadLibrosInSelect(libros) {
        const select = document.getElementById('prestamoLibro');
        if (!select) return;
        
        select.innerHTML = '<option value="">Seleccionar libro... / Select book...</option>';
        libros.filter(l => l.disponible).forEach(libro => {
            const option = document.createElement('option');
            option.value = libro.id;
            option.textContent = `${libro.titulo} - ${libro.autor}`;
            select.appendChild(option);
        });
    }

    /**
     * Mostrar modal de préstamo
     * Show loan modal
     */
    showModal() {
        const modal = document.getElementById('modalPrestamo');
        if (modal) {
            modal.style.display = 'block';
            document.getElementById('formPrestamo').reset();
        }
    }

    /**
     * Cerrar modal de préstamo
     * Close loan modal
     */
    closeModal() {
        const modal = document.getElementById('modalPrestamo');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    /**
     * Obtener datos del formulario
     * Get form data
     * @returns {Object}
     */
    getFormData() {
        return {
            libroId: parseInt(document.getElementById('prestamoLibro').value),
            usuario: document.getElementById('prestamoUsuario').value.trim(),
            fechaDevolucion: document.getElementById('fechaDevolucion').value
        };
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


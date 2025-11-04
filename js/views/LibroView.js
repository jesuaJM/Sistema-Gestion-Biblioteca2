/**
 * LibroView - Vista para Libros
 * Book View
 * 
 * Patrón MVC: Maneja la presentación de datos de libros
 * MVC Pattern: Handles book data presentation
 * 
 * Caso de uso relacionado: Consultar catálogo
 * Related use case: Consult catalog
 * 
 * @class LibroView
 */
class LibroView {
    /**
     * Renderizar tabla de libros
     * Render books table
     * @param {Libro[]} libros - Lista de libros
     */
    renderLibros(libros) {
        const tbody = document.getElementById('tbodyLibros');
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        if (libros.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No hay libros registrados / No books registered</td></tr>';
            return;
        }
        
        libros.forEach(libro => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${libro.id}</td>
                <td>${libro.titulo}</td>
                <td>${libro.autor}</td>
                <td>${libro.isbn}</td>
                <td>${libro.disponible ? 'Sí / Yes' : 'No'}</td>
                <td>
                    <button class="btn btn-secondary" onclick="libroController.editar(${libro.id})">Editar</button>
                    <button class="btn btn-secondary" onclick="libroController.eliminar(${libro.id})">Eliminar</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    /**
     * Mostrar modal de libro
     * Show book modal
     * @param {string} titulo - Título del modal
     * @param {Libro|null} libro - Datos del libro (null para nuevo)
     */
    showModal(titulo = 'Agregar Libro / Add Book', libro = null) {
        const modal = document.getElementById('modalLibro');
        if (!modal) return;
        
        document.getElementById('modalTitulo').textContent = titulo;
        
        if (libro) {
            document.getElementById('titulo').value = libro.titulo;
            document.getElementById('autor').value = libro.autor;
            document.getElementById('isbn').value = libro.isbn;
        } else {
            document.getElementById('formLibro').reset();
        }
        
        modal.style.display = 'block';
    }

    /**
     * Cerrar modal de libro
     * Close book modal
     */
    closeModal() {
        const modal = document.getElementById('modalLibro');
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
            titulo: document.getElementById('titulo').value.trim(),
            autor: document.getElementById('autor').value.trim(),
            isbn: document.getElementById('isbn').value.trim()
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


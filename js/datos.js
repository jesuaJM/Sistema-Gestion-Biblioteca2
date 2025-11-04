// Datos del Sistema de Biblioteca
// Library System Data

// Esta función puede ser usada para cargar datos iniciales o desde una API
// This function can be used to load initial data or from an API

// Ejemplo de datos de libros / Example book data
const datosEjemploLibros = [
    {
        id: 1,
        titulo: 'El Quijote',
        autor: 'Miguel de Cervantes',
        isbn: '978-84-376-0494-7',
        disponible: true
    },
    {
        id: 2,
        titulo: 'Cien Años de Soledad',
        autor: 'Gabriel García Márquez',
        isbn: '978-84-376-0495-4',
        disponible: true
    },
    {
        id: 3,
        titulo: '1984',
        autor: 'George Orwell',
        isbn: '978-84-376-0496-1',
        disponible: true
    }
];

// Ejemplo de datos de préstamos / Example loan data
const datosEjemploPrestamos = [
    {
        id: 1,
        libroId: 1,
        usuario: 'Juan Pérez',
        fechaPrestamo: '2024-01-15',
        fechaEsperada: '2024-02-15',
        fechaDevolucion: null,
        activo: false
    }
];

// Función para exportar datos / Function to export data
function exportarDatos() {
    const datos = {
        libros: libros,
        prestamos: prestamos,
        fechaExportacion: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'datos_biblioteca_' + new Date().toISOString().split('T')[0] + '.json';
    a.click();
}

// Función para importar datos / Function to import data
function importarDatos(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const datos = JSON.parse(e.target.result);
                if (datos.libros) {
                    libros = datos.libros;
                    guardarLibros();
                }
                if (datos.prestamos) {
                    prestamos = datos.prestamos;
                    guardarPrestamos();
                }
                alert('Datos importados correctamente / Data imported successfully');
                actualizarInterfaz();
            } catch (error) {
                alert('Error al importar datos / Error importing data: ' + error.message);
            }
        };
        reader.readAsText(file);
    }
}



// Obtener elementos del DOM
const modal = document.getElementById('modal');
const openModalBtn = document.getElementById('openModal');
const closeModal = document.getElementsByClassName('close')[0];
const form = document.getElementById('cotizacion-form');

// Abrir el modal al hacer clic en el botón
openModalBtn.onclick = function() {
    modal.style.display = 'flex'; // Mostrar el modal
}

// Cerrar el modal al hacer clic en la 'X'
closeModal.onclick = function() {
    modal.style.display = 'none';
}

// Cerrar el modal al hacer clic fuera del contenido del modal
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Manejar el envío del formulario
form.onsubmit = function(event) {
    event.preventDefault(); // Prevenir el envío por defecto del formulario

    // Mostrar mensaje de confirmación
    alert('Datos enviados correctamente');

    // Limpiar los campos del formulario
    form.reset();

    // Cerrar el modal automáticamente
    modal.style.display = 'none';
}

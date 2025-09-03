const flotante = document.getElementById('flotante');
const flotanteImagen = document.getElementById('flotanteImagen');
const fondoOscuro = document.getElementById('fondoOscuro');
const closeBtn = document.getElementById('closeBtn');
const ciudadList = document.querySelectorAll('.ciudad-list li');

// Elementos donde se mostrará la información (fuera del modal)
const telefonoEl = document.getElementById('telefono');
const direccionEl = document.getElementById('direccion');
const horarioEl = document.getElementById('horario');

// Mostrar ventana flotante al hacer clic en una ciudad
ciudadList.forEach(item => {
    item.addEventListener('click', function() {
        const imagen = this.getAttribute('data-imagen');
        const telefono = this.getAttribute('data-telefono');
        const direccion = this.getAttribute('data-direccion');
        const horario = this.getAttribute('data-horario');

        // Actualizar la imagen del modal
        flotanteImagen.src = imagen;
        flotante.style.display = 'block';
        fondoOscuro.style.display = 'block'; // Mostrar fondo oscuro

        // Actualizar la información debajo de los botones
        telefonoEl.textContent = `Teléfono: ${telefono}`;
        direccionEl.textContent = `Dirección: ${direccion}`;
        horarioEl.textContent = `Horario: ${horario}`;
    });
});

// Cerrar ventana flotante
closeBtn.addEventListener('click', function() {
    flotante.style.display = 'none';
    fondoOscuro.style.display = 'none'; // Ocultar fondo oscuro
});

// Cerrar ventana flotante si se hace clic fuera de la imagen
window.addEventListener('click', function(event) {
    if (event.target === fondoOscuro) {
        flotante.style.display = 'none';
        fondoOscuro.style.display = 'none';
    }
});

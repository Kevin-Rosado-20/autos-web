document.querySelector('.contact-form').addEventListener('submit', function(event) {
    // Evita que el formulario se envíe
    event.preventDefault();
    
    // Validar todos los campos del formulario
    const fields = ['nombre', 'apellido', 'tipo-doc', 'doc-id', 'ciudad', 'direccion', 'celular', 'email', 'mensaje', 'autorizacion'];
    let allValid = true;

    fields.forEach(field => {
        const input = document.getElementById(field);
        if (!input.value) {
            allValid = false; // Al menos un campo no es válido
            input.classList.add('error'); // Opcional: agregar clase de error si deseas estilizar el campo
        } else {
            input.classList.remove('error'); // Remover clase de error si el campo es válido
        }
    });

    if (allValid) {
        alert('Datos enviados');
        this.reset(); // Limpia todos los campos del formulario
    } else {
        alert('Por favor, completa todos los campos requeridos.'); // Mensaje de error
    }
});
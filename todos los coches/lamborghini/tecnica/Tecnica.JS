// Función para cambiar la imagen del coche según el color seleccionado
function changeCarColor(color) {
    var carImg = document.getElementById('carImg');
    
    // Cambiar la imagen del coche según el color elegido
    switch (color) {
        case 'naranja':
            carImg.src = 'imagenes-tecnica/Tecnica-Naranja.png';
            carImg.alt = '';
            break;
        case 'amarillo':
            carImg.src = 'imagenes-tecnica/Tecnica-Amarillo.png';
            carImg.alt = '';
            break;
        case 'azul-agua':
            carImg.src = 'imagenes-tecnica/Tecnica-Azul-Agua.png';
            carImg.alt = '';
            break;
        case 'azul':
            carImg.src = 'imagenes-tecnica/Tecnica-Azul-Cielo.png';
            carImg.alt = '';
            break;
        case 'blanco':
                carImg.src = 'imagenes-tecnica/Tecnica-Blanco.png';
                carImg.alt = '';
              break;
         case 'gris':
                carImg.src = 'imagenes-tecnica/Tecnica-Gris.png';
                carImg.alt = '';
             break;
        case 'marron':
                carImg.src = 'imagenes-tecnica/Tecnica-Marron.png';
                carImg.alt = '';
             break;
         case 'negro':
                carImg.src = 'imagenes-tecnica/Tenica-Negro.png';
                carImg.alt = '';
              break;
        default:
            carImg.src = 'imagenes-tecnica/Tecnica-Naranja.png';
            carImg.alt = '';
    }
}


var modal = document.getElementById("modal");
var openModalBtn = document.getElementById("openModalBtn");
var closeModal = document.getElementsByClassName("close")[0];

// Abrir modal al hacer clic en el botón
openModalBtn.onclick = function() {
    modal.style.display = "flex";
}

// Cerrar modal al hacer clic en la 'X'
closeModal.onclick = function() {
    modal.style.display = "none";
}

// Cerrar modal si se hace clic fuera del contenido
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

var modal = document.getElementById("modal");
var openModalBtn = document.getElementById("openModal");
var closeModal = document.getElementsByClassName("close")[0];

// Abrir modal al hacer clic en el botón
openModalBtn.onclick = function() {
    modal.style.display = "flex";
}

// Cerrar modal al hacer clic en la 'X'
closeModal.onclick = function() {
    modal.style.display = "none";
}

// Cerrar modal si se hace clic fuera del contenido
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
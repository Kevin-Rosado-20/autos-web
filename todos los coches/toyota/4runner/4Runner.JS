// Función para cambiar la imagen del coche según el color seleccionado
function changeCarColor(color) {
    var carImg = document.getElementById('carImg');
    
    // Cambiar la imagen del coche según el color elegido
    switch (color) {
        case 'blanco':
            carImg.src = 'imagenes-4runner/4.png';
            carImg.alt = '';
            break;
        case 'negro':
            carImg.src = 'imagenes-4runner/4Runner-Negro.png';
            carImg.alt = '';
            break;ssss
        case 'gris':
            carImg.src = 'imagenes-4runner/4Runner-Gris.png';
            carImg.alt = '';
            break;
    
        default:
            carImg.src = 'imagenes-4runner/4.png';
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
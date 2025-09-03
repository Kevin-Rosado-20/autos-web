// Función para cambiar la imagen del coche según el color seleccionado
function changeCarColor(color) {
    var carImg = document.getElementById('carImg');
    
    // Cambiar la imagen del coche según el color elegido
    switch (color) {
        case 'blanco':
            carImg.src = 'imagenes-coches-caracteristicas/Retoque-YARIS-SUPER-BLANCO.png';
            carImg.alt = 'Toyota Yaris Blanco';
            break;
        case 'plata':
            carImg.src = 'imagenes-coches-caracteristicas/Retoque-YARIS-GRIS-ARENA.png';
            carImg.alt = 'Toyota Yaris Plata';
            break;
        case 'negro':
            carImg.src = 'imagenes-coches-caracteristicas/Retoque-YARIS-NEGRO-MICA.png';
            carImg.alt = 'Toyota Yaris Negro';
            break;
        case 'rojo':
            carImg.src = 'imagenes-coches-caracteristicas/Retoque-YARIS-SUPER-ROJO.png';
            carImg.alt = 'Toyota Yaris Rojo';
            break;
        case 'azul':
            carImg.src = 'imagenes-coches-caracteristicas/Retoque-YARIS-AZUL-GRISACEO.png';
            carImg.alt = 'Toyota Yaris Azul';
            break;
        default:
            carImg.src = 'imagenes-coches-caracteristicas/Retoque-YARIS-SUPER-BLANCO.png';
            carImg.alt = 'Toyota Yaris Blanco';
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
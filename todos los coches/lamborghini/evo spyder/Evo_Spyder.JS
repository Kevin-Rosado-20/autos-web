// Función para cambiar la imagen del coche según el color seleccionado
function changeCarColor(color) {
    var carImg = document.getElementById('carImg');
    
    // Cambiar la imagen del coche según el color elegido
    switch (color) {
        case 'azul-cielo':
            carImg.src = 'imagenes-evo spyder/Evo_Spyder-Azul-cielo.png';
            carImg.alt = '';
            break;
        case 'verde':
            carImg.src = 'imagenes-evo spyder/Evo_Spyder-Verde.png';
            carImg.alt = '';
            break;
        case 'amarillo':
            carImg.src = 'imagenes-evo spyder/Evo_Spyder-Amarillo.png';
            carImg.alt = '';
            break;
        case 'blanco':
            carImg.src = 'imagenes-evo spyder/Evo_Spyder-Blanco.png';
            carImg.alt = '';
            break;
        case 'morado':
            carImg.src = 'imagenes-evo spyder/Evo_Spyder-Morado.png';
            carImg.alt = '';
            break;
         case 'azul':
                carImg.src = 'imagenes-evo spyder/Evo_Spyder-Azul.png';
                carImg.alt = '';
             break;
        default:
            carImg.src = 'imagenes-evo spyder/Evo_Spyder-Azul-cielo.png';
            carImg.alt = '';
            break;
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
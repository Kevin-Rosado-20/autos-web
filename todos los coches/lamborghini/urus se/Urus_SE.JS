// Función para cambiar la imagen del coche según el color seleccionado
function changeCarColor(color) {
    var carImg = document.getElementById('carImg');
    
    // Cambiar la imagen del coche según el color elegido
    switch (color) {
        case 'morado':
            carImg.src = 'imagenes-urus-se/Urus_SE-Morado.png';
            carImg.alt = '';
            break;
        case 'azul':
            carImg.src = 'imagenes-urus-se/Urus_SE-Azul.png';
            carImg.alt = '';
            break;
        case 'azul-cielo':
            carImg.src = 'imagenes-urus-se/Urus_SE-Azul-claro.png';
            carImg.alt = '';
            break;
        case 'naranja':
            carImg.src = 'imagenes-urus-se/Urus_SE-Naranja.png';
            carImg.alt = '';
            break;
        case 'negro':
            carImg.src = 'imagenes-urus-se/Urus_SE-Negro.png';
            carImg.alt = '';
            break;
         case 'blanco':
                carImg.src = 'imagenes-urus-se/Urus_SE-Blanco.png';
                carImg.alt = '';
             break;
         case 'verde':
                    carImg.src = 'imagenes-urus-se/Urus_SE-Verde.png';
                    carImg.alt = '';
              break;
         case 'verde-mango':
            carImg.src = 'imagenes-urus-se/Urus_SE-Verde_Mango.png';
            carImg.alt = '';
               break;
        default:
            carImg.src = 'imagenes-urus-se/Urus_SE-Morado.png';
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
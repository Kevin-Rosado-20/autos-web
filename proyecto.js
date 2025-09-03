function showCategory(category) {
    const categories = document.querySelectorAll('.category');
    categories.forEach(cat => {
        if (cat.id === category) {
            cat.style.display = 'flex';
        } else {
            cat.style.display = 'none';
        }
    });
}

function showAll() {
    const categories = document.querySelectorAll('.category');
    categories.forEach(cat => {
        cat.style.display = 'flex';
    });
}

function openPaymentOptions(model) {
    document.getElementById('car-model').innerText = model;
    document.getElementById('formas-pago').style.display = 'block';
    document.querySelector('.showroom-container').style.display = 'none';
}

function closePaymentOptions() {
    document.getElementById('formas-pago').style.display = 'none';
    document.querySelector('.showroom-container').style.display = 'block';
}


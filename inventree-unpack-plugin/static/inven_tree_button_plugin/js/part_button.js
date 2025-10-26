// Czekamy, aż strona się w pełni załaduje
document.addEventListener("DOMContentLoaded", function() {
    // Szukamy miejsca przy nazwie części
    let nameElement = document.querySelector('h1.part-name');
    if (nameElement) {
        // Tworzymy przycisk
        let button = document.createElement('button');
        button.className = 'btn btn-primary';
        button.style.marginLeft = '10px';
        button.textContent = 'Mój przycisk';

        // Dodajemy event
        button.addEventListener('click', function() {
            alert('Kliknąłeś przycisk przy części!');
        });

        // Dodajemy przycisk obok nazwy
        nameElement.parentNode.insertBefore(button, nameElement.nextSibling);
    }
});
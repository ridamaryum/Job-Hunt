const toggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const dropdowns = document.querySelectorAll('.dropdown');

toggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

dropdowns.forEach(dropdown => {
    dropdown.addEventListener('click', function(e) {
        if (window.innerWidth <= 900) {
            e.preventDefault();
            this.classList.toggle('active');
        }
    });
});

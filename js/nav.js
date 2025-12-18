const nav = document.querySelector('nav');
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('nav-links');

if (nav && toggle && navLinks) {
    toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', isOpen);
    });
}

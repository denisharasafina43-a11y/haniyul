// Fade-in saat discroll
const fadeElements = document.querySelectorAll('.fade-in');

function checkFade() {
    fadeElements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            el.classList.add('show');
        }
    });
}

// jalankan saat scroll
window.addEventListener('scroll', checkFade);

// jalankan saat pertama kali load
window.addEventListener('load', checkFade);

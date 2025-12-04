// Intersection Observer para detectar imágenes que entran en viewport
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Cuando el elemento entra al viewport, añadir la clase visible
            entry.target.classList.add('visible');
        } else {
            // Remover cuando sale (para que se repita al subir)
            entry.target.classList.remove('visible');
        }
    });
}, observerOptions);

// Cuando el DOM está listo, observar los divs con animación
document.addEventListener('DOMContentLoaded', () => {
    // Observar directamente los divs con animate-left o animate-right
    const animatedElements = document.querySelectorAll('.animate-left, .animate-right');
    
    animatedElements.forEach(element => {
        // Observar desde el inicio
        observer.observe(element);
        
        // Verificar inmediatamente si ya está en viewport (para elementos visibles al cargar)
        const rect = element.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInViewport) {
            element.classList.add('visible');
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const targets = document.querySelectorAll('.scroll-target');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // When the element is in view
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing the element after it has become visible
                observer.unobserve(entry.target);
            }
        });
    }, {
        // Options: start the animation when the element is 10% in view
        rootMargin: '0px',
        threshold: 0.1
    });

    // Observe each target element
    targets.forEach(target => {
        observer.observe(target);
    });
});

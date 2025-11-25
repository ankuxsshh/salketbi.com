
// Get the scroll to top button
const lawScrollTopBtn = document.getElementById('lawScrollTopBtn');

// Show/hide button on scroll
window.addEventListener('scroll', function () {
    if (window.pageYOffset > 300) {
        lawScrollTopBtn.classList.add('law-scroll-visible');
    } else {
        lawScrollTopBtn.classList.remove('law-scroll-visible');
    }
});

// Scroll to top when clicked
lawScrollTopBtn.addEventListener('click', function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

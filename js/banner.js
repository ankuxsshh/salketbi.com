// ============================================
// HERO SLIDER FUNCTIONALITY
// ============================================

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.slider-dot');
let slideInterval;

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    if (n >= slides.length) currentSlide = 0;
    if (n < 0) currentSlide = slides.length - 1;

    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function changeSlide(n) {
    currentSlide += n;
    showSlide(currentSlide);
    resetInterval();
}

function goToSlide(n) {
    currentSlide = n;
    showSlide(currentSlide);
    resetInterval();
}

function autoSlide() {
    currentSlide++;
    showSlide(currentSlide);
}

function resetInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(autoSlide, 5000);
}

// Auto-advance slides every 5 seconds
slideInterval = setInterval(autoSlide, 5000);

// Initialize slider
showSlide(currentSlide);
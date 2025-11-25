// Get elements
const track = document.getElementById('testimonialTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const cards = document.querySelectorAll('.testimonial-card');

let currentIndex = 0;
let autoSlideInterval;
const autoSlideDelay = 4000; // 4 seconds

// Calculate how many cards to show based on screen width
function getCardsToShow() {
    const width = window.innerWidth;
    if (width <= 768) return 1;
    if (width <= 1024) return 2;
    return 3;
}

// Update slider position
function updateSlider() {
    const cardsToShow = getCardsToShow();
    const cardWidth = cards[0].offsetWidth;
    const gap = 30;
    const offset = -(currentIndex * (cardWidth + gap));

    track.style.transform = `translateX(${offset}px)`;
    track.style.transition = 'transform 0.5s ease';
}

// Next slide
function nextSlide() {
    const cardsToShow = getCardsToShow();
    const maxIndex = cards.length - cardsToShow;

    currentIndex++;
    if (currentIndex > maxIndex) {
        currentIndex = 0;
    }

    updateSlider();
}

// Previous slide
function prevSlide() {
    const cardsToShow = getCardsToShow();
    const maxIndex = cards.length - cardsToShow;

    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = maxIndex;
    }

    updateSlider();
}

// Start auto slide
function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, autoSlideDelay);
}

// Stop auto slide
function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

// Reset auto slide (stop and start again)
function resetAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
}

// Event listeners for navigation buttons
nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoSlide();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
});

// Pause auto slide on hover
track.addEventListener('mouseenter', stopAutoSlide);
track.addEventListener('mouseleave', startAutoSlide);

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        updateSlider();
    }, 250);
});

// Touch support for mobile
let touchStartX = 0;
let touchEndX = 0;

track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoSlide();
});

track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
    startAutoSlide();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
}

// Initialize slider
updateSlider();
startAutoSlide();

// Pause auto slide when tab is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        stopAutoSlide();
    } else {
        startAutoSlide();
    }
});
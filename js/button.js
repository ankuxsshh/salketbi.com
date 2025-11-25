
// Horizontal scrolling functionality with RTL support
document.addEventListener('DOMContentLoaded', function () {
    // Initialize all horizontal scrolling sections
    initHorizontalScrolling('general-traditional-cards');
    initHorizontalScrolling('commercial-investment-cards');
    initHorizontalScrolling('digital-modern-cards');

    function initHorizontalScrolling(containerId) {
        const container = document.getElementById(containerId);
        const prevBtn = container.parentElement.querySelector('.scroll-button.prev');
        const nextBtn = container.parentElement.querySelector('.scroll-button.next');

        // Scroll amount (approximately 1.5 cards)
        const scrollAmount = 480;

        // Check if the document is RTL
        const isRTL = document.dir === 'rtl' || document.querySelector('html').dir === 'rtl';

        // Set scroll directions based on RTL/LTR
        const prevScrollAmount = isRTL ? scrollAmount : -scrollAmount;
        const nextScrollAmount = isRTL ? -scrollAmount : scrollAmount;

        prevBtn.addEventListener('click', function () {
            container.scrollBy({
                left: prevScrollAmount,
                behavior: 'smooth'
            });
        });

        nextBtn.addEventListener('click', function () {
            container.scrollBy({
                left: nextScrollAmount,
                behavior: 'smooth'
            });
        });

        // Hide/show buttons based on scroll position
        container.addEventListener('scroll', function () {
            updateButtonVisibility(container, prevBtn, nextBtn, isRTL);
        });

        // Initial button visibility
        updateButtonVisibility(container, prevBtn, nextBtn, isRTL);
    }

    function updateButtonVisibility(container, prevBtn, nextBtn, isRTL) {
        let scrollPosition, maxScroll;

        if (isRTL) {
            // For RTL, we need to calculate based on absolute values
            scrollPosition = Math.abs(container.scrollLeft);
            maxScroll = container.scrollWidth - container.clientWidth;
        } else {
            // For LTR, use normal scroll values
            scrollPosition = container.scrollLeft;
            maxScroll = container.scrollWidth - container.clientWidth;
        }

        // Show/hide previous button
        if (scrollPosition <= 10) {
            prevBtn.style.opacity = '0.5';
            prevBtn.style.pointerEvents = 'none';
        } else {
            prevBtn.style.opacity = '1';
            prevBtn.style.pointerEvents = 'auto';
        }

        // Show/hide next button
        if (scrollPosition >= maxScroll - 10) {
            nextBtn.style.opacity = '0.5';
            nextBtn.style.pointerEvents = 'none';
        } else {
            nextBtn.style.opacity = '1';
            nextBtn.style.pointerEvents = 'auto';
        }
    }
});

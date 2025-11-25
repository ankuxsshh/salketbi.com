const wrapper = document.querySelector('.news-cards-wrapper');
let scrollAmount = 0;

function slideCards(direction) {
    const cardWidth = document.querySelector('.news-card').offsetWidth + 20;
    const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;

    if (direction === 'next') scrollAmount += cardWidth;
    else scrollAmount -= cardWidth;

    if (scrollAmount < 0) scrollAmount = 0;
    if (scrollAmount > maxScroll) scrollAmount = maxScroll;

    wrapper.scrollTo({ left: scrollAmount, behavior: 'smooth' });
}

document.querySelector('.next-btn').onclick = () => slideCards('next');
document.querySelector('.prev-btn').onclick = () => slideCards('prev');

/* Auto Slide */
setInterval(() => slideCards('next'), 3000);
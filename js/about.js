document.addEventListener('DOMContentLoaded', function () {
    const aboutImageWrapper = document.querySelector('.about-image-wrapper');
    const aboutContent = document.querySelector('.about-content');

    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (aboutImageWrapper) {
        observer.observe(aboutImageWrapper);
    }

    if (aboutContent) {
        observer.observe(aboutContent);
    }

    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach((item, index) => {
        item.addEventListener('mouseenter', function () {
            this.style.transform = 'translateX(10px)';
        });

        item.addEventListener('mouseleave', function () {
            this.style.transform = 'translateX(0)';
        });
    });

    const readMoreBtn = document.querySelector('.read-more-btn');
    if (readMoreBtn) {
        readMoreBtn.addEventListener('click', function (e) {
            e.preventDefault();

            this.style.transform = 'translateY(-3px) scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateY(-3px) scale(1)';
            }, 150);

            setTimeout(() => {
                window.location.href = '#about-full';
            }, 300);
        });
    }

    const imageFrame = document.querySelector('.image-frame');
    if (imageFrame) {
        imageFrame.addEventListener('mouseenter', function () {
            const badge = document.querySelector('.experience-badge');
            if (badge) {
                badge.style.transform = 'scale(1.05)';
            }
        });

        imageFrame.addEventListener('mouseleave', function () {
            const badge = document.querySelector('.experience-badge');
            if (badge) {
                badge.style.transform = 'scale(1)';
            }
        });
    }

    document.addEventListener('scroll', function () {
        const scrolled = window.pageYOffset;
        const badge = document.querySelector('.experience-badge');

        if (badge) {
            badge.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
});
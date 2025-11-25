// ============================================
// MOBILE MENU FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navWrapper = document.querySelector('.nav-wrapper');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const body = document.body;
    const header = document.querySelector('header');

    // Toggle mobile menu
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function () {
            this.classList.toggle('active');
            navWrapper.classList.toggle('active');
            body.classList.toggle('menu-open');

            // Add elevated class to header when menu is open
            if (navWrapper.classList.contains('active')) {
                header.classList.add('menu-elevated');
            } else {
                header.classList.remove('menu-elevated');
            }
        });
    }

    // Close menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            if (window.innerWidth <= 768) {
                mobileMenuToggle.classList.remove('active');
                navWrapper.classList.remove('active');
                body.classList.remove('menu-open');
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (event) {
        const isClickInsideNav = navWrapper.contains(event.target);
        const isClickOnToggle = mobileMenuToggle.contains(event.target);

        if (!isClickInsideNav && !isClickOnToggle && navWrapper.classList.contains('active')) {
            mobileMenuToggle.classList.remove('active');
            navWrapper.classList.remove('active');
            body.classList.remove('menu-open');
        }
    });

    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            if (window.innerWidth > 768) {
                mobileMenuToggle.classList.remove('active');
                navWrapper.classList.remove('active');
                body.classList.remove('menu-open');
            }
        }, 250);
    });
});
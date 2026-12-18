/**
 * NOVA RGB — Mechanical Gaming Keyboard K87
 * Frontend Interactive Script
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    initMobileNavAutoClose();
});

/**
 * 1. Navbar Scroll Effect
 * Adds a slightly darker background and border when scrolled
 */
function initNavbarScroll() {
    const navbar = document.getElementById('mainNav');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.style.backgroundColor = 'rgba(8, 9, 13, 0.95)';
            navbar.style.borderBottomColor = 'rgba(139, 92, 246, 0.25)';
        } else {
            navbar.style.backgroundColor = 'rgba(8, 9, 13, 0.85)';
            navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.10)';
        }
    });
}

/**
 * 2. Mobile Menu Auto Close
 * Closes the Bootstrap collapsed menu when any nav-link is clicked on mobile
 */
function initMobileNavAutoClose() {
    const navLinks = document.querySelectorAll('.nav-link');
    const menuCollapse = document.getElementById('navMenu');
    z
    if (!menuCollapse) return;

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (menuCollapse.classList.contains('show')) {
                // Use Bootstrap's collapse method if available
                const bsCollapse = bootstrap.Collapse.getInstance(menuCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        });
    });
}

/* QL City LAN Series - shared navigation behaviour.
   Loaded by every page that has a nav. Each block is guarded, so pages
   without the relevant elements simply skip it. */
(function () {
    'use strict';

    // Mobile menu toggle
    var toggle = document.getElementById('mobileMenu');
    var links = document.getElementById('navLinks');

    if (toggle && links) {
        toggle.addEventListener('click', function () {
            links.classList.toggle('active');
        });

        // Close the panel after tapping any link inside it
        links.addEventListener('click', function (e) {
            if (e.target.closest('a')) {
                links.classList.remove('active');
            }
        });
    }

    // Shrink the fixed navbar once the page is scrolled (homepage only)
    var navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
    }
})();

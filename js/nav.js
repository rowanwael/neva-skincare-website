// nav.js - mobile menu toggle
// Add to every page, before </body>:  <script src="js/nav.js"></script>

(function () {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');

    if (!toggle || !nav) return;

    function setOpen(isOpen) {
        nav.classList.toggle('open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.textContent = isOpen ? '\u00D7' : '\u2630'; // × or ☰
    }

    toggle.addEventListener('click', function () {
        setOpen(!nav.classList.contains('open'));
    });

    // close after tapping a link
    nav.addEventListener('click', function (e) {
        if (e.target.closest('a')) setOpen(false);
    });

    // close with Esc
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setOpen(false);
    });

    // reset when the window is resized back to desktop
    window.addEventListener('resize', function () {
        if (window.innerWidth > 900) setOpen(false);
    });
})();

// shop page: tap the filter button to open and close the category list
(function () {
    const filter = document.querySelector('.filter');
    if (!filter) return;

    const button = filter.querySelector(':scope > button');
    const dropdown = filter.querySelector('.filter-dropdown');

    button.addEventListener('click', function () {
        filter.classList.toggle('open');
    });

    // close after choosing a category
    dropdown.addEventListener('click', function (e) {
        if (e.target.closest('button')) filter.classList.remove('open');
    });
})();
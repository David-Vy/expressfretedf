/* ============================================
   MENU JS - Lucas Frete
   Menu mobile toggle e overlay
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.header__toggle');
  var nav = document.querySelector('.header__nav');
  var overlay = document.querySelector('.mobile-overlay');
  var body = document.body;

  if (!toggle || !nav) return;

  function openMenu() {
    toggle.classList.add('active');
    nav.classList.add('open');
    if (overlay) overlay.classList.add('active');
    body.style.overflow = 'hidden';
  }

  function closeMenu() {
    toggle.classList.remove('active');
    nav.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
    body.style.overflow = '';
  }

  toggle.addEventListener('click', function () {
    if (nav.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (overlay) {
    overlay.addEventListener('click', closeMenu);
  }

  // Close menu when clicking nav links
  nav.querySelectorAll('.header__nav-link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
    }
  });

  // Close on resize to desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768 && nav.classList.contains('open')) {
      closeMenu();
    }
  });
});

/* ============================================================
   SOIFIA IMMOBILIER — script.js
   Vanilla JS | No dependencies
   ============================================================ */

(function () {
  'use strict';

  /* ------ NAVBAR scroll effect ------ */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  /* ------ BURGER MENU ------ */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const open = burger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
    });

    // Fermer sur clic lien
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('open');
        mobileMenu.classList.remove('open');
        burger.setAttribute('aria-expanded', false);
      });
    });
  }

  /* ------ SCROLL REVEAL ------ */
  const reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger effect via delay
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, (entry.target.dataset.delay || 0));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(el => observer.observe(el));
  } else {
    // Fallback pour anciens navigateurs
    reveals.forEach(el => el.classList.add('visible'));
  }

  /* ------ CONTACT FORM (soumission WhatsApp) ------ */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nom    = document.getElementById('c-nom')?.value.trim()    || '';
      const type   = document.getElementById('c-type')?.value          || '';
      const msg    = document.getElementById('c-message')?.value.trim()|| '';

      const typeLabel = type === 'construction' ? 'construction d\'une villa' :
                        type === 'renovation'   ? 'rénovation de maison' :
                        type === 'devis'        ? 'demande de devis' : 'projet immobilier';

      const text = encodeURIComponent(
        `Bonjour Soifia Immobilier ! 👋\n\nJe m'appelle *${nom || 'un(e) client(e)'}* et je souhaite discuter d'un projet de *${typeLabel}* aux Comores.\n\n${msg ? '📝 Détails : ' + msg + '\n\n' : ''}J'aimerais obtenir un devis et plus d'informations. Merci !`
      );

      window.open(`https://wa.me/255780969631?text=${text}`, '_blank');
    });
  }

  /* ------ Active nav link on scroll ------ */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a, .mobile-menu a');

  function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 100) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  /* ------ Smooth scroll pour fallback ------ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ------ Année footer ------ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();

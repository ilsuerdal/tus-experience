/**
 * TUS Experience front-end helpers
 */
(function () {
  'use strict';

  // Transparent header merges with hero at top; solid after scroll
  var nav = document.querySelector('.tus-nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Hero background crossfade — ~2.5s per frame
  var slides = document.querySelectorAll('.tus-hero__media img');
  if (slides.length > 1) {
    var idx = 0;
    slides[0].classList.add('is-active');
    setInterval(function () {
      slides[idx].classList.remove('is-active');
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add('is-active');
    }, 2500);
  } else if (slides.length === 1) {
    slides[0].classList.add('is-active');
  }

  // Soft reveal for sections
  var nodes = document.querySelectorAll('.tus-section, .tus-story, .tus-cat, .tus-step');
  if (!('IntersectionObserver' in window) || !nodes.length) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.transition = 'opacity .7s cubic-bezier(.22,1,.36,1), transform .7s cubic-bezier(.22,1,.36,1)';
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'none';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  nodes.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    io.observe(el);
  });
})();

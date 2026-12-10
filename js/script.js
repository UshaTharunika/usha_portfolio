// Mobile menu open/close
var menu = document.getElementById('menu');
var menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', function () {
  var open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    menu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', false);
  });
});

// Simple fade-in when a section scrolls into view
var items = document.querySelectorAll('.section .container > *');
items.forEach(function (el) { el.classList.add('fade'); });
var reveal = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target); }
  });
}, { threshold: 0.1 });
items.forEach(function (el) { reveal.observe(el); });

// Highlight the menu link of the section being viewed
var links = document.querySelectorAll('nav a');
var spy = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) {
      links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id); });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

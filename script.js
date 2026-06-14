// Nav scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 40
    ? 'rgba(13,15,20,0.98)'
    : 'rgba(13,15,20,0.85)';
});

// Mobile menu
const toggle = document.getElementById('navToggle');
const links  = document.querySelector('.nav__links');
toggle.addEventListener('click', () => links.classList.toggle('open'));
document.querySelectorAll('.nav__links a').forEach(a =>
  a.addEventListener('click', () => links.classList.remove('open'))
);

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.skill-card, .project-card, .ia-card, .contato-card, .sobre__text, .sobre__card, .ia__disclaimer'
).forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Active nav link
const sections = document.querySelectorAll('section[id]');
const navAs    = document.querySelectorAll('.nav__links a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navAs.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--text)'
      : '';
  });
});

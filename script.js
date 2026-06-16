// ── THEME TOGGLE ──

const html    = document.documentElement;
const toggle  = document.querySelector('.theme-toggle');
const saved   = localStorage.getItem('theme');
const sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

html.setAttribute('data-theme', saved || (sysDark ? 'dark' : 'light'));

toggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ── SCROLL ANIMATIONS ──

const fadeObserver = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.12 }
);

document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

// ── ACTIVE NAV ──

const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-right a[href^="#"]');

const navObserver = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + e.target.id);
        });
      }
    });
  },
  { threshold: 0.4, rootMargin: '-10% 0px -55% 0px' }
);

sections.forEach(s => navObserver.observe(s));

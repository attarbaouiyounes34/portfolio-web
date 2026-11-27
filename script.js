/* Menu mobile, lien de navigation actif, année du pied de page. */

const toggle = document.getElementById('navToggle');
const nav = document.getElementById('siteNav');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

/* Surligne le lien de la section visible. */
const links = [...document.querySelectorAll('.site-nav__list a')];
const sections = links
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) =>
        link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`),
      );
    });
  },
  { rootMargin: '-40% 0px -55% 0px' },
);
sections.forEach((section) => observer.observe(section));

document.getElementById('year').textContent = new Date().getFullYear();

/* ============================================
   Animations discrètes
   ============================================ */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.getElementById('header');
const progress = document.getElementById('progress');

/* Ombre de l'en-tête et barre de progression de lecture */
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? window.scrollY / max : 0;
  header.classList.toggle('is-scrolled', window.scrollY > 8);
  progress.style.transform = `scaleX(${ratio})`;
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Apparition progressive des blocs (léger décalage entre éléments voisins) */
const revealGroups = [
  '.hero__text > *, .facts',
  '.section h2',
  '.prose',
  '.skills__group',
  '.project',
  '.list__item',
  '.timeline__item',
  '.contact__row, .section .button',
];

if (!reduceMotion) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );

  revealGroups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, index) => {
      el.classList.add('reveal');
      el.style.setProperty('--delay', `${Math.min(index, 5) * 70}ms`);
      revealObserver.observe(el);
    });
  });
}

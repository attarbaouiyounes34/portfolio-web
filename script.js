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

const masthead = document.querySelector('.masthead');
const toggle = masthead.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');

function setExpanded(expanded) {
  nav.inert = !expanded;
  toggle.setAttribute('aria-expanded', String(expanded));
}

setExpanded(false);
toggle.hidden = false;
toggle.addEventListener('click', () => setExpanded(nav.inert));

document.addEventListener('click', (event) => {
  if (!nav.inert && !masthead.contains(event.target)) setExpanded(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !nav.inert) {
    setExpanded(false);
    toggle.focus();
  }
});

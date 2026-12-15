// Main menu on narrow screens: a Menu button shows and hides the four links.
// Without this script the links simply show in the header, so nothing is ever out of reach.
(() => {
  const top = document.querySelector('.top');
  const btn = top && top.querySelector('.menu-btn');
  const nav = top && top.querySelector('nav');
  if (!btn || !nav) return;
  btn.hidden = false;
  top.classList.add('has-menu');
  const isOpen = () => btn.getAttribute('aria-expanded') === 'true';
  const set = open => { btn.setAttribute('aria-expanded', String(open)); top.classList.toggle('open', open); };
  btn.addEventListener('click', () => set(!isOpen()));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { set(false); btn.focus(); } });
  document.addEventListener('click', e => { if (isOpen() && !top.contains(e.target)) set(false); });
  top.addEventListener('focusout', e => { if (isOpen() && e.relatedTarget && !top.contains(e.relatedTarget)) set(false); });
  matchMedia('(min-width: 600px)').addEventListener('change', e => { if (e.matches) set(false); });
})();

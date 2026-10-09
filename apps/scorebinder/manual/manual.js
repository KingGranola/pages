(() => {
  const nav = document.querySelector('#manual-nav');
  const toggle = document.querySelector('.nav-toggle');
  const close = document.querySelector('.nav-close');
  const main = document.querySelector('main');
  const header = document.querySelector('header');
  if (!nav || !toggle || !close || !main || !header) return;
  document.documentElement.classList.add('js');
  toggle.hidden = false;
  close.hidden = false;
  nav.inert = true;

  function setOpen(open, returnFocus = true) {
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    nav.inert = !open;
    main.inert = open;
    header.inert = open;
    if (open) close.focus();
    else if (returnFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => setOpen(true));
  close.addEventListener('click', () => setOpen(false));
  nav.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    setOpen(false, false);
    const section = document.querySelector(link.getAttribute('href'));
    if (section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
      section.addEventListener('blur', () => section.removeAttribute('tabindex'), { once: true });
    }
  });
  document.addEventListener('click', (event) => {
    if (nav.classList.contains('is-open') && !nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (!nav.classList.contains('is-open')) return;
    if (event.key === 'Escape') setOpen(false);
    if (event.key !== 'Tab') return;
    const items = [...nav.querySelectorAll('button, a[href]')];
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  });
  const closedDetails = [];
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('details:not([open])').forEach((detail) => {
      closedDetails.push(detail); detail.open = true;
    });
  });
  window.addEventListener('afterprint', () => {
    closedDetails.splice(0).forEach((detail) => { detail.open = false; });
  });
})();

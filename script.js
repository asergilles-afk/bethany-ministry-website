const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
if (toggle && navigation) {
 toggle.addEventListener('click', () => {
  const open = navigation.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
 });
 document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
   navigation.classList.remove('is-open');
   toggle.setAttribute('aria-expanded', 'false');
   toggle.setAttribute('aria-label', 'Open menu');
  }
 });
}

const panels = document.querySelector('[data-calendar-panels]');
if (panels) {
 const months = Array.from(panels.querySelectorAll('.calendar-panel'));
 panels.addEventListener('click', event => {
  const step = event.target.closest('[data-calendar-step]');
  if (!step) return;
  const current = step.closest('.calendar-panel');
  const next = months[months.indexOf(current) + Number(step.dataset.calendarStep)];
  if (!next) return;
  current.hidden = true;
  next.hidden = false;
  next.scrollIntoView({ block: 'nearest' });
 });
}

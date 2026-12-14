const contents = document.querySelector('.note-toc details');
const desktop = window.matchMedia('(min-width: 900px)');
const sections = Array.from(contents.querySelectorAll('a'), link => ({
  link,
  heading: document.getElementById(link.hash.slice(1))
})).filter(section => section.heading);

function setContentsLayout() {
  contents.open = desktop.matches;
}

setContentsLayout();
desktop.addEventListener('change', setContentsLayout);
contents.addEventListener('click', event => {
  if (!desktop.matches && event.target.closest('a')) contents.open = false;
});

let current;
function markSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const active = sections.filter(section => atEnd || section.heading.getBoundingClientRect().top <= 120).pop() || sections[0];
  if (!active || active === current) return;
  if (current) current.link.removeAttribute('aria-current');
  active.link.setAttribute('aria-current', 'location');
  current = active;
}

markSection();
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);

// Keep primary links and all posts accessible if JavaScript is disabled.
const menu = document.querySelector('#menu');
const links = document.querySelector('#navLinks');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector('nav').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
matchMedia('(max-width: 740px)').addEventListener('change', () => setMenu(false));

const filters = document.querySelectorAll('.filters button');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  const topic = button.dataset.cat;
  document.querySelectorAll('.archive .story').forEach(story => {
    story.hidden = topic !== 'all' && topic !== story.dataset.cat;
  });
}));

const dialog = document.querySelector('dialog');
if (dialog) {
  const image = dialog.querySelector('img');
  document.querySelectorAll('.gallery-item').forEach(button => {
    button.addEventListener('click', () => {
      const thumbnail = button.querySelector('img');
      image.alt = thumbnail.alt;
      image.src = thumbnail.src;
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}
document.documentElement.classList.add('enhanced');

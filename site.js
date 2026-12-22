'use strict';
const menu = document.querySelector('.menu');
const nav = document.querySelector('#main-nav');
function toggleNavigation(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menu.addEventListener('click', () => toggleNavigation(!nav.classList.contains('open')));
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) toggleNavigation(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleNavigation(false);
    menu.focus();
  }
});
matchMedia('(max-width:735px)').addEventListener('change', () => toggleNavigation(false));

const projectDialog = document.querySelector('#case');
const content = document.querySelector('.case-content');
document.querySelectorAll('[data-detail]').forEach((button) => {
  button.addEventListener('click', () => {
    const detail = document.getElementById(button.dataset.detail);
    content.replaceChildren(detail.content.cloneNode(true));
    projectDialog.showModal();
    projectDialog.scrollTop = 0;
  });
});
projectDialog.addEventListener('click', (event) => {
  if (event.target === projectDialog) projectDialog.close();
});

const copyButton = document.querySelector('.copy');
const message = document.querySelector('#copy-message');
const email = document.querySelector('#email');
let hideFeedback;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(email.textContent);
    message.textContent = 'Email address copied';
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(email);
    message.textContent = 'Address selected. Use Copy to save it.';
  }
  clearTimeout(hideFeedback);
  hideFeedback = setTimeout(() => { message.textContent = ''; }, 2800);
});

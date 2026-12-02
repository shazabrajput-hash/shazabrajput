'use strict';

const html = document.documentElement;
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
const languageButton = document.querySelector('.language');
const translations = [...document.querySelectorAll('[data-ur]')].map(element => ({
  element,
  english: element.textContent,
  romanUrdu: element.dataset.ur
}));
let currentLanguage = 'en';

function setLanguage(language) {
  currentLanguage = language;
  const romanUrdu = language === 'ur-Latn';
  html.lang = language;
  translations.forEach(({ element, english, romanUrdu: translation }) => {
    element.textContent = romanUrdu ? translation : english;
  });
  languageButton.textContent = romanUrdu ? 'EN' : 'RU';
  languageButton.setAttribute('aria-label', romanUrdu ? 'Switch to English' : 'Switch to Roman Urdu');
  nav.setAttribute('aria-label', romanUrdu ? 'Website navigation' : 'Main navigation');
}

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

html.classList.add('js');
languageButton.hidden = false;
let preferredLanguage;
try {
  preferredLanguage = localStorage.getItem('portfolio-language');
} catch {
  // Language switching still works when storage is blocked.
}
setLanguage(preferredLanguage === 'ur-Latn' ? 'ur-Latn' : 'en');

languageButton.addEventListener('click', () => {
  setLanguage(currentLanguage === 'en' ? 'ur-Latn' : 'en');
  try {
    localStorage.setItem('portfolio-language', currentLanguage);
  } catch {
    // Keep the selection for this page visit.
  }
});
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') === 'false'));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

function openProjectFromHash() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}

document.querySelectorAll('.project a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById(link.hash.slice(1)).open = true;
  });
});
window.addEventListener('hashchange', openProjectFromHash);
openProjectFromHash();

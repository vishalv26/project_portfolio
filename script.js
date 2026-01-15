// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const primaryNav = document.getElementById('primary-nav');
const themeToggle = document.getElementById('theme-toggle');
const body = document.documentElement;

navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  const nowHidden = primaryNav.getAttribute('aria-hidden') === 'false';
  primaryNav.setAttribute('aria-hidden', String(nowHidden ? 'true' : 'false'));
});

// Theme toggle (persisted)
function applyTheme(theme){
  if(theme === 'dark'){
    body.setAttribute('data-theme','dark');
    themeToggle.setAttribute('aria-pressed','true');
  } else {
    body.removeAttribute('data-theme');
    themeToggle.setAttribute('aria-pressed','false');
  }
}
const saved = localStorage.getItem('theme');
applyTheme(saved);
themeToggle.addEventListener('click', () => {
  const current = body.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Project modal (accessible)
const projectCards = Array.from(document.querySelectorAll('.project-card'));
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalClose = document.getElementById('modal-close');
let lastFocused = null;

function openModal(title, desc){
  lastFocused = document.activeElement;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  try{ modal.showModal(); } catch(e){ modal.setAttribute('open',''); }
  modalClose.focus();
}
function closeModal(){
  try{ modal.close(); } catch(e){ modal.removeAttribute('open'); }
  if(lastFocused) lastFocused.focus();
}

projectCards.forEach(card => {
  function handler(){
    openModal(card.dataset.title, card.dataset.desc);
  }
  card.addEventListener('click', handler);
  card.addEventListener('keydown', (e) => {
    if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); }
  });
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('keydown', (e) => {
  if(e.key === 'Escape') closeModal();
});

// close modal when clicking outside content (for browsers not supporting dialog clickOutside)
modal.addEventListener('click', (e) => {
  if(e.target === modal) closeModal();
});

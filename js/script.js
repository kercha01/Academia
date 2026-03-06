const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const scrollTopButton = document.querySelector('.scroll-top');
const yearEl = document.querySelector('#year');

function updateYear() {
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

function toggleNav() {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
}

function closeNav() {
  if (mainNav.classList.contains('open')) {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
}

let lastScrollY = window.scrollY;

function handleScroll() {
  const showAt = 320;
  const currentY = window.scrollY;

  // scroll top button
  if (currentY > showAt) {
    scrollTopButton.classList.add('visible');
  } else {
    scrollTopButton.classList.remove('visible');
  }

  // hide header on scroll down, show on scroll up
  const header = document.querySelector('.site-header');
  if (header) {
    if (currentY > lastScrollY && currentY > 100) {
      header.classList.add('hide');
    } else {
      header.classList.remove('hide');
    }
  }

  lastScrollY = currentY;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = form.querySelector('.form-status');

  if (status) {
    status.textContent = 'Enviando...';
  }

  setTimeout(() => {
    if (status) {
      status.textContent = 'Mensagem enviada! Entraremos em contato em breve.';
    }
    form.reset();
  }, 1200);

  return false;
}

function handleFaqToggle(event) {
  const button = event.currentTarget;
  const item = button.closest('.faq-item');
  const answer = item?.querySelector('.faq-answer');

  if (!item || !answer) return;

  const isOpen = item.classList.toggle('open');
  button.setAttribute('aria-expanded', String(isOpen));
  answer.hidden = !isOpen;
}

function openLightbox(src, alt) {
  const lightbox = document.getElementById('lightbox');
  const image = lightbox.querySelector('.lightbox__image');

  image.src = src;
  image.alt = alt;
  lightbox.classList.add('open');
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  const image = lightbox.querySelector('.lightbox__image');

  lightbox.classList.remove('open');
  image.src = '';
  image.alt = '';
}

function attachGalleryLightbox() {
  const images = document.querySelectorAll('.gallery img');
  images.forEach((img) => {
    img.addEventListener('click', () => {
      openLightbox(img.src, img.alt);
    });
  });

  const lightbox = document.getElementById('lightbox');
  const closeButton = lightbox.querySelector('.lightbox__close');

  closeButton.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeLightbox();
    }
  });
}

if (navToggle && mainNav) {
  navToggle.addEventListener('click', toggleNav);

  // Close mobile nav when a link is clicked
  const navLinks = mainNav.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeNav();
    });
  });
}

if (scrollTopButton) {
  scrollTopButton.addEventListener('click', scrollToTop);
  window.addEventListener('scroll', handleScroll);
}

window.addEventListener('DOMContentLoaded', () => {
  updateYear();
  handleScroll();

  const faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach((button) => {
    button.addEventListener('click', handleFaqToggle);
  });

  attachGalleryLightbox();
});

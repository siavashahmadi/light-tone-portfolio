// Lightbox open/close for photography section

const FOCUSABLE = 'button:not(:disabled), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function initPhotoLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lightboxImage = lightbox.querySelector('.lightbox__image');
  const closeBtn = lightbox.querySelector('.lightbox__close');
  const prevBtn = lightbox.querySelector('.lightbox__prev');
  const nextBtn = lightbox.querySelector('.lightbox__next');
  const counter = lightbox.querySelector('.lightbox__counter');
  const photoButtons = Array.from(document.querySelectorAll('.photo-strip__item'));

  if (!photoButtons.length) return;

  let currentIndex = 0;
  let isOpen = false;
  let previouslyFocusedElement = null;

  function updateImage() {
    const btn = photoButtons[currentIndex];
    lightboxImage.src = btn.dataset.src;
    lightboxImage.alt = btn.dataset.alt || '';
    counter.textContent = `${currentIndex + 1} / ${photoButtons.length}`;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === photoButtons.length - 1;
  }

  function open(index) {
    previouslyFocusedElement = document.activeElement;
    currentIndex = index;
    updateImage();
    lightbox.removeAttribute('hidden');
    lightbox.classList.add('lightbox--active');
    if (reducedMotion) lightbox.style.opacity = '1';
    document.body.style.overflow = 'hidden';
    isOpen = true;
    requestAnimationFrame(() => closeBtn.focus());
  }

  function close() {
    lightbox.setAttribute('hidden', '');
    lightbox.classList.remove('lightbox--active');
    document.body.style.overflow = '';
    isOpen = false;
    previouslyFocusedElement?.focus();
  }

  function goNext() {
    if (currentIndex < photoButtons.length - 1) {
      currentIndex++;
      updateImage();
    }
  }

  function goPrev() {
    if (currentIndex > 0) {
      currentIndex--;
      updateImage();
    }
  }

  function trapFocus(e) {
    const focusable = Array.from(lightbox.querySelectorAll(FOCUSABLE));
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  // Photo buttons open lightbox
  photoButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => open(index));
  });

  // Close button
  closeBtn.addEventListener('click', close);

  // Nav buttons
  prevBtn.addEventListener('click', goPrev);
  nextBtn.addEventListener('click', goNext);

  // Click outside image to close
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  // Keyboard handling
  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;

    switch (e.key) {
      case 'Escape':
        close();
        break;
      case 'ArrowLeft':
        goPrev();
        break;
      case 'ArrowRight':
        goNext();
        break;
      case 'Tab':
        trapFocus(e);
        break;
    }
  });
}

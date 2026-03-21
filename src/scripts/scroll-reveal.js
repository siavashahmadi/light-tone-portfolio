// Intersection Observer — scroll-triggered reveals

export function initScrollReveal() {
  // Bail if reduced motion — CSS already shows elements at full opacity
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length === 0) return;

  // Assign stagger indices to sibling .reveal elements
  assignStaggerIndices(revealElements);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

function assignStaggerIndices(elements) {
  let currentParent = null;
  let siblingIndex = 0;

  elements.forEach((el) => {
    if (el.parentElement !== currentParent) {
      currentParent = el.parentElement;
      siblingIndex = 0;
    }
    el.style.setProperty('--reveal-index', siblingIndex);
    siblingIndex++;
  });
}

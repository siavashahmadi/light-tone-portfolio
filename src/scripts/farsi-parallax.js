// Subtle parallax on Farsi watermark elements

export function initFarsiParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const watermarks = document.querySelectorAll('.farsi-watermark');
  if (watermarks.length === 0) return;

  const PARALLAX_FACTOR = 0.15;
  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      const scrollY = window.scrollY;

      watermarks.forEach((el) => {
        const section = el.closest('.section');
        if (!section) return;

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const viewportCenter = scrollY + window.innerHeight / 2;
        const sectionCenter = sectionTop + sectionHeight / 2;
        const offset = (viewportCenter - sectionCenter) * PARALLAX_FACTOR;

        const isCenter = el.classList.contains('farsi-watermark--center');
        if (isCenter) {
          el.style.transform = `translate(-50%, calc(-50% + ${offset}px))`;
        } else {
          el.style.transform = `translateY(calc(-50% + ${offset}px))`;
        }
      });

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

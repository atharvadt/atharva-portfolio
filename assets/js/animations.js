/* Scroll reveals, counters, card spotlight and scroll progress. */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Stagger index for child elements
  document.querySelectorAll('.reveal').forEach(section => {
    section.querySelectorAll('.pills, .about-chips, .project-grid, .cert-grid, .skill-groups').forEach(group => {
      [...group.children].forEach((child, i) => child.style.setProperty('--i', i));
    });
  });

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('visible', 'settled'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('visible');
        setTimeout(() => el.classList.add('settled'), 1400);
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  // Count-up numbers in the profile stats
  const counters = document.querySelectorAll('[data-count]');
  const format = (el, n) => { el.textContent = el.dataset.pad ? String(n).padStart(+el.dataset.pad, '0') : n; };
  const runCounter = el => {
    const target = +el.dataset.count;
    if (reduce) return format(el, target);
    const start = performance.now(), dur = 1200;
    const step = now => {
      const p = Math.min((now - start) / dur, 1);
      format(el, Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    format(el, 0);
    requestAnimationFrame(step);
  };
  counters.forEach(el => setTimeout(() => runCounter(el), 500));

  // Cursor spotlight on cards
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', e => {
      const card = e.target.closest && e.target.closest('.spot');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  // Scroll progress bar
  const bar = document.getElementById('progress');
  if (bar) {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();
  }
})();

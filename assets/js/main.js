/* Navigation: scroll-spy tabs, sliding indicator, back-to-top. */
(() => {
  const nav = document.getElementById('nav');
  const indicator = document.getElementById('navIndicator');
  const tabs = [...document.querySelectorAll('.nav-tab[data-section]')];
  const backTop = document.getElementById('backTop');
  if (!nav || !tabs.length) return;

  const sections = tabs.map(t => document.getElementById(t.dataset.section)).filter(Boolean);
  let current = tabs[0].dataset.section;

  function moveIndicator() {
    const active = tabs.find(t => t.dataset.section === current);
    if (!active || !indicator) return;
    indicator.style.width = active.offsetWidth + 'px';
    indicator.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  function setActive(id) {
    if (id === current && tabs.some(t => t.classList.contains('active'))) return;
    current = id;
    tabs.forEach(t => {
      const on = t.dataset.section === id;
      t.classList.toggle('active', on);
      if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
    });
    moveIndicator();
  }

  // Scroll-spy: the active tab is the last section whose top has passed ~35% of the viewport.
  let ticking = false;
  function spy() {
    ticking = false;
    const line = innerHeight * 0.35;
    let id = sections[0].id;
    for (const s of sections) if (s.getBoundingClientRect().top <= line) id = s.id;
    // At the very bottom, keep the last tab highlighted.
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = sections[sections.length - 1].id;
    // Above the first section (profile hero area) keep the first tab.
    setActive(id);
    if (backTop) backTop.classList.toggle('show', scrollY > 500);
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
  addEventListener('resize', () => { moveIndicator(); spy(); });

  // Smooth-scroll tab clicks (CSS scroll-padding handles the sticky header offset)
  tabs.forEach(tab => tab.addEventListener('click', e => {
    const target = document.getElementById(tab.dataset.section);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', '#' + tab.dataset.section);
    setActive(tab.dataset.section);
  }));

  // "Top" links
  document.querySelectorAll('a[href="#top"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: 'smooth' });
    history.replaceState(null, '', location.pathname);
  }));
  if (backTop) backTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  // Initial state (also honours a shared #section URL)
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);
  addEventListener('load', () => { moveIndicator(); spy(); });
  moveIndicator();
  spy();
})();

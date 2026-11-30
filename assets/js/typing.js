/* Typing effect for the role line in the profile card. */
(() => {
  const el = document.getElementById('typed');
  if (!el) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let words;
  try { words = JSON.parse(el.dataset.words || '[]'); } catch (e) { return; }
  if (!words.length) return;

  let w = 0, c = words[0].length, deleting = true;
  const tick = () => {
    const word = words[w];
    el.textContent = word.slice(0, c);
    let delay = deleting ? 38 : 85;
    if (!deleting && c === word.length) { deleting = true; delay = 1800; }
    else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
    else { c += deleting ? -1 : 1; }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2200); // first word shows statically, then starts cycling
})();

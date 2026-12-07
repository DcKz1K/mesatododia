(() => {
  const rail = document.querySelector('.conversa-trilho');
  const controls = document.querySelector('.conversa-controle');
  if (!rail || !controls || rail.children.length < 2) return;

  const count = rail.children.length;
  const [prev, next] = controls.querySelectorAll('button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  controls.append(toggle);
  let paused = motion.matches;
  let visible = false;
  let touching = false;
  let timer;

  function current() {
    return Math.round(rail.scrollLeft / rail.clientWidth);
  }
  function go(index) {
    rail.scrollTo({left: index * rail.clientWidth, behavior: motion.matches ? 'instant' : 'smooth'});
  }
  function schedule() {
    clearTimeout(timer);
    if (visible && !paused && !touching && !document.hidden) {
      timer = setTimeout(() => {
        go((current() + 1) % count);
        schedule();
      }, 8000);
    }
  }
  function refresh() {
    const index = current();
    controls.querySelector('output').textContent = (index + 1) + ' / ' + count;
    prev.disabled = index === 0;
    next.disabled = index === count - 1;
    schedule();
  }
  function updateToggle() {
    toggle.textContent = paused ? '▶' : 'Ⅱ';
    toggle.title = paused ? 'Iniciar troca automática' : 'Pausar troca automática';
    toggle.setAttribute('aria-label', toggle.title);
    schedule();
  }
  toggle.onclick = () => { paused = !paused; updateToggle(); };
  prev.onclick = () => go(current() - 1);
  next.onclick = () => go(current() + 1);
  rail.addEventListener('scroll', refresh, {passive:true});
  rail.addEventListener('pointerdown', () => { touching = true; schedule(); });
  const release = () => { if (touching) { touching = false; schedule(); } };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  window.addEventListener('resize', refresh);
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => { paused = motion.matches; updateToggle(); });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(rail);
  updateToggle();
  refresh();
})();

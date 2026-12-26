(() => {
  const tour = document.querySelector('[data-product-tour]');
  if (!tour) return;
  const laptop = tour.querySelector('[data-tour-laptop]');
  const phone = tour.querySelector('[data-tour-phone]');
  const tabs = [...tour.querySelectorAll('[data-tour-slide]')];
  const play = tour.querySelector('[data-tour-play]');
  const status = tour.querySelector('[data-tour-status]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const slides = [
    [
      ['joist-bay-fit-preview.webp', 'Joist-bay fit results showing opening dimensions, duct clearance, and parallel duct runs'],
      ['joist-bay-fit-preview.webp', 'Joist-bay fit check with a duct cross-section and clearance result']
    ],
    [
      ['ductbench-3d-ductwork-preview.webp', laptop.alt],
      ['ductbench-2d-duct-plan.webp', phone.alt]
    ],
    [
      ['current-report.webp', 'Branded DuctBench report pages with duct layouts, takeoffs, and equipment diagrams'],
      ['shot-pro-5.png', 'Mobile-sized view of a DuctBench ductwork report']
    ],
    [
      ['ductbench-type-3-connector.webp', 'Dimensioned Type 3 connector in DuctBench Duct Area and Takeoff'],
      ['ductbench-reducing-tee-phone.webp', 'Full DuctBench iPhone screen showing the rectangular reducing tee drawing, dimension fields, and bottom navigation']
    ]
  ];
  let active = 1;
  let playing = !motion.matches;
  let timer;
  let visible = !('IntersectionObserver' in window);
  let start;
  let transition = 0;
  tour.dataset.activeSlide = String(active);

  const cache = new Map();
  function load(src) {
    if (!cache.has(src)) {
      const img = new Image();
      img.src = src;
      cache.set(src, img.decode().catch(() => { cache.delete(src); }));
    }
    return cache.get(src);
  }
  function schedule() {
    clearTimeout(timer);
    if (playing && visible && !document.hidden) {
      timer = setTimeout(() => show((active + 1) % slides.length), 7000);
    }
  }
  function setPlaying(value) {
    playing = value;
    play.textContent = value ? 'Pause slideshow' : 'Play slideshow';
    schedule();
  }
  async function show(index, manual = false) {
    if (manual) setPlaying(false);
    const request = ++transition;
    const pair = slides[index];
    await Promise.all(pair.map(([src]) => load(src)));
    if (request !== transition) return;
    if (pair.every(([src]) => cache.has(src))) {
      for (const [screen, [src, alt]] of [[laptop, pair[0]], [phone, pair[1]]]) {
        screen.src = src;
        screen.alt = alt;
      }
      active = index;
      tour.dataset.activeSlide = String(index);
      tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
      if (manual) status.textContent = tabs[index].textContent;
    }
    schedule();
  }

  tabs.forEach((tab, index) => tab.addEventListener('click', () => show(index, true)));
  play.addEventListener('click', () => setPlaying(!playing));
  tour.addEventListener('touchstart', event => {
    const touch = event.changedTouches[0];
    start = [touch.clientX, touch.clientY];
  }, { passive: true });
  tour.addEventListener('touchend', event => {
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start[0];
    const dy = touch.clientY - start[1];
    start = null;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy)) {
      show((active + (dx < 0 ? 1 : -1) + slides.length) % slides.length, true);
    }
  }, { passive: true });
  tour.addEventListener('touchcancel', () => { start = null; }, { passive: true });
  motion.addEventListener('change', event => { if (event.matches) setPlaying(false); });
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, { threshold: .25 }).observe(tour);
  }
  tour.querySelector('.tour-controls').hidden = false;
  setPlaying(playing);
})();

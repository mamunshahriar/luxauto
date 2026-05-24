/* ═══════════════════════════════════════════════════════
   LUXAUTO — FEATURED SLIDER
   ═══════════════════════════════════════════════════════ */

(function () {
  const track    = document.getElementById('slider-track');
  const dotsWrap = document.getElementById('slider-dots');
  const prevBtn  = document.getElementById('slider-prev');
  const nextBtn  = document.getElementById('slider-next');
  if (!track) return;

  const featured = CARS.filter(c => c.featured);
  let current = 0;
  let autoTimer;

  /* ── Build slides ── */
  featured.forEach((car, i) => {
    const slide = document.createElement('div');
    slide.className = 'slider__slide';
    slide.innerHTML = `
      <div class="slider__slide-content">
        <div class="slider__slide-tag">${car.featuredTag || car.badge}</div>
        <h2 class="slider__slide-title">${car.brand}<br/>${car.model}</h2>
        <p class="slider__slide-desc">${car.desc.slice(0, 120)}…</p>
        <div class="slider__slide-price">${formatPrice(car.price)}</div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <button class="btn btn--primary slider-detail-btn" data-id="${car.id}">
            View Details <svg style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
          <a href="#preorder" class="btn btn--ghost">Pre-Order</a>
        </div>
        <div style="display:flex;gap:24px;margin-top:24px">
          <div><span style="font-family:var(--font-display);font-size:1.1rem;font-weight:700">${car.hp.toLocaleString()}<small style="font-size:0.6rem;color:var(--text-muted);margin-left:3px">HP</small></span></div>
          <div><span style="font-family:var(--font-display);font-size:1.1rem;font-weight:700">${car.speed}<small style="font-size:0.6rem;color:var(--text-muted);margin-left:3px">0-60</small></span></div>
          <div><span style="font-family:var(--font-display);font-size:1.1rem;font-weight:700">${car.topSpeed}<small style="font-size:0.6rem;color:var(--text-muted);margin-left:3px">TOP</small></span></div>
        </div>
      </div>
      <div class="slider__slide-visual">
        <div class="slider__slide-glow"></div>
        ${createCarSVG(car.color)}
      </div>
    `;
    track.appendChild(slide);

    /* Dot */
    const dot = document.createElement('button');
    dot.className = 'slider__dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  /* ── Navigate ── */
  function goTo(idx) {
    current = (idx + featured.length) % featured.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    document.querySelectorAll('.slider__dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
    resetAuto();
  }

  prevBtn?.addEventListener('click', () => goTo(current - 1));
  nextBtn?.addEventListener('click', () => goTo(current + 1));

  /* ── Auto-play ── */
  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }
  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }
  startAuto();

  /* ── Touch / swipe ── */
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) goTo(current + (dx < 0 ? 1 : -1));
  });

  /* ── Detail buttons ── */
  track.addEventListener('click', e => {
    const btn = e.target.closest('.slider-detail-btn');
    if (!btn) return;
    const id = parseInt(btn.dataset.id);
    const car = CARS.find(c => c.id === id);
    if (car) window.openCarModal && window.openCarModal(car);
  });
})();

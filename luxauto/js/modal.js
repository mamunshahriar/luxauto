/* ═══════════════════════════════════════════════════════
   LUXAUTO — CAR DETAIL MODAL
   ═══════════════════════════════════════════════════════ */

(function () {
  const overlay      = document.getElementById('car-modal');
  const closeBtn     = document.getElementById('modal-close');
  const mainImg      = document.getElementById('modal-main-img');
  const thumbsWrap   = document.getElementById('modal-thumbs');
  const badge        = document.getElementById('modal-badge');
  const title        = document.getElementById('modal-title');
  const price        = document.getElementById('modal-price');
  const desc         = document.getElementById('modal-desc');
  const specsWrap    = document.getElementById('modal-specs');
  const perfBars     = document.getElementById('modal-perf-bars');
  const rotateSlider = document.getElementById('rotate-slider');
  const preorderBtn  = document.getElementById('modal-preorder-btn');
  const wishBtn      = document.getElementById('modal-wishlist-btn');
  const cmpBtn       = document.getElementById('modal-compare-btn');

  if (!overlay) return;

  let currentCar = null;
  let rotateAngle = 0;

  // Colour variants to simulate 360 / different angles
  const VIEW_COLORS = ['#1a1a2e', '#121220', '#141426', '#0e0e1c', '#1a1a2e'];

  /* ── Open modal ── */
  window.openCarModal = function (car) {
    currentCar = car;

    // Badge
    badge.textContent = car.badge;

    // Title & price
    title.textContent = `${car.brand} ${car.model}`;
    price.textContent = formatPrice(car.price);

    // Description
    desc.textContent = car.desc;

    // Main image
    mainImg.innerHTML = createCarSVG(car.color);

    // Thumbnails — simulate 4 views with slight color shifts
    thumbsWrap.innerHTML = '';
    const views = [
      { label: 'Side',     color: car.color },
      { label: 'Front',    color: adjustColor(car.color, 10) },
      { label: 'Rear',     color: adjustColor(car.color, -10) },
      { label: 'Interior', color: '#1a0a05' },
    ];
    views.forEach((v, i) => {
      const thumb = document.createElement('div');
      thumb.className = 'modal__thumb' + (i === 0 ? ' active' : '');
      thumb.title = v.label;
      thumb.innerHTML = createCarSVG(v.color);
      thumb.style.cursor = 'pointer';
      thumb.addEventListener('click', () => {
        document.querySelectorAll('.modal__thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        mainImg.innerHTML = createCarSVG(v.color);
        mainImg.querySelector('svg').style.animation = 'fadeSlideIn 0.3s ease';
      });
      thumbsWrap.appendChild(thumb);
    });

    // Specs
    const specFields = [
      { label: 'Horsepower',  val: `${car.hp.toLocaleString()} hp` },
      { label: '0–60 mph',    val: car.speed },
      { label: 'Top Speed',   val: car.topSpeed },
      { label: 'Range',       val: car.range },
      { label: 'Torque',      val: car.torque },
      { label: 'Weight',      val: car.weight },
      { label: 'Type',        val: car.badge },
      { label: 'Price',       val: formatPrice(car.price) },
    ];

    specsWrap.innerHTML = specFields.map(s => `
      <div class="modal__spec glass-card">
        <div class="modal__spec-label">${s.label}</div>
        <div class="modal__spec-val">${s.val}</div>
      </div>
    `).join('');

    // Performance bars (animated on open)
    const perfFields = [
      { label: 'Acceleration', val: car.performance.acceleration },
      { label: 'Top Speed',    val: car.performance.topSpeed },
      { label: 'Handling',     val: car.performance.handling },
      { label: 'Range',        val: car.performance.range },
      { label: 'Braking',      val: car.performance.braking },
    ];

    perfBars.innerHTML = perfFields.map(p => `
      <div class="perf-bar-item">
        <div class="perf-bar-header">
          <span>${p.label}</span>
          <span>${p.val}/100</span>
        </div>
        <div class="perf-bar-track">
          <div class="perf-bar-fill" data-target="${p.val}" style="width:0%"></div>
        </div>
      </div>
    `).join('');

    // Reset slider
    if (rotateSlider) rotateSlider.value = 0;
    rotateAngle = 0;

    // Wishlist button state
    const wishlist = Store.get('lx_wishlist', []);
    if (wishBtn) {
      wishBtn.textContent = wishlist.includes(car.id) ? '♥ Wishlisted' : '♡ Wishlist';
    }

    // Open overlay
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Animate perf bars after short delay
    setTimeout(() => {
      overlay.querySelectorAll('.perf-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.target + '%';
      });
    }, 200);
  };

  /* ── Close modal ── */
  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    currentCar = null;
  }

  closeBtn?.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  /* ── 360 rotate slider ── */
  rotateSlider?.addEventListener('input', e => {
    const pct = parseInt(e.target.value);
    // Map 0-100 to 5 color stops
    const idx = Math.min(4, Math.floor(pct / 21));
    const colors = currentCar
      ? [
          currentCar.color,
          adjustColor(currentCar.color, 5),
          adjustColor(currentCar.color, 10),
          adjustColor(currentCar.color, 5),
          currentCar.color,
        ]
      : VIEW_COLORS;

    mainImg.innerHTML = createCarSVG(colors[idx]);
    // Apply slight horizontal skew to simulate rotation
    const skew = ((pct - 50) / 50) * 8;
    const scaleX = 1 - Math.abs((pct - 50) / 50) * 0.06;
    mainImg.querySelector('svg').style.transform = `scaleX(${scaleX}) skewY(${skew * 0.2}deg)`;
    mainImg.querySelector('svg').style.transition = 'none';
  });

  /* ── Pre-order button ── */
  preorderBtn?.addEventListener('click', () => {
    closeModal();
    setTimeout(() => {
      document.getElementById('preorder')?.scrollIntoView({ behavior: 'smooth' });
      // Pre-fill model dropdown if possible
      if (currentCar) {
        const modelKey = `${currentCar.brand.toLowerCase()}-${currentCar.model.toLowerCase().replace(/\s/g, '-')}`;
        const sel = document.getElementById('po-model');
        if (sel) {
          const opt = [...sel.options].find(o => o.value === modelKey);
          if (opt) sel.value = modelKey;
        }
      }
    }, 400);
  });

  /* ── Wishlist button ── */
  wishBtn?.addEventListener('click', () => {
    if (!currentCar) return;
    let wishlist = Store.get('lx_wishlist', []);
    const idx = wishlist.indexOf(currentCar.id);
    if (idx > -1) {
      wishlist.splice(idx, 1);
      wishBtn.textContent = '♡ Wishlist';
      showToast && showToast('Removed from wishlist');
    } else {
      wishlist.push(currentCar.id);
      wishBtn.textContent = '♥ Wishlisted';
      showToast && showToast('Added to wishlist ♥');
    }
    Store.set('lx_wishlist', wishlist);
    window.updateWishlistUI && window.updateWishlistUI();
    window.refreshCollection && window.refreshCollection();
  });

  /* ── Compare button ── */
  cmpBtn?.addEventListener('click', () => {
    if (!currentCar) return;
    let compareList = Store.get('lx_compare', []);
    if (compareList.includes(currentCar.id)) {
      showToast && showToast('Already in comparison');
      return;
    }
    if (compareList.length >= 3) {
      showToast && showToast('Maximum 3 cars for comparison');
      return;
    }
    compareList.push(currentCar.id);
    Store.set('lx_compare', compareList);
    showToast && showToast('Added to comparison ⊕');
    window.updateCompareUI && window.updateCompareUI();
    window.refreshCollection && window.refreshCollection();
  });
})();

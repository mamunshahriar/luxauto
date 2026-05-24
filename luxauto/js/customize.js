/* ═══════════════════════════════════════════════════════
   LUXAUTO — CAR CUSTOMIZATION
   ═══════════════════════════════════════════════════════ */

(function () {
  const BASE_PRICE    = 289000;
  const totalEl       = document.getElementById('customize-total');
  const carBody       = document.getElementById('car-body');
  const carRoof       = document.getElementById('car-roof');
  const colorSwatches = document.getElementById('color-swatches');
  const colorNameEl   = document.getElementById('color-name');
  const wheelOpts     = document.getElementById('wheel-options');
  const pkgOpts       = document.getElementById('pkg-options');
  const intOpts       = document.getElementById('interior-opts');
  const preorderBtn   = document.getElementById('customize-preorder-btn');

  if (!carBody) return;

  /* ── State ── */
  let state = {
    colorName:   'Midnight Black',
    colorHex:    '#1a1a2e',
    wheelPrice:  0,
    wheelName:   'Standard',
    interiorPrice: 0,
    interiorName:  'Obsidian Leather',
    pkgTotal:    0,
    pkgNames:    [],
  };

  /* ── Compute total ── */
  function computeTotal() {
    return BASE_PRICE + state.wheelPrice + state.interiorPrice + state.pkgTotal;
  }

  /* ── Update price display ── */
  function updatePrice() {
    const total = computeTotal();
    if (!totalEl) return;
    // Animate count-up
    const prev  = parseInt(totalEl.textContent.replace(/\D/g, '')) || BASE_PRICE;
    const diff  = total - prev;
    const steps = 20;
    let step    = 0;
    const timer = setInterval(() => {
      step++;
      const val = Math.round(prev + diff * (step / steps));
      totalEl.textContent = formatPrice(val);
      if (step >= steps) {
        clearInterval(timer);
        totalEl.textContent = formatPrice(total);
      }
    }, 18);
  }

  /* ── Apply color to SVG ── */
  function applyColor(hex, name) {
    state.colorHex  = hex;
    state.colorName = name;

    if (carBody) carBody.setAttribute('fill', hex);
    if (carRoof) carRoof.setAttribute('fill', adjustColor(hex, -12));

    if (colorNameEl) colorNameEl.textContent = name;

    // Glow tint on preview area
    const wrap = document.getElementById('customize-car-wrap');
    if (wrap) {
      wrap.style.setProperty('--accent-glow', hex + '55');
    }

    // Pulse the SVG
    const svg = document.getElementById('customize-car-svg');
    if (svg) {
      svg.style.filter = `drop-shadow(0 0 20px ${hex}66)`;
    }
  }

  /* ── Color swatches ── */
  colorSwatches?.addEventListener('click', e => {
    const sw = e.target.closest('.swatch');
    if (!sw) return;

    document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
    sw.classList.add('active');

    applyColor(sw.dataset.color, sw.dataset.name);
  });

  /* ── Wheel selection ── */
  wheelOpts?.addEventListener('click', e => {
    const opt = e.target.closest('.wheel-opt');
    if (!opt) return;

    document.querySelectorAll('.wheel-opt').forEach(o => o.classList.remove('active'));
    opt.classList.add('active');

    state.wheelPrice = parseInt(opt.dataset.price) || 0;
    state.wheelName  = opt.querySelector('span:nth-child(2)')?.textContent || 'Standard';

    // Visual feedback — change spoke style
    applyWheelStyle(opt.dataset.wheel);
    updatePrice();
  });

  function applyWheelStyle(style) {
    const frontWheel = document.getElementById('wheel-front');
    const rearWheel  = document.getElementById('wheel-rear');
    if (!frontWheel) return;

    // Color the rim differently per style
    const rimColors = {
      standard: '#333',
      sport:    '#555',
      track:    '#888',
      carbon:   '#222',
    };
    const rimColor = rimColors[style] || '#333';

    [frontWheel, rearWheel].forEach(w => {
      const outerRing = w?.querySelector('circle:nth-child(2)');
      if (outerRing) outerRing.setAttribute('stroke', rimColor);
    });
  }

  /* ── Package checkboxes ── */
  pkgOpts?.addEventListener('change', e => {
    const cb = e.target;
    if (cb.type !== 'checkbox') return;

    state.pkgTotal = 0;
    state.pkgNames = [];

    pkgOpts.querySelectorAll('input[type="checkbox"]:checked').forEach(ch => {
      state.pkgTotal += parseInt(ch.dataset.price) || 0;
      state.pkgNames.push(ch.dataset.name);
    });

    updatePrice();
  });

  /* ── Interior selection ── */
  intOpts?.addEventListener('click', e => {
    const opt = e.target.closest('.int-opt');
    if (!opt) return;

    document.querySelectorAll('.int-opt').forEach(o => o.classList.remove('active'));
    opt.classList.add('active');

    state.interiorPrice = parseInt(opt.dataset.price) || 0;
    state.interiorName  = opt.dataset.name || '';
    updatePrice();
  });

  /* ── Pre-order with config ── */
  preorderBtn?.addEventListener('click', () => {
    // Scroll to pre-order section
    document.getElementById('preorder')?.scrollIntoView({ behavior: 'smooth' });

    // Pre-fill color
    const colorSel = document.getElementById('po-color');
    if (colorSel) {
      const colorKey = state.colorName.toLowerCase().replace(/\s/g, '-');
      const match = [...colorSel.options].find(o => o.value === colorKey);
      if (match) colorSel.value = colorKey;
    }

    // Pre-fill package
    const pkgSel = document.getElementById('po-package');
    if (pkgSel && state.pkgNames.length > 0) {
      // Map to closest package
      if (state.pkgTotal > 100000) pkgSel.value = 'ultimate';
      else if (state.pkgTotal > 50000) pkgSel.value = 'performance';
      else if (state.pkgTotal > 0) pkgSel.value = 'sport';
    }

    // Show toast confirmation
    showToast && showToast(`Config saved: ${state.colorName} · ${state.wheelName} wheels`);
  });

  /* ── Initialize ── */
  applyColor('#1a1a2e', 'Midnight Black');
  updatePrice();
})();

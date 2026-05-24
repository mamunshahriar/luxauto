/* ═══════════════════════════════════════════════════════
   LUXAUTO — COLLECTION (Grid, Filter, Sort, Wishlist, Compare)
   ═══════════════════════════════════════════════════════ */

(function () {
  const grid       = document.getElementById('car-grid');
  const filterTabs = document.getElementById('filter-tabs');
  const sortSelect = document.getElementById('sort-select');
  if (!grid) return;

  /* ── State ── */
  let activeFilter = 'all';
  let activeSort   = 'default';
  let wishlist     = Store.get('lx_wishlist', []);   // array of car IDs
  let compareList  = Store.get('lx_compare', []);    // array of car IDs (max 3)

  /* ── Render grid ── */
  function renderGrid() {
    grid.innerHTML = '';

    let cars = [...CARS];

    // Filter
    if (activeFilter !== 'all') cars = cars.filter(c => c.type === activeFilter);

    // Sort
    if (activeSort === 'price-asc')  cars.sort((a, b) => a.price - b.price);
    if (activeSort === 'price-desc') cars.sort((a, b) => b.price - a.price);
    if (activeSort === 'power')      cars.sort((a, b) => b.hp - a.hp);

    if (cars.length === 0) {
      grid.innerHTML = '<p class="no-cars-msg">No vehicles match this filter.</p>';
      return;
    }

    cars.forEach((car, i) => {
      const card = document.createElement('div');
      card.className = 'car-card glass-card';
      card.style.animationDelay = `${i * 0.07}s`;

      const inWish    = wishlist.includes(car.id);
      const inCompare = compareList.includes(car.id);

      card.innerHTML = `
        <div class="car-card__img-wrap">
          ${createCarSVG(car.color)}
          <span class="car-card__badge">${car.badge}</span>
          <button class="car-card__wish ${inWish ? 'active' : ''}" data-id="${car.id}" title="Wishlist">
            ${inWish ? '♥' : '♡'}
          </button>
        </div>
        <div class="car-card__body">
          <div class="car-card__brand">${car.brand}</div>
          <div class="car-card__model">${car.model}</div>
          <div class="car-card__specs">
            <div class="car-card__spec">
              <span class="car-card__spec-val">${car.hp.toLocaleString()}<small style="font-size:0.55rem"> hp</small></span>
              <span class="car-card__spec-label">Power</span>
            </div>
            <div class="car-card__spec">
              <span class="car-card__spec-val">${car.speed}</span>
              <span class="car-card__spec-label">0–60 mph</span>
            </div>
            <div class="car-card__spec">
              <span class="car-card__spec-val">${car.topSpeed}</span>
              <span class="car-card__spec-label">Top Speed</span>
            </div>
          </div>
          <div class="car-card__footer">
            <span class="car-card__price">${formatPrice(car.price)}</span>
            <div class="car-card__actions">
              <button class="btn btn--ghost btn--sm compare-toggle-btn ${inCompare ? 'btn--outline' : ''}"
                data-id="${car.id}" title="Compare">⊕</button>
              <button class="btn btn--primary btn--sm view-detail-btn" data-id="${car.id}">Details</button>
            </div>
          </div>
        </div>
      `;

      // Animate in
      setTimeout(() => card.classList.add('visible'), 50 + i * 70);
      grid.appendChild(card);
    });
  }

  /* ── Filter tabs ── */
  filterTabs?.addEventListener('click', e => {
    const tab = e.target.closest('.filter-tab');
    if (!tab) return;
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeFilter = tab.dataset.filter;
    renderGrid();
  });

  /* ── Sort ── */
  sortSelect?.addEventListener('change', e => {
    activeSort = e.target.value;
    renderGrid();
  });

  /* ── Grid event delegation ── */
  grid.addEventListener('click', e => {
    // View details
    const detailBtn = e.target.closest('.view-detail-btn');
    if (detailBtn) {
      const car = CARS.find(c => c.id === parseInt(detailBtn.dataset.id));
      if (car && window.openCarModal) window.openCarModal(car);
      return;
    }

    // Wishlist toggle
    const wishBtn = e.target.closest('.car-card__wish');
    if (wishBtn) {
      const id = parseInt(wishBtn.dataset.id);
      toggleWishlist(id);
      renderGrid();
      updateWishlistUI();
      return;
    }

    // Compare toggle
    const cmpBtn = e.target.closest('.compare-toggle-btn');
    if (cmpBtn) {
      const id = parseInt(cmpBtn.dataset.id);
      toggleCompare(id);
      renderGrid();
      updateCompareUI();
      return;
    }

    // Click card to open modal
    const card = e.target.closest('.car-card');
    if (card && !e.target.closest('button')) {
      const btn = card.querySelector('.view-detail-btn');
      if (btn) {
        const car = CARS.find(c => c.id === parseInt(btn.dataset.id));
        if (car && window.openCarModal) window.openCarModal(car);
      }
    }
  });

  /* ── Wishlist ── */
  function toggleWishlist(id) {
    const idx = wishlist.indexOf(id);
    if (idx > -1) wishlist.splice(idx, 1);
    else wishlist.push(id);
    Store.set('lx_wishlist', wishlist);
  }

  function updateWishlistUI() {
    const count = wishlist.length;
    const badge = document.getElementById('wishlist-count');
    if (badge) badge.textContent = count;

    const numEl = document.getElementById('wishlist-num');
    if (numEl) numEl.textContent = count;

    const itemsEl = document.getElementById('wishlist-items');
    if (!itemsEl) return;

    if (count === 0) {
      itemsEl.innerHTML = '<p style="padding:20px;color:var(--text-muted);font-size:0.85rem;text-align:center">Your wishlist is empty</p>';
      return;
    }

    itemsEl.innerHTML = wishlist.map(id => {
      const car = CARS.find(c => c.id === id);
      if (!car) return '';
      return `
        <div class="wishlist-item glass-card">
          <span style="font-size:1rem">${createCarSVG(car.color).replace(/<svg[^>]*>/,'<svg viewBox="0 0 500 220" width="60" height="30">')}</span>
          <div class="wishlist-item__name">${car.brand} ${car.model}</div>
          <div class="wishlist-item__price">${formatPrice(car.price)}</div>
          <button class="wishlist-item__remove" data-remove="${id}" title="Remove">✕</button>
        </div>
      `;
    }).join('');

    itemsEl.querySelectorAll('[data-remove]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.remove);
        wishlist = wishlist.filter(i => i !== id);
        Store.set('lx_wishlist', wishlist);
        renderGrid();
        updateWishlistUI();
      });
    });
  }

  /* ── Compare ── */
  function toggleCompare(id) {
    const idx = compareList.indexOf(id);
    if (idx > -1) {
      compareList.splice(idx, 1);
    } else {
      if (compareList.length >= 3) {
        showToast('Maximum 3 cars for comparison');
        return;
      }
      compareList.push(id);
    }
    Store.set('lx_compare', compareList);
  }

  function updateCompareUI() {
    const count = compareList.length;
    const countEl = document.getElementById('compare-count');
    if (countEl) countEl.textContent = count;
    const numEl = document.getElementById('compare-num');
    if (numEl) numEl.textContent = count;

    const slotsEl = document.getElementById('compare-slots');
    if (!slotsEl) return;

    slotsEl.innerHTML = compareList.map(id => {
      const car = CARS.find(c => c.id === id);
      if (!car) return '';
      return `
        <div class="compare-slot glass-card">
          <span style="font-family:var(--font-display);font-size:0.8rem">${car.brand} ${car.model}</span>
          <button data-remove-cmp="${id}" style="color:var(--text-muted);font-size:0.75rem">✕</button>
        </div>
      `;
    }).join('') || '<p style="color:var(--text-muted);font-size:0.8rem;padding:8px">Add cars to compare (up to 3)</p>';

    const nowBtn = document.getElementById('compare-now-btn');
    if (nowBtn) nowBtn.disabled = count < 2;

    slotsEl.querySelectorAll('[data-remove-cmp]').forEach(btn => {
      btn.addEventListener('click', () => {
        compareList = compareList.filter(i => i !== parseInt(btn.dataset.removeCmp));
        Store.set('lx_compare', compareList);
        renderGrid();
        updateCompareUI();
      });
    });
  }

  /* ── Compare drawer open/close ── */
  const compareDrawer = document.getElementById('compare-drawer');
  document.getElementById('compare-btn')?.addEventListener('click', () => {
    compareDrawer?.classList.toggle('open');
  });
  document.getElementById('compare-drawer-close')?.addEventListener('click', () => {
    compareDrawer?.classList.remove('open');
  });
  document.getElementById('fab-compare')?.addEventListener('click', () => {
    compareDrawer?.classList.toggle('open');
  });

  /* ── Compare now modal ── */
  document.getElementById('compare-now-btn')?.addEventListener('click', () => {
    openCompareModal();
  });

  function openCompareModal() {
    const cars = compareList.map(id => CARS.find(c => c.id === id)).filter(Boolean);
    if (cars.length < 2) return;

    const wrap = document.getElementById('compare-table-wrap');
    if (!wrap) return;

    const fields = [
      { label: 'Price',      key: c => formatPrice(c.price) },
      { label: 'Type',       key: c => c.badge },
      { label: 'Power',      key: c => `${c.hp.toLocaleString()} hp` },
      { label: '0–60 mph',   key: c => c.speed },
      { label: 'Top Speed',  key: c => c.topSpeed },
      { label: 'Range',      key: c => c.range },
      { label: 'Weight',     key: c => c.weight },
      { label: 'Torque',     key: c => c.torque },
    ];

    const cols = 'grid-template-columns: 140px ' + cars.map(() => '1fr').join(' ');

    wrap.innerHTML = `
      <div class="compare-table">
        <div class="compare-table-header" style="${cols}">
          <div></div>
          ${cars.map(c => `<div>${c.brand}<br/><strong>${c.model}</strong></div>`).join('')}
        </div>
        ${fields.map(f => `
          <div class="compare-row" style="${cols}">
            <div>${f.label}</div>
            ${cars.map(c => `<div>${f.key(c)}</div>`).join('')}
          </div>
        `).join('')}
      </div>
    `;

    document.getElementById('compare-modal')?.classList.add('open');
    document.getElementById('compare-drawer')?.classList.remove('open');
  }

  document.getElementById('compare-modal-close')?.addEventListener('click', () => {
    document.getElementById('compare-modal')?.classList.remove('open');
  });

  /* ── Wishlist drawer ── */
  document.getElementById('wishlist-btn')?.addEventListener('click', () => {
    document.getElementById('wishlist-drawer')?.classList.toggle('open');
  });
  document.getElementById('wishlist-drawer-close')?.addEventListener('click', () => {
    document.getElementById('wishlist-drawer')?.classList.remove('open');
  });

  /* ── Search filter apply ── */
  document.getElementById('search-exec-btn')?.addEventListener('click', applySearchFilter);
  document.getElementById('search-input')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') applySearchFilter();
  });

  function applySearchFilter() {
    const q      = (document.getElementById('search-input')?.value || '').toLowerCase();
    const brand  = document.getElementById('filter-brand')?.value || '';
    const type   = document.getElementById('filter-type')?.value || '';
    const price  = document.getElementById('filter-price')?.value || '';

    grid.innerHTML = '';

    let cars = [...CARS];

    if (q) cars = cars.filter(c =>
      `${c.brand} ${c.model} ${c.type}`.toLowerCase().includes(q)
    );
    if (brand) cars = cars.filter(c => c.brand.toLowerCase() === brand);
    if (type)  cars = cars.filter(c => c.type === type);
    if (price === 'under200')  cars = cars.filter(c => c.price < 200000);
    if (price === '200to500')  cars = cars.filter(c => c.price >= 200000 && c.price <= 500000);
    if (price === 'over500')   cars = cars.filter(c => c.price > 500000);

    // Close overlay and scroll to collection
    document.getElementById('search-overlay')?.classList.remove('open');
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });

    // Temporarily override and rerender
    if (cars.length === 0) {
      grid.innerHTML = '<p class="no-cars-msg">No vehicles match your search.</p>';
      return;
    }

    cars.forEach((car, i) => {
      const card = buildCard(car, i);
      grid.appendChild(card);
      setTimeout(() => card.classList.add('visible'), 50 + i * 70);
    });
  }

  function buildCard(car, i) {
    const card = document.createElement('div');
    card.className = 'car-card glass-card';
    card.style.animationDelay = `${i * 0.07}s`;
    const inWish    = wishlist.includes(car.id);
    const inCompare = compareList.includes(car.id);
    card.innerHTML = `
      <div class="car-card__img-wrap">
        ${createCarSVG(car.color)}
        <span class="car-card__badge">${car.badge}</span>
        <button class="car-card__wish ${inWish ? 'active' : ''}" data-id="${car.id}" title="Wishlist">
          ${inWish ? '♥' : '♡'}
        </button>
      </div>
      <div class="car-card__body">
        <div class="car-card__brand">${car.brand}</div>
        <div class="car-card__model">${car.model}</div>
        <div class="car-card__specs">
          <div class="car-card__spec">
            <span class="car-card__spec-val">${car.hp.toLocaleString()}<small style="font-size:0.55rem"> hp</small></span>
            <span class="car-card__spec-label">Power</span>
          </div>
          <div class="car-card__spec">
            <span class="car-card__spec-val">${car.speed}</span>
            <span class="car-card__spec-label">0–60 mph</span>
          </div>
          <div class="car-card__spec">
            <span class="car-card__spec-val">${car.topSpeed}</span>
            <span class="car-card__spec-label">Top Speed</span>
          </div>
        </div>
        <div class="car-card__footer">
          <span class="car-card__price">${formatPrice(car.price)}</span>
          <div class="car-card__actions">
            <button class="btn btn--ghost btn--sm compare-toggle-btn ${inCompare ? 'btn--outline' : ''}" data-id="${car.id}">⊕</button>
            <button class="btn btn--primary btn--sm view-detail-btn" data-id="${car.id}">Details</button>
          </div>
        </div>
      </div>
    `;
    return card;
  }

  /* ── Toast notification ── */
  window.showToast = function (msg, duration = 3000) {
    let toast = document.getElementById('lx-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'lx-toast';
      toast.style.cssText = `
        position:fixed;bottom:100px;left:50%;transform:translateX(-50%) translateY(20px);
        background:var(--bg-secondary);border:1px solid var(--border);
        color:var(--text-primary);padding:12px 24px;border-radius:40px;
        font-family:var(--font-mono);font-size:0.75rem;letter-spacing:0.1em;
        z-index:9999;opacity:0;transition:all 0.3s ease;white-space:nowrap;
        box-shadow:0 8px 32px rgba(0,0,0,0.4);
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
    }, duration);
  };

  /* ── Init ── */
  renderGrid();
  updateWishlistUI();
  updateCompareUI();

  /* ── Expose update functions globally ── */
  window.updateWishlistUI = updateWishlistUI;
  window.updateCompareUI  = updateCompareUI;
  window.refreshCollection = renderGrid;
})();

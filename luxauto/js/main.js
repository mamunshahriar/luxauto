/* ═══════════════════════════════════════════════════════
   LUXAUTO — MAIN ENTRY POINT
   Handles: preloader, custom cursor, dark/light theme,
            navbar, hamburger, search overlay, FAB, misc
   ═══════════════════════════════════════════════════════ */

(function () {

  /* ══════════════════════════════
     1. PRELOADER
  ══════════════════════════════ */
  const preloader = document.getElementById('preloader');
  const bar       = document.querySelector('.preloader__bar');

  let progress = 0;
  const loadTimer = setInterval(() => {
    progress += Math.random() * 18 + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loadTimer);
      if (bar) bar.style.width = '100%';

      setTimeout(() => {
        preloader?.classList.add('exit');
        setTimeout(() => {
          preloader && (preloader.style.display = 'none');
          document.body.style.overflow = '';
          // Trigger hero reveal
          document.querySelectorAll('#hero [data-reveal]').forEach((el, i) => {
            setTimeout(() => el.classList.add('revealed'), i * 180);
          });
        }, 600);
      }, 300);
    }
    if (bar) bar.style.width = progress + '%';
  }, 80);

  // Prevent scroll during load
  document.body.style.overflow = 'hidden';


  /* ══════════════════════════════
     2. CUSTOM CURSOR
  ══════════════════════════════ */
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursor) {
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
    }
  });

  // Smooth follower with RAF
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    if (follower) {
      follower.style.left = followerX + 'px';
      follower.style.top  = followerY + 'px';
    }
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover states
  document.addEventListener('mouseover', e => {
    const interactive = e.target.closest('a, button, [data-hover], .car-card, .swatch');
    document.body.classList.toggle('cursor-hover', !!interactive);
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    if (cursor)   cursor.style.opacity   = '0';
    if (follower) follower.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    if (cursor)   cursor.style.opacity   = '1';
    if (follower) follower.style.opacity = '0.5';
  });


  /* ══════════════════════════════
     3. DARK / LIGHT THEME
  ══════════════════════════════ */
  const themeToggle = document.getElementById('theme-toggle');
  const html        = document.documentElement;

  // Load saved preference
  const savedTheme = Store.get('lx_theme', 'dark');
  html.setAttribute('data-theme', savedTheme);

  themeToggle?.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';

    // Flash transition overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed;inset:0;
      background:${next === 'light' ? '#f0f2f8' : '#050508'};
      opacity:0;pointer-events:none;z-index:99990;
      transition:opacity 0.25s ease;
    `;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => {
      overlay.style.opacity = '0.5';
      setTimeout(() => {
        html.setAttribute('data-theme', next);
        Store.set('lx_theme', next);
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 300);
      }, 200);
    });
  });


  /* ══════════════════════════════
     4. NAVBAR & HAMBURGER
  ══════════════════════════════ */
  const hamburger  = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger?.addEventListener('click', () => {
    const open = mobileMenu?.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close mobile menu on nav link click
  mobileMenu?.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger?.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close mobile menu on outside click
  document.addEventListener('click', e => {
    if (
      mobileMenu?.classList.contains('open') &&
      !mobileMenu.contains(e.target) &&
      !hamburger?.contains(e.target)
    ) {
      mobileMenu.classList.remove('open');
      hamburger?.classList.remove('active');
      document.body.style.overflow = '';
    }
  });


  /* ══════════════════════════════
     5. SEARCH OVERLAY
  ══════════════════════════════ */
  const searchOverlay = document.getElementById('search-overlay');
  const searchBtn     = document.getElementById('search-btn');
  const searchClose   = document.getElementById('search-close');

  searchBtn?.addEventListener('click', () => {
    searchOverlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('search-input')?.focus(), 200);
  });

  searchClose?.addEventListener('click', closeSearch);

  searchOverlay?.addEventListener('click', e => {
    if (e.target === searchOverlay) closeSearch();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && searchOverlay?.classList.contains('open')) closeSearch();
    // Open search with Ctrl+K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      searchOverlay?.classList.add('open');
      document.body.style.overflow = 'hidden';
      setTimeout(() => document.getElementById('search-input')?.focus(), 200);
    }
  });

  function closeSearch() {
    searchOverlay?.classList.remove('open');
    document.body.style.overflow = '';
  }


  /* ══════════════════════════════
     6. FLOATING ACTION BUTTON
  ══════════════════════════════ */
  const fabMain    = document.getElementById('fab-main');
  const fabGroup   = fabMain?.closest('.fab-group');
  const fabOptions = document.getElementById('fab-options');

  fabMain?.addEventListener('click', () => {
    if (window.scrollY > 200) {
      // Toggle FAB menu on scroll, scroll-to-top on click when not expanded
      if (!fabGroup?.classList.contains('open')) {
        fabGroup?.classList.add('open');
      } else {
        fabGroup?.classList.remove('open');
      }
    }
  });

  // Close FAB menu on outside click
  document.addEventListener('click', e => {
    if (fabGroup?.classList.contains('open') && !fabGroup.contains(e.target)) {
      fabGroup.classList.remove('open');
    }
  });


  /* ══════════════════════════════
     7. COMPARE MODAL CLOSE
  ══════════════════════════════ */
  document.getElementById('compare-modal')?.addEventListener('click', e => {
    if (e.target === document.getElementById('compare-modal')) {
      document.getElementById('compare-modal')?.classList.remove('open');
    }
  });


  /* ══════════════════════════════
     8. HERO VIDEO BUTTON (placeholder)
  ══════════════════════════════ */
  document.getElementById('hero-video-btn')?.addEventListener('click', () => {
    showToast && showToast('Video experience coming soon ▶');
  });


  /* ══════════════════════════════
     9. ACTIVE NAV LINK STYLE
  ══════════════════════════════ */
  // Inject active nav link style
  const navStyle = document.createElement('style');
  navStyle.textContent = `
    .nav-link.active { color: var(--text-primary); }
    .nav-link.active::after { width: 100%; }
  `;
  document.head.appendChild(navStyle);


  /* ══════════════════════════════
     10. SORT-SELECT STYLE FIX (light theme)
  ══════════════════════════════ */
  function fixSelectColors() {
    document.querySelectorAll('select').forEach(sel => {
      sel.style.colorScheme = document.documentElement.getAttribute('data-theme') === 'light'
        ? 'light' : 'dark';
    });
  }
  fixSelectColors();
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    setTimeout(fixSelectColors, 300);
  });


  /* ══════════════════════════════
     11. KEYBOARD ACCESSIBILITY
  ══════════════════════════════ */
  // Allow Enter/Space on custom buttons where needed
  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('swatch')) {
      e.preventDefault();
      e.target.click();
    }
  });


  /* ══════════════════════════════
     12. INTERSECTION OBSERVER (perf bars in view)
  ══════════════════════════════ */
  const perfSection = document.querySelector('.customize');
  if (perfSection && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-reveal]').forEach((el, i) => {
            setTimeout(() => el.classList.add('revealed'), i * 120);
          });
        }
      });
    }, { threshold: 0.1 });
    obs.observe(perfSection);
  }


  /* ══════════════════════════════
     13. GLOBAL ESCAPE KEY
  ══════════════════════════════ */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.getElementById('compare-drawer')?.classList.remove('open');
      document.getElementById('wishlist-drawer')?.classList.remove('open');
      document.getElementById('mobile-menu')?.classList.remove('open');
      hamburger?.classList.remove('active');
      document.body.style.overflow = '';
    }
  });


  console.log('%cLUXAUTO', 'font-size:2rem;font-weight:900;color:#00d4ff;letter-spacing:0.2em');
  console.log('%cDrive The Future', 'font-size:0.9rem;color:#9090aa;letter-spacing:0.1em');

})();

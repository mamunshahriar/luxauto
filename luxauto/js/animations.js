/* ═══════════════════════════════════════════════════════
   LUXAUTO — ANIMATIONS & SCROLL REVEAL
   ═══════════════════════════════════════════════════════ */

(function () {

  /* ── Scroll Reveal ── */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealStaggerEls = document.querySelectorAll('[data-reveal-stagger]');

  function checkReveal() {
    revealEls.forEach(el => {
      if (inViewport(el, 0.12) && !el.classList.contains('revealed')) {
        el.classList.add('revealed');
      }
    });
    revealStaggerEls.forEach(el => {
      if (inViewport(el, 0.1) && !el.classList.contains('revealed')) {
        el.classList.add('revealed');
      }
    });
  }

  window.addEventListener('scroll', throttle(checkReveal, 60), { passive: true });
  checkReveal(); // run once on load

  /* ── Hero stat counters (on load) ── */
  const heroNums = document.querySelectorAll('.hero__stat-num[data-count]');
  let heroCountDone = false;

  function runHeroCounters() {
    if (heroCountDone) return;
    heroCountDone = true;
    heroNums.forEach(el => {
      const target  = parseFloat(el.dataset.count);
      const suffix  = el.dataset.suffix || '';
      const decimals = target % 1 !== 0 ? 1 : 0;
      animateCounter(el, target, suffix, decimals);
    });
  }

  // Run after preloader
  setTimeout(runHeroCounters, 2200);

  /* ── About stat counters (on scroll) ── */
  const aboutNums = document.querySelectorAll('.about__stat-num[data-count]');
  let aboutDone = false;

  function checkAboutCounters() {
    if (aboutDone) return;
    const section = document.getElementById('about');
    if (section && inViewport(section, 0.3)) {
      aboutDone = true;
      aboutNums.forEach(el => {
        const target  = parseInt(el.dataset.count);
        const suffix  = el.dataset.suffix || '';
        animateCounter(el, target, suffix, 0);
      });
    }
  }

  window.addEventListener('scroll', throttle(checkAboutCounters, 100), { passive: true });

  /* ── Testimonials render ── */
  const testimGrid = document.getElementById('testimonials-grid');
  if (testimGrid) {
    TESTIMONIALS.forEach((t, i) => {
      const card = document.createElement('div');
      card.className = 'testimonial-card glass-card';
      card.setAttribute('data-reveal', '');
      card.style.transitionDelay = `${i * 0.1}s`;
      card.innerHTML = `
        <div class="testimonial-card__stars">${'★'.repeat(t.stars)}</div>
        <div class="testimonial-card__quote">"</div>
        <p class="testimonial-card__text">${t.text}</p>
        <div class="testimonial-card__author">
          <div class="testimonial-card__avatar">${t.initials}</div>
          <div>
            <div class="testimonial-card__name">${t.name}</div>
            <div class="testimonial-card__role">${t.role}</div>
          </div>
        </div>
      `;
      testimGrid.appendChild(card);
    });

    // Re-check reveal for newly added elements
    setTimeout(checkReveal, 50);
  }

  /* ── Navbar scroll state ── */
  const navbar = document.getElementById('navbar');
  function updateNavbar() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', throttle(updateNavbar, 50), { passive: true });

  /* ── Active nav link on scroll ── */
  const sections = document.querySelectorAll('section[id]');
  function updateActiveNav() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if (top <= 120) current = sec.id;
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('active', href === current);
    });
  }
  window.addEventListener('scroll', throttle(updateActiveNav, 100), { passive: true });

  /* ── Smooth scroll for all anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu if open
        document.getElementById('mobile-menu')?.classList.remove('open');
        document.getElementById('nav-hamburger')?.classList.remove('active');
      }
    });
  });

  /* ── Hover glow on glass cards ── */
  document.addEventListener('mousemove', e => {
    document.querySelectorAll('.glass-card').forEach(card => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const isOver = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;

      if (isOver) {
        const xPct = (x / rect.width) * 100;
        const yPct = (y / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${xPct}%`);
        card.style.setProperty('--mouse-y', `${yPct}%`);
        card.style.background = `radial-gradient(circle at ${xPct}% ${yPct}%, rgba(0,212,255,0.06) 0%, var(--glass-bg) 60%)`;
      } else {
        card.style.background = '';
      }
    });
  }, { passive: true });

  /* ── Back-to-top on scroll ── */
  const fabMain = document.getElementById('fab-main');
  function checkFab() {
    if (fabMain) {
      fabMain.style.opacity = window.scrollY > 300 ? '1' : '0.3';
    }
  }
  window.addEventListener('scroll', throttle(checkFab, 100), { passive: true });

})();

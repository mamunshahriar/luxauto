/* ═══════════════════════════════════════════════════════
   LUXAUTO — PRE-ORDER FORM
   ═══════════════════════════════════════════════════════ */

(function () {
  const form        = document.getElementById('preorder-form');
  const successEl   = document.getElementById('preorder-success');
  const reservEl    = document.getElementById('reservation-id');
  const resetBtn    = document.getElementById('preorder-reset');
  if (!form) return;

  /* ── Field validators ── */
  const validators = {
    'po-firstname': { required: true, minLen: 2, label: 'First name' },
    'po-lastname':  { required: true, minLen: 2, label: 'Last name' },
    'po-email':     { required: true, type: 'email', label: 'Email' },
    'po-model':     { required: true, label: 'Model' },
    'po-terms':     { required: true, type: 'checkbox', label: 'Terms' },
  };

  function validateField(id) {
    const config = validators[id];
    if (!config) return true;

    const el    = document.getElementById(id);
    const errEl = el?.closest('.form-group')?.querySelector('.form-error');
    if (!el) return true;

    let valid = true;
    let msg   = '';

    if (config.type === 'checkbox') {
      if (!el.checked) { valid = false; msg = 'You must agree to the terms.'; }
    } else if (config.type === 'email') {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!el.value.trim()) {
        valid = false; msg = `${config.label} is required.`;
      } else if (!re.test(el.value.trim())) {
        valid = false; msg = 'Please enter a valid email address.';
      }
    } else {
      if (config.required && !el.value.trim()) {
        valid = false; msg = `${config.label} is required.`;
      } else if (config.minLen && el.value.trim().length < config.minLen) {
        valid = false; msg = `${config.label} must be at least ${config.minLen} characters.`;
      }
    }

    if (errEl) errEl.textContent = msg;
    el.classList.toggle('error', !valid);
    return valid;
  }

  /* ── Live validation on blur ── */
  Object.keys(validators).forEach(id => {
    const el = document.getElementById(id);
    el?.addEventListener('blur', () => validateField(id));
    el?.addEventListener('input', () => {
      if (el.classList.contains('error')) validateField(id);
    });
  });

  /* ── Submit ── */
  form.addEventListener('submit', e => {
    e.preventDefault();

    let allValid = true;
    Object.keys(validators).forEach(id => {
      if (!validateField(id)) allValid = false;
    });

    if (!allValid) {
      // Shake the form
      form.style.animation = 'none';
      requestAnimationFrame(() => {
        form.style.animation = 'shake 0.4s ease';
      });
      return;
    }

    // Simulate submission
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Processing…</span>';
    }

    setTimeout(() => {
      const id = genReservationId();
      if (reservEl) reservEl.textContent = id;

      // Fade out form, show success
      form.style.opacity = '0';
      form.style.transform = 'scale(0.97)';
      form.style.transition = 'all 0.3s ease';

      setTimeout(() => {
        form.style.display = 'none';
        if (successEl) {
          successEl.style.display = 'block';
          successEl.style.animation = 'fadeSlideIn 0.5s ease';
        }
      }, 300);

      // Confetti-like particle burst
      triggerConfetti();
    }, 1200);
  });

  /* ── Reset ── */
  resetBtn?.addEventListener('click', () => {
    form.reset();
    form.style.display = '';
    form.style.opacity = '1';
    form.style.transform = '';
    if (successEl) successEl.style.display = 'none';

    // Clear errors
    form.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));

    // Re-enable submit
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>Place Pre-Order — $5,000 Deposit</span>';
    }
  });

  /* ── Contact form ── */
  const contactForm = document.getElementById('contact-form');
  const contactSuccess = document.getElementById('contact-success');

  contactForm?.addEventListener('submit', e => {
    e.preventDefault();

    const name  = document.getElementById('c-name')?.value.trim();
    const email = document.getElementById('c-email')?.value.trim();
    const msg   = document.getElementById('c-msg')?.value.trim();

    if (!name || !email || !msg) {
      showToast && showToast('Please fill in all required fields.');
      return;
    }

    const btn = contactForm.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }

    setTimeout(() => {
      contactForm.style.opacity = '0';
      contactForm.style.transition = 'opacity 0.3s ease';
      setTimeout(() => {
        contactForm.style.display = 'none';
        if (contactSuccess) {
          contactSuccess.style.display = 'block';
          contactSuccess.style.animation = 'fadeSlideIn 0.5s ease';
        }
      }, 300);
    }, 1000);
  });

  /* ── Newsletter ── */
  document.getElementById('newsletter-btn')?.addEventListener('click', () => {
    const emailEl = document.getElementById('newsletter-email');
    const val = emailEl?.value.trim();
    const re  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val || !re.test(val)) {
      showToast && showToast('Please enter a valid email.');
      return;
    }
    emailEl.value = '';
    showToast && showToast('You\'re on the list! 🎉');
  });

  /* ── Confetti ── */
  function triggerConfetti() {
    const colors = ['#00d4ff', '#0066ff', '#f5c842', '#ff2244', '#ffffff'];
    for (let i = 0; i < 60; i++) {
      setTimeout(() => {
        const dot = document.createElement('div');
        dot.style.cssText = `
          position:fixed;
          top:${30 + Math.random() * 40}%;
          left:${20 + Math.random() * 60}%;
          width:${4 + Math.random() * 8}px;
          height:${4 + Math.random() * 8}px;
          background:${colors[Math.floor(Math.random() * colors.length)]};
          border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
          pointer-events:none;
          z-index:99999;
          opacity:1;
          transform:rotate(${Math.random() * 360}deg);
          animation: confettiFall ${0.8 + Math.random() * 1}s ease forwards;
        `;
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 2000);
      }, i * 30);
    }

    // Inject keyframes once
    if (!document.getElementById('confetti-style')) {
      const style = document.createElement('style');
      style.id = 'confetti-style';
      style.textContent = `
        @keyframes confettiFall {
          0%   { transform: translateY(0) rotate(0deg) scale(1); opacity:1; }
          100% { transform: translateY(${150 + Math.random() * 100}px) rotate(${360 + Math.random() * 360}deg) scale(0); opacity:0; }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // Add shake keyframe
  if (!document.getElementById('shake-style')) {
    const style = document.createElement('style');
    style.id = 'shake-style';
    style.textContent = `
      @keyframes shake {
        0%,100%{transform:translateX(0)}
        20%{transform:translateX(-8px)}
        40%{transform:translateX(8px)}
        60%{transform:translateX(-5px)}
        80%{transform:translateX(5px)}
      }
    `;
    document.head.appendChild(style);
  }
})();

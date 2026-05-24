/* ═══════════════════════════════════════════════════════
   LUXAUTO — PARTICLES SYSTEM
   ═══════════════════════════════════════════════════════ */

(function () {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [], animId;

  // Config
  const CONFIG = {
    count: 80,
    maxDist: 130,
    speed: 0.35,
    radius: { min: 0.8, max: 2.2 },
    opacity: { min: 0.1, max: 0.55 },
    color: { dark: '0,212,255', light: '0,100,200' }
  };

  function getColor() {
    return document.documentElement.getAttribute('data-theme') === 'light'
      ? CONFIG.color.light : CONFIG.color.dark;
  }

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(true); }

    reset(randomY = false) {
      this.x = Math.random() * W;
      this.y = randomY ? Math.random() * H : (Math.random() > 0.5 ? -10 : H + 10);
      this.vx = (Math.random() - 0.5) * CONFIG.speed;
      this.vy = (Math.random() - 0.5) * CONFIG.speed;
      this.r = CONFIG.radius.min + Math.random() * (CONFIG.radius.max - CONFIG.radius.min);
      this.alpha = CONFIG.opacity.min + Math.random() * (CONFIG.opacity.max - CONFIG.opacity.min);
      this.pulse = Math.random() * Math.PI * 2;
      this.pulseSpeed = 0.01 + Math.random() * 0.02;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.pulse += this.pulseSpeed;
      const a = this.alpha + Math.sin(this.pulse) * 0.12;
      this.currentAlpha = Math.max(0, Math.min(1, a));

      if (this.x < -20 || this.x > W + 20 || this.y < -20 || this.y > H + 20) {
        this.reset();
      }
    }

    draw() {
      const c = getColor();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${c},${this.currentAlpha})`;
      ctx.fill();
    }
  }

  function drawConnections() {
    const c = getColor();
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONFIG.maxDist) {
          const alpha = (1 - dist / CONFIG.maxDist) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${c},${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function init() {
    particles = [];
    const count = Math.min(CONFIG.count, Math.floor((W * H) / 14000));
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    animId = requestAnimationFrame(loop);
  }

  // Mouse interaction — particles drift toward cursor gently
  let mouse = { x: -999, y: -999 };
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  // Override update to add mouse repulsion
  const _origUpdate = Particle.prototype.update;
  Particle.prototype.update = function () {
    const dx = this.x - mouse.x;
    const dy = this.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 80) {
      const force = (80 - dist) / 80 * 0.4;
      this.vx += (dx / dist) * force * 0.05;
      this.vy += (dy / dist) * force * 0.05;
      // Dampen
      this.vx *= 0.98;
      this.vy *= 0.98;
    }
    _origUpdate.call(this);
  };

  window.addEventListener('resize', throttle(() => {
    resize();
    init();
  }, 200));

  resize();
  init();
  loop();
})();

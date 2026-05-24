/* ═══════════════════════════════════════════════════════
   LUXAUTO — UTILITY FUNCTIONS
   ═══════════════════════════════════════════════════════ */

/**
 * Format price as USD string
 */
function formatPrice(n) {
  return '$' + n.toLocaleString('en-US');
}

/**
 * Create a mini car SVG for cards (simplified)
 */
function createCarSVG(color = '#1a1a2e', scale = 1) {
  return `
    <svg viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="250" cy="190" rx="210" ry="14" fill="url(#cs)" opacity="0.4"/>
      <path d="M45 155 Q52 155 58 148 L120 108 Q155 82 210 78 L300 77 Q358 78 398 108 L455 153 Q468 160 472 160 L482 160 Q490 163 487 170 L487 180 Q484 187 476 187 L45 187 Q36 187 34 179 L34 170 Q31 163 45 155Z" fill="${color}"/>
      <path d="M120 108 Q158 68 210 62 L300 61 Q354 63 398 108Z" fill="${adjustColor(color, -15)}"/>
      <path d="M130 108 Q168 72 220 66 L258 64 L258 108Z" fill="rgba(0,212,255,0.2)"/>
      <path d="M280 65 L308 66 Q355 72 390 108 L280 108Z" fill="rgba(0,212,255,0.15)"/>
      <circle cx="130" cy="188" r="34" fill="#080808" stroke="#2a2a2a" stroke-width="2"/>
      <circle cx="130" cy="188" r="26" fill="#141414" stroke="#333" stroke-width="1.5"/>
      <circle cx="130" cy="188" r="16" fill="#0d0d0d"/>
      <circle cx="130" cy="188" r="5" fill="#666"/>
      <line x1="130" y1="162" x2="130" y2="172" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="130" y1="204" x2="130" y2="214" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="104" y1="188" x2="114" y2="188" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="146" y1="188" x2="156" y2="188" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="112" y1="170" x2="119" y2="177" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="141" y1="199" x2="148" y2="206" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="112" y1="206" x2="119" y2="199" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="141" y1="177" x2="148" y2="170" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="378" cy="188" r="34" fill="#080808" stroke="#2a2a2a" stroke-width="2"/>
      <circle cx="378" cy="188" r="26" fill="#141414" stroke="#333" stroke-width="1.5"/>
      <circle cx="378" cy="188" r="16" fill="#0d0d0d"/>
      <circle cx="378" cy="188" r="5" fill="#666"/>
      <line x1="378" y1="162" x2="378" y2="172" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="378" y1="204" x2="378" y2="214" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="352" y1="188" x2="362" y2="188" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="394" y1="188" x2="404" y2="188" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="360" y1="170" x2="367" y2="177" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="389" y1="199" x2="396" y2="206" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="360" y1="206" x2="367" y2="199" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="389" y1="177" x2="396" y2="170" stroke="#555" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Headlights -->
      <ellipse cx="477" cy="162" rx="5" ry="4" fill="#00d4ff" opacity="0.9"/>
      <!-- Taillights -->
      <ellipse cx="36" cy="162" rx="5" ry="4" fill="#ff2244" opacity="0.9"/>
      <!-- Accent stripe -->
      <path d="M58 135 L444 135" stroke="url(#cacc)" stroke-width="1" opacity="0.5"/>
      <defs>
        <radialGradient id="cs" cx="50%" cy="50%"><stop offset="0%" stop-color="#000" stop-opacity="0.7"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient>
        <linearGradient id="cacc" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="transparent"/><stop offset="30%" stop-color="#00d4ff"/><stop offset="70%" stop-color="#00d4ff"/><stop offset="100%" stop-color="transparent"/></linearGradient>
      </defs>
    </svg>
  `;
}

/**
 * Adjust hex color lightness
 */
function adjustColor(hex, amount) {
  try {
    const r = parseInt(hex.slice(1,3), 16);
    const g = parseInt(hex.slice(3,5), 16);
    const b = parseInt(hex.slice(5,7), 16);
    const clamp = v => Math.min(255, Math.max(0, v + amount));
    return `rgb(${clamp(r)},${clamp(g)},${clamp(b)})`;
  } catch {
    return hex;
  }
}

/**
 * Throttle function
 */
function throttle(fn, delay) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= delay) {
      last = now;
      fn(...args);
    }
  };
}

/**
 * Debounce function
 */
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Generate random reservation ID
 */
function genReservationId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = 'LA-';
  for (let i = 0; i < 8; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
    if (i === 3) id += '-';
  }
  return id;
}

/**
 * Animate counter from 0 to target
 */
function animateCounter(el, target, suffix = '', decimals = 0) {
  const duration = 2000;
  const start = performance.now();
  const update = (now) => {
    const elapsed = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - elapsed, 3);
    const val = eased * target;
    el.textContent = decimals > 0 ? val.toFixed(decimals) + suffix : Math.floor(val) + suffix;
    if (elapsed < 1) requestAnimationFrame(update);
    else el.textContent = (decimals > 0 ? target.toFixed(decimals) : target) + suffix;
  };
  requestAnimationFrame(update);
}

/**
 * Check if element is in viewport
 */
function inViewport(el, threshold = 0.15) {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight * (1 - threshold) && rect.bottom > 0;
}

/**
 * Storage helpers
 */
const Store = {
  get: (key, fallback = null) => {
    try { const v = localStorage.getItem(key); return v !== null ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set: (key, val) => {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }
};

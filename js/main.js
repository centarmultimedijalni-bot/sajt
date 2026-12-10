// Mobilni meni
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.site-header .nav');
if (btn && nav) {
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
}

// Godina u futeru
const y = document.getElementById('y');
if (y) y.textContent = new Date().getFullYear();

// Lightbox za galeriju flajera
const lb = document.querySelector('.lightbox');
if (lb) {
  const img = lb.querySelector('img');
  document.querySelectorAll('a.lb').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      img.src = a.getAttribute('href');
      lb.hidden = false;
    });
  });
  const close = () => { lb.hidden = true; img.src = ''; };
  lb.addEventListener('click', e => { if (e.target !== img) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// ---------- Parallax i magični efekat ----------
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Parallax: video u hero sekciji klizi sporije od stranice
const heroVideo = document.querySelector('.hero-video');
if (heroVideo && !calm) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      heroVideo.style.transform = `translateY(${window.scrollY * 0.4}px)`;
      ticking = false;
    });
  }, { passive: true });
}

// Sekcije i kartice se blago pojavljuju pri skrolovanju
if ('IntersectionObserver' in window && !calm) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.section h2, .section .lead, .card, .stats, .split > img, .gallery a, .quote')
    .forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// Magija: neonske čestice koje lebde i iskre koje prate kursor
const cv = document.getElementById('magic');
if (cv && !calm) {
  const ctx = cv.getContext('2d');
  const colors = ['255,62,165', '41,227,255', '139,92,246'];
  let w, h, dpr;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = cv.width = innerWidth * dpr; h = cv.height = innerHeight * dpr;
  };
  resize(); addEventListener('resize', resize);

  const rnd = (a, b) => a + Math.random() * (b - a);
  const count = innerWidth < 700 ? 22 : 45;
  const motes = Array.from({ length: count }, () => ({
    x: rnd(0, w), y: rnd(0, h), r: rnd(0.6, 2.2) * dpr, vy: rnd(0.1, 0.45) * dpr,
    vx: rnd(-0.15, 0.15) * dpr, ph: rnd(0, 6.28), c: colors[(Math.random() * 3) | 0]
  }));
  const sparks = [];
  addEventListener('pointermove', e => {
    for (let i = 0; i < 2; i++) sparks.push({
      x: e.clientX * dpr, y: e.clientY * dpr, vx: rnd(-1, 1) * dpr, vy: rnd(-1.2, 0.4) * dpr,
      life: 1, r: rnd(1, 2.6) * dpr, c: colors[(Math.random() * 3) | 0]
    });
    if (sparks.length > 120) sparks.splice(0, sparks.length - 120);
  }, { passive: true });

  const dot = (x, y, r, c, a) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
    g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 4, 0, 6.283); ctx.fill();
  };
  let t = 0;
  const loop = () => {
    t += 0.016;
    ctx.clearRect(0, 0, w, h);
    for (const m of motes) {
      m.y -= m.vy; m.x += m.vx + Math.sin(t + m.ph) * 0.2 * dpr;
      if (m.y < -10) { m.y = h + 10; m.x = rnd(0, w); }
      dot(m.x, m.y, m.r, m.c, 0.35 + 0.3 * Math.sin(t * 2 + m.ph));
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx; s.y += s.vy; s.vy += 0.03 * dpr; s.life -= 0.025;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      dot(s.x, s.y, s.r, s.c, s.life * 0.9);
    }
    if (!document.hidden) requestAnimationFrame(loop); else setTimeout(() => requestAnimationFrame(loop), 500);
  };
  requestAnimationFrame(loop);
}

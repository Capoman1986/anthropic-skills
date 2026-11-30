// Framework-free port of the pointer logic in ../svelte/Card.svelte (simeydotme/pokemon-cards-css, GPL-3.0).
// Drives the CSS custom properties that the holo stylesheets read. Hover/tilt only (no click-to-zoom popover).
// Usage: initHoloCard(document.querySelector('.card'))
export function initHoloCard(card, { stiffness = 0.066, damping = 0.25, maxTilt = 3.5 } = {}) {
  const rotator = card.querySelector('.card__rotator');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // tiny spring like svelte/motion: value chases target with velocity
  const mk = (v) => ({ v, t: v, vel: 0 });
  const s = { gx: mk(50), gy: mk(50), go: mk(0), rx: mk(0), ry: mk(0), bx: mk(50), by: mk(50) };
  let raf = 0, k = stiffness, d = damping;
  const clamp = (v, a = 0, b = 100) => Math.min(Math.max(v, a), b);
  const adjust = (v, a, b, c, e) => c + (e - c) * (v - a) / (b - a);

  function step() {
    let moving = false;
    for (const key in s) {
      const p = s[key];
      p.vel = (p.vel + (p.t - p.v) * k) * (1 - d);
      p.v += p.vel;
      if (Math.abs(p.t - p.v) > 0.01 || Math.abs(p.vel) > 0.01) moving = true;
      else p.v = p.t;
    }
    const fromCenter = clamp(Math.hypot(s.gy.v - 50, s.gx.v - 50) / 50, 0, 1);
    const st = card.style;
    st.setProperty('--pointer-x', s.gx.v + '%');
    st.setProperty('--pointer-y', s.gy.v + '%');
    st.setProperty('--pointer-from-center', fromCenter);
    st.setProperty('--pointer-from-top', s.gy.v / 100);
    st.setProperty('--pointer-from-left', s.gx.v / 100);
    st.setProperty('--card-opacity', s.go.v);
    st.setProperty('--rotate-x', s.rx.v + 'deg');
    st.setProperty('--rotate-y', s.ry.v + 'deg');
    st.setProperty('--background-x', s.bx.v + '%');
    st.setProperty('--background-y', s.by.v + '%');
    raf = moving ? requestAnimationFrame(step) : 0;
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(step); };

  function onMove(e) {
    const r = rotator.getBoundingClientRect();
    const px = clamp((100 / r.width) * (e.clientX - r.left));
    const py = clamp((100 / r.height) * (e.clientY - r.top));
    k = stiffness; d = damping;
    card.classList.add('interacting');
    s.gx.t = px; s.gy.t = py; s.go.t = 1;
    s.bx.t = adjust(px, 0, 100, 37, 63); s.by.t = adjust(py, 0, 100, 33, 67);
    s.rx.t = reduce ? 0 : -((px - 50) / maxTilt); s.ry.t = reduce ? 0 : (py - 50) / maxTilt;
    kick();
  }
  function onLeave() {
    k = 0.01; d = 0.06; // slow settle, as in the original
    card.classList.remove('interacting');
    s.gx.t = 50; s.gy.t = 50; s.go.t = 0; s.bx.t = 50; s.by.t = 50; s.rx.t = 0; s.ry.t = 0;
    kick();
  }
  rotator.addEventListener('pointermove', onMove);
  rotator.addEventListener('pointerleave', onLeave);
  step();
  return () => { rotator.removeEventListener('pointermove', onMove); rotator.removeEventListener('pointerleave', onLeave); cancelAnimationFrame(raf); };
}

/* Girounivers · mapa estelar interactivo (arrastrar, pellizcar, tocar estrellas) y portadas ilustradas de constelaciones */
window.G = window.G || {};
(function (G) {
  'use strict';
  if (G.starMap) return;
  const NS = 'http://www.w3.org/2000/svg', h = G.h || ((t, a, ...c) => { const e = document.createElement(t); Object.entries(a || {}).forEach(([k, v]) => k === 'onclick' ? e.addEventListener('click', v) : e.setAttribute(k, v)); e.append(...c.flat().filter(x => x != null)); return e; });
  const reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const f1 = n => Math.round(n * 10) / 10;
  const slug = s => (G.slug ? G.slug(s) : String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'));
  const EPS = 23.44 * Math.PI / 180;
  const en = () => G.lang === 'en';

  const css = `
.smap { position: relative; margin: 14px 0; }
.smap-box { position: relative; aspect-ratio: 8 / 5; border: 1px solid var(--line); border-radius: 14px; overflow: hidden; background: radial-gradient(circle at 50% 40%, #0b1030 0%, #02030a 75%); }
.smap-svg { display: block; width: 100%; height: 100%; touch-action: none; cursor: grab; user-select: none; -webkit-user-select: none; }
.smap-svg.drag { cursor: grabbing; }
.smap-svg .lb { font-family: inherit; pointer-events: none; paint-order: stroke; stroke: #02030a; stroke-width: 2.6px; stroke-linejoin: round; }
.smap-svg .lb { opacity: 0; transition: opacity .25s; } .smap-svg .lb.on { opacity: 1; }
.smap-ctl { position: absolute; top: 8px; right: 8px; display: flex; flex-direction: column; gap: 6px; z-index: 2; }
.smap-ctl button { width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--line); background: rgba(5, 8, 20, .72); color: var(--text); font-size: 17px; line-height: 1; padding: 0; cursor: pointer; transition: transform .15s, background-color .2s; }
.smap-ctl button:active { transform: scale(.9); }
.smap-hint { position: absolute; left: 10px; bottom: 8px; font-size: 11px; color: rgba(214, 224, 255, .55); pointer-events: none; transition: opacity .6s; }
.smap-hint.gone { opacity: 0; }
.smap-info { overflow: hidden; height: 0; transition: height .4s cubic-bezier(.2,.7,.2,1); }
.smap-card { margin: 10px 4px 0; padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: rgba(255, 255, 255, .035); }
.smap-card b { display: block; font-size: 15px; } .smap-card small { display: block; margin: 2px 0 6px; color: var(--muted, #9aa6c8); }
.smap-card span { display: block; font-size: 14px; line-height: 1.5; color: var(--text); }
.smap-card button { margin-top: 10px; }
.smap-cover { margin-top: 8px; }
.card[data-ill] { background-image: var(--ill) !important; background-size: cover !important; background-position: center !important; }
@media (prefers-reduced-motion: reduce) { .smap-info, .smap-svg .lb, .smap-ctl button { transition: none; } }`;
  const st = document.createElement('style'); st.id = 'smap-css'; st.textContent = css; document.head.appendChild(st);

  // ---------- proyección de AR/Dec a un lienzo de 320×200 ----------
  function layout(spec) {
    // proyección acimutal equidistante centrada en el grupo: no deforma cerca de los polos (Osa Menor, Cefeo, Draco…)
    const R = Math.PI / 180;
    const items = spec.pts.map(p => Object.assign({}, p));
    let vx = 0, vy = 0, vz = 0;
    items.forEach(p => { const a = p.ra * 15 * R, d = p.dec * R; vx += Math.cos(d) * Math.cos(a); vy += Math.cos(d) * Math.sin(a); vz += Math.sin(d); });
    const vn = Math.hypot(vx, vy, vz) || 1, a0 = Math.atan2(vy, vx), d0 = Math.asin(vz / vn), s0 = Math.sin(d0), c0 = Math.cos(d0);
    const pr = (raH, dec) => {
      const a = raH * 15 * R - a0, d = dec * R, cc = s0 * Math.sin(d) + c0 * Math.cos(d) * Math.cos(a), c = Math.acos(Math.max(-1, Math.min(1, cc))), k = c < 1e-6 ? 1 : c / Math.sin(c);
      return [k * Math.cos(d) * Math.sin(a) / R, k * (c0 * Math.sin(d) - s0 * Math.cos(d) * Math.cos(a)) / R, c];
    };
    items.forEach(p => { const q = pr(p.ra, p.dec); p.ex = q[0]; p.ny = q[1]; });
    const xs = items.map(p => p.ex), ys = items.map(p => p.ny);
    const xMin = Math.min(...xs), xMax = Math.max(...xs), yMin = Math.min(...ys), yMax = Math.max(...ys);
    const mx = (xMin + xMax) / 2, my = (yMin + yMax) / 2, wDeg = Math.max(4, xMax - xMin), hDeg = Math.max(4, yMax - yMin);
    const k = Math.min((320 - 76) / wDeg, (200 - 62) / hDeg, 13);
    const X = e => 160 - (e - mx) * k, Y = n => 100 - (n - my) * k;
    items.forEach(p => { p.x = X(p.ex); p.y = Y(p.ny); });
    const by = {}; items.forEach(p => { if (p.k === 'st') by[p.n] = p; });
    const lines = (spec.lines || []).map(l => l.map(n => by[n]).filter(Boolean));
    let ecl = '', pen = false;
    if (spec.ecliptic) for (let l = 0; l < 360; l += 0.5) {
      const lr = l * R, ra = Math.atan2(Math.cos(EPS) * Math.sin(lr), Math.cos(lr)) / R / 15, dec = Math.asin(Math.sin(EPS) * Math.sin(lr)) / R, q = pr((ra + 24) % 24, dec), px = X(q[0]), py = Y(q[1]);
      if (q[2] > 1.9 || Math.abs(px - 160) > 420 || Math.abs(py - 100) > 320) { pen = false; continue; }
      ecl += (pen ? 'L' : 'M') + f1(px) + ' ' + f1(py); pen = true;
    }
    return { items, lines, ecl };
  }
  const radius = p => p.k === 'st' ? Math.max(1.5, 4.4 - 0.78 * (p.mag == null ? 4 : p.mag)) : 4.5;
  const nm = p => en() ? (p.ne || p.n) : p.n;
  const fmtMag = m => en() ? String(m) : String(m).replace('.', ',');

  // ---------- el mapa interactivo ----------
  G.starMap = function (spec, opts) {
    opts = opts || {};
    const raw = !!spec.raw, L = raw ? { items: spec.pts.map(p => Object.assign({}, p)), lines: [], ecl: '' } : layout(spec), items = L.items;
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'smap-svg'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', spec.title || '');
    let s = raw ? spec.raw.svg : '';
    if (L.ecl) s += `<path d="${L.ecl}" fill="none" stroke="#ffd28a" stroke-opacity=".5" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/>`;
    L.lines.forEach(l => { s += `<polyline points="${l.map(p => f1(p.x) + ',' + f1(p.y)).join(' ')}" fill="none" stroke="#6f86c9" stroke-opacity=".75" stroke-width="1.2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`; });
    svg.innerHTML = s;
    const gStars = document.createElementNS(NS, 'g'), gLab = document.createElementNS(NS, 'g'); svg.append(gStars, gLab);
    const ring = document.createElementNS(NS, 'circle'); ring.setAttribute('fill', 'none'); ring.setAttribute('stroke', '#7dd3fc'); ring.setAttribute('stroke-width', '1.4'); ring.style.display = 'none';
    items.forEach(p => {
      const g = document.createElementNS(NS, 'g'), c = (tag, a) => { const e = document.createElementNS(NS, tag); Object.entries(a).forEach(([k, v]) => e.setAttribute(k, v)); g.append(e); return e; };
      if (p.k === 'st') { p.glow = c('circle', { cx: p.x, cy: p.y, fill: p.col || '#dfe8ff', 'fill-opacity': '.13' }); p.dot = c('circle', { cx: p.x, cy: p.y, fill: p.col || '#fff' }); }
      else if (p.k === 'sp') { p.glow = c('circle', { cx: p.x, cy: p.y, fill: '#7dd3fc', 'fill-opacity': '.2' }); p.dot = c('circle', { cx: p.x, cy: p.y, fill: '#7dd3fc', 'fill-opacity': '.92', stroke: '#fff', 'stroke-opacity': '.8' }); }
      else if (p.k === 'c') p.dot = c('circle', { cx: p.x, cy: p.y, fill: 'none', stroke: '#86c9ff', 'stroke-dasharray': '2 2' });
      else if (p.k === 'g') p.dot = c('ellipse', { cx: p.x, cy: p.y, fill: '#a893ff', 'fill-opacity': '.35', stroke: '#a893ff', transform: `rotate(-25 ${p.x} ${p.y})` });
      else if (p.k === 'n') p.dot = c('circle', { cx: p.x, cy: p.y, fill: '#ff8fb8', 'fill-opacity': '.3', stroke: '#ff8fb8', 'stroke-opacity': '.6' });
      else p.dot = c('path', { d: `M${p.x - 1} ${p.y}H${p.x + 1}M${p.x} ${p.y - 1}V${p.y + 1}`, stroke: '#ffd28a', fill: 'none' });
      gStars.append(g);
      p.lab = document.createElementNS(NS, 'text'); p.lab.setAttribute('class', 'lb'); p.lab.setAttribute('fill', p.k === 'st' ? '#e7eeff' : '#bfe6ff'); p.lab.textContent = nm(p); gLab.append(p.lab);
    });
    svg.append(ring);
    const cam = { x: 160, y: 100, s: 1 };
    const box = h('div', { class: 'smap-box' }, svg);
    let selected = null, W = 320, raf = 0, inertia = 0;
    const MAXS = 14;
    const clamp = () => { cam.s = Math.max(1, Math.min(MAXS, cam.s)); const w = 320 / cam.s, hh = 200 / cam.s; cam.x = Math.max(-30 + w / 2 - 20, Math.min(350 - w / 2 + 20, cam.x)); cam.y = Math.max(-20 + hh / 2 - 12, Math.min(220 - hh / 2 + 12, cam.y)); };
    const labelsOn = () => cam.s >= 1.5;
    function apply() {
      clamp(); const w = 320 / cam.s, hh = 200 / cam.s;
      svg.setAttribute('viewBox', `${f1(cam.x - w / 2)} ${f1(cam.y - hh / 2)} ${f1(w)} ${f1(hh)}`);
      const k = Math.pow(cam.s, 0.55) / cam.s;           // los puntos crecen un poco al acercar, pero menos que la imagen
      items.forEach(p => {
        const r = radius(p) * k;
        if (p.k === 'st') { p.glow.setAttribute('r', f1(r * 2.1 * 10) / 10); p.dot.setAttribute('r', f1(r * 10) / 10); }
        else if (p.k === 'sp') { p.glow.setAttribute('r', f1(10 * k * 10) / 10); p.dot.setAttribute('r', f1(4.3 * k * 10) / 10); p.dot.setAttribute('stroke-width', f1(0.8 * k * 100) / 100); }
        else if (p.k === 'c' || p.k === 'n') { p.dot.setAttribute('r', 6.5 * k); p.dot.setAttribute('stroke-width', 1 * k); }
        else if (p.k === 'g') { p.dot.setAttribute('rx', 7.5 * k); p.dot.setAttribute('ry', 3.4 * k); p.dot.setAttribute('stroke-width', 1 * k); }
        else { p.dot.setAttribute('d', `M${p.x - 5 * k} ${p.y}H${p.x + 5 * k}M${p.x} ${p.y - 5 * k}V${p.y + 5 * k}`); p.dot.setAttribute('stroke-width', 1.3 * k); }
      });
      if (selected) { ring.style.display = ''; ring.setAttribute('cx', selected.x); ring.setAttribute('cy', selected.y); ring.setAttribute('r', 10 * k); ring.setAttribute('stroke-width', 1.4 * k); } else ring.style.display = 'none';
      placeLabels();
    }
    // nombres: aparecen al acercar, sin pisarse entre sí
    function placeLabels() {
      const rect = box.getBoundingClientRect(); W = rect.width || 320;
      const px = W / (320 / cam.s), vx0 = cam.x - 160 / cam.s, vy0 = cam.y - 100 / cam.s;
      const fs = 10.5 / px; const placed = [];
      const order = items.slice().sort((a, b) => (a === selected ? -1 : b === selected ? 1 : 0) || ((a.k === 'st' ? a.mag : -1) - (b.k === 'st' ? b.mag : -1)));
      order.forEach(p => {
        const sx = (p.x - vx0) * px, sy = (p.y - vy0) * px;
        const show = (labelsOn() || p === selected) && sx > 4 && sx < W - 4 && sy > 6 && sy < W * 0.625 - 4;
        if (!show) { p.lab.classList.remove('on'); return; }
        const tw = nm(p).length * 5.6 + 4, r = radius(p) * Math.pow(cam.s, 0.55) + 4 + (p === selected ? 8 : 0);
        let spot = null;
        for (const side of [1, -1]) { const x0 = side > 0 ? sx + r : sx - r - tw, b = { x0, x1: x0 + tw, y0: sy - 7, y1: sy + 7 }; if (!placed.some(q => b.x0 < q.x1 && b.x1 > q.x0 && b.y0 < q.y1 && b.y1 > q.y0) && b.x0 > 0 && b.x1 < W) { spot = { side, b }; break; } }
        if (!spot && p !== selected) { p.lab.classList.remove('on'); return; }
        spot = spot || { side: 1, b: { x0: sx + r, x1: sx + r + tw, y0: sy - 7, y1: sy + 7 } };
        placed.push(spot.b);
        p.lab.setAttribute('font-size', f1(fs * 10) / 10 * 1); p.lab.setAttribute('stroke-width', f1(2.6 / px * 10) / 10);
        p.lab.setAttribute('x', p.x + spot.side * (r / px)); p.lab.setAttribute('y', p.y + 3.5 / px); p.lab.setAttribute('text-anchor', spot.side > 0 ? 'start' : 'end');
        p.lab.style.strokeWidth = (2.6 / px) + 'px';
        p.lab.classList.add('on');
      });
    }
    // cámara animada
    function fly(to, dur) {
      cancelAnimationFrame(raf); inertia = 0;
      if (reduced()) { Object.assign(cam, to); apply(); return; }
      const from = Object.assign({}, cam), t0 = performance.now(); dur = dur || 600;
      const step = now => { const t = Math.min(1, (now - t0) / dur), e = ease(t); cam.x = from.x + (to.x - from.x) * e; cam.y = from.y + (to.y - from.y) * e; cam.s = from.s * Math.pow(to.s / from.s, e); apply(); if (t < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }
    const toWorld = (cx, cy) => { const r = svg.getBoundingClientRect(), w = 320 / cam.s; return { x: cam.x - w / 2 + (cx - r.left) / r.width * w, y: cam.y - 100 / cam.s + (cy - r.top) / r.height * (200 / cam.s) }; };
    function zoomAt(f, cx, cy) { const a = toWorld(cx, cy), ns = Math.max(1, Math.min(MAXS, cam.s * f)); const r = svg.getBoundingClientRect(), w = 320 / ns; cam.s = ns; cam.x = a.x - ((cx - r.left) / r.width - .5) * w; cam.y = a.y - ((cy - r.top) / r.height - .5) * (200 / ns); apply(); }
    const centerOf = () => { const r = svg.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

    // información de la estrella o del objeto tocado
    const infoCard = h('div', { class: 'smap-card' }), info = h('div', { class: 'smap-info' }, infoCard);
    const fichaId = p => { if (!G.catalogHas || p.k === 'sp') return null; for (const id of [p.id, slug(p.n), slug(p.ne || ''), slug(p.n.replace(/\s*\(.*\)/, ''))]) if (id && G.catalogHas(id)) return id; return null; };
    function select(p, centre) {
      selected = p;
      if (!p) { info.style.height = '0px'; apply(); return; }
      const isSp = p.k === 'sp';
      const bay = p.k === 'st' && p.b && p.b !== p.n ? ' · ' + p.b : '';
      const kind = { st: G.x('Estrella', 'Star'), c: G.x('Cúmulo', 'Cluster'), g: G.x('Galaxia', 'Galaxy'), n: G.x('Nebulosa', 'Nebula'), x: G.x('Punto de interés', 'Point of interest') }[p.k];
      const sub = isSp ? '' : p.k === 'st' && p.mag != null ? G.x('Estrella · magnitud ' + fmtMag(p.mag), 'Star · magnitude ' + fmtMag(p.mag)) : kind;
      const txt = (en() ? p.en : p.es) || (p.k === 'st' ? G.x('Estrella de ' + (spec.title || 'la constelación') + '.', 'A star in ' + (spec.titleEn || spec.title || 'the constellation') + '.') : '');
      const fid = fichaId(p);
      infoCard.replaceChildren(...[h('b', null, nm(p) + bay), sub ? h('small', null, sub) : null, txt ? h('span', null, txt) : null,
        fid && !isSp ? h('button', { class: 'chip', onclick: () => G.openEntry(fid) }, G.x('Ver ficha del catálogo', 'Open catalogue entry')) : null].filter(Boolean));
      info.style.height = infoCard.offsetHeight + 12 + 'px';
      if (infoCard.animate && !reduced()) infoCard.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' });
      if (centre) fly({ x: p.x, y: p.y, s: Math.max(cam.s, 3) }, 650); else apply();
    }
    const nearest = (cx, cy) => {
      const a = toWorld(cx, cy), r = svg.getBoundingClientRect(), px = r.width / (320 / cam.s); let best = null, bd = 1e9;
      items.forEach(p => { const d = Math.hypot(p.x - a.x, p.y - a.y) * px; if (d < bd) { bd = d; best = p; } });
      return bd <= 22 ? best : null;
    };

    // gestos: arrastrar, pellizcar, rueda, doble toque
    const ptrs = new Map(); let g = null, vel = { x: 0, y: 0, t: 0 };
    svg.addEventListener('pointerdown', e => {
      cancelAnimationFrame(raf); inertia = 0; hint.classList.add('gone');
      try { svg.setPointerCapture(e.pointerId); } catch (_) { }
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      g = { moved: 0, t0: performance.now(), x0: e.clientX, y0: e.clientY, d0: 0, s0: cam.s };
      if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; g.d0 = Math.hypot(a.x - b.x, a.y - b.y) || 1; g.s0 = cam.s; g.pinch = true; }
      vel = { x: 0, y: 0, t: performance.now() };
    });
    svg.addEventListener('pointermove', e => {
      const q = ptrs.get(e.pointerId); if (!q || !g) return;
      const dx = e.clientX - q.x, dy = e.clientY - q.y; q.x = e.clientX; q.y = e.clientY; g.moved += Math.abs(dx) + Math.abs(dy);
      const r = svg.getBoundingClientRect(), u = (320 / cam.s) / r.width;
      if (ptrs.size >= 2) {
        const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y) || 1, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        zoomAt(Math.max(.5, Math.min(2, (g.s0 * d / g.d0) / cam.s)), mx, my); cam.x -= dx / 2 * u; cam.y -= dy / 2 * u; apply();
      } else if (g.moved > 4) {
        svg.classList.add('drag'); cam.x -= dx * u; cam.y -= dy * u; apply();
        const n = performance.now(), dt = Math.max(1, n - vel.t); vel = { x: .6 * vel.x + .4 * (-dx * u / dt), y: .6 * vel.y + .4 * (-dy * u / dt), t: n };
      }
    });
    const up = e => {
      if (!ptrs.has(e.pointerId)) return; ptrs.delete(e.pointerId); svg.classList.remove('drag');
      if (!g) return;
      if (ptrs.size === 0) {
        if (g.moved < 6 && performance.now() - g.t0 < 600 && !g.pinch) { const p = nearest(e.clientX, e.clientY); select(p, !!p); }
        else if (!g.pinch && performance.now() - vel.t < 80 && !reduced() && (Math.abs(vel.x) + Math.abs(vel.y)) > 0.01) {
          const my = ++inertia; let last = performance.now(), v = { x: vel.x, y: vel.y };
          (function f(t) { if (my !== inertia) return; const dt = Math.min(40, t - last); last = t; const k = Math.exp(-dt / 300); v.x *= k; v.y *= k; cam.x += v.x * dt; cam.y += v.y * dt; apply(); if (Math.abs(v.x) + Math.abs(v.y) > 0.0008) requestAnimationFrame(f); })(last);
        }
        g = null;
      } else if (ptrs.size === 1) { g.pinch = true; }
    };
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    svg.addEventListener('wheel', e => { e.preventDefault(); cancelAnimationFrame(raf); hint.classList.add('gone'); zoomAt(Math.exp(-e.deltaY * 0.0018), e.clientX, e.clientY); }, { passive: false });
    svg.addEventListener('dblclick', e => { e.preventDefault(); const t = nearest(e.clientX, e.clientY); const a = t || toWorld(e.clientX, e.clientY); fly({ x: a.x, y: a.y, s: Math.min(MAXS, cam.s * 2) }, 450); });

    const reset = () => { select(null); fly({ x: 160, y: 100, s: 1 }, 600); };
    const ctl = h('div', { class: 'smap-ctl' },
      h('button', { type: 'button', 'aria-label': G.x('Acercar', 'Zoom in'), onclick: () => { const [x, y] = centerOf(); fly({ x: cam.x, y: cam.y, s: Math.min(MAXS, cam.s * 1.8) }, 350); hint.classList.add('gone'); } }, '+'),
      h('button', { type: 'button', 'aria-label': G.x('Alejar', 'Zoom out'), onclick: () => fly({ x: cam.x, y: cam.y, s: Math.max(1, cam.s / 1.8) }, 350) }, '−'),
      h('button', { type: 'button', 'aria-label': G.x('Ver todo', 'Show all'), onclick: reset }, '⤢'));
    const hint = h('div', { class: 'smap-hint' }, raw ? G.x('Arrastra · pellizca · toca un punto', 'Drag · pinch · tap a dot') : G.x('Arrastra · pellizca · toca una estrella', 'Drag · pinch · tap a star'));
    box.append(ctl, hint);
    const root = h('div', { class: 'smap' }, box, info);
    new ResizeObserver(() => apply()).observe(box);
    setTimeout(apply, 0);
    root.__reset = reset;
    return root;
  };

  // ---------- miniatura estática para las tarjetas ----------
  G.starMapThumb = function (spec) {
    const L = layout(spec); let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="#060a1c"/>';
    L.lines.forEach(l => { s += `<polyline points="${l.map(p => f1(p.x) + ',' + f1(p.y)).join(' ')}" fill="none" stroke="#7f95d6" stroke-opacity=".8" stroke-width="1.4" stroke-linejoin="round"/>`; });
    L.items.forEach(p => { if (p.k !== 'st') return; const r = Math.max(1.8, 5 - 0.9 * (p.mag == null ? 4 : p.mag)); s += `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${f1(r * 2.2)}" fill="#cfe0ff" fill-opacity=".14"/><circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${f1(r)}" fill="#fff"/>`; });
    return 'url("data:image/svg+xml,' + encodeURIComponent(s + '</svg>') + '")';
  };

  // ---------- datos de una constelación para el mapa ----------
  // datos propios (Z): signos del zodiaco (zodiac.js) y constelaciones extra (con-extra.js)
  const enN = n => ({ 'Régulo': 'Regulus', 'Alcíone': 'Alcyone' }[n] || n.normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
  const zspec = z => ({ title: z.n[0], titleEn: z.n[1], ecliptic: z.ecl !== false, lines: z.ln,
    pts: z.st.map(s => ({ k: 'st', n: s[0], ne: enN(s[0]), b: s[1], ra: s[2], dec: s[3], mag: s[4], es: s[5], en: s[6], col: s[7] }))
      .concat((z.ex2 || []).map(x => ({ k: x[4], n: x[0], ne: x[1], ra: x[2], dec: x[3], es: x[5], en: x[6] }))) });
  G.conSpec = function (id, e) {
    if (G.CON_EXTRA && G.CON_EXTRA[id]) return zspec(G.CON_EXTRA[id]);
    if (G.ZODIAC && G.ZODIAC[id]) return zspec(G.ZODIAC[id]);
    const cons = G.cons || [], nn = t => String(t || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const abbrOf = e && /(?:·|\()\s*([A-Z][A-Za-z]{2})\s*\)?\s*$/.exec(String(e.sub || ''));
    let c = cons.find(x => x.id === id) || (e && cons.find(x => nn(x.name) === nn(e.name))) || (abbrOf && cons.find(x => x.abbr === abbrOf[1]));
    if (!c) {
      // sin líneas definidas: al menos las estrellas brillantes de esa constelación, si las conocemos
      const ab = abbrOf ? abbrOf[1] : null;
      const st = ab ? (G.stars || []).filter(sr => sr.con === ab).sort((p, q) => p.mag - q.mag).slice(0, 14) : [];
      return st.length ? { title: e ? e.name : id, pts: st.map(sr => ({ k: 'st', n: sr.name, ne: sr.name, b: sr.name, id: sr.id, ra: sr.ra / 15, dec: sr.dec, mag: sr.mag })), lines: [], ecliptic: false, approx: true } : null;
    }
    const stars = [], seen = new Set();
    c.lines.forEach(l => l.forEach(sr => { if (sr && !seen.has(sr.name)) { seen.add(sr.name); stars.push(sr); } }));
    (G.stars || []).forEach(sr => { if (sr.con === c.abbr && !seen.has(sr.name) && sr.mag < 3.6) { seen.add(sr.name); stars.push(sr); } });
    return { title: c.name, pts: stars.map(sr => ({ k: 'st', n: sr.name, ne: sr.name, b: sr.name, id: sr.id, ra: sr.ra / 15, dec: sr.dec, mag: sr.mag })), lines: c.lines.map(l => l.filter(Boolean).map(sr => sr.name)), ecliptic: false };
  };

  // ilustración decorativa (cielo estrellado) para las constelaciones de las que no hay datos de estrellas
  G.starfieldThumb = function (id) {
    let sd = 0; for (const ch of String(id)) sd = (sd * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296;
    let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="#060a1c"/>';
    for (let i = 0; i < 34; i++) { const r = 0.6 + rnd() * 1.6; s += `<circle cx="${f1(rnd() * 320)}" cy="${f1(rnd() * 130)}" r="${f1(r)}" fill="#fff" fill-opacity="${f1(0.35 + rnd() * 0.6)}"/>`; }
    return 'url("data:image/svg+xml,' + encodeURIComponent(s + '</svg>') + '")';
  };

  // ---------- catálogo: ilustración como portada y mapa dentro de la ficha ----------
  const norm = t => String(t || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  // el nombre que se ve en la tarjeta puede estar traducido (inglés): se compara con el nombre original y con el traducido
  const conByName = name => { const n = norm(name); return (G.entries || []).find(e => e.cat === 'constelacion' && (norm(e.name) === n || norm(G.t ? G.t(e.name) : e.name) === n)); };
  const saveEntries = () => { try { G.kv.set('entries', G.entries); } catch (_) { } };
  const thumbCache = {};
  function decorateCard(el) {
    if (el.__ill !== undefined || !el.classList.contains('card')) return;
    const b = el.querySelector('.card-txt b'); if (!b) return;
    const e = conByName(b.textContent); if (!e) return; // sin ficha todavía: se reintenta en el siguiente escaneo
    el.__ill = e.id;
    const hasPhoto = el.classList.contains('has-cover');
    if (hasPhoto && e.cover !== '__ill') return;
    let spec = G.conSpec(e.id, e); if (spec && spec.approx && spec.pts.length < 3) spec = null;
    const img = thumbCache[e.id] || (thumbCache[e.id] = spec ? G.starMapThumb(spec) : G.starfieldThumb(e.id));
    el.style.setProperty('--ill', 'linear-gradient(180deg,rgba(4,5,12,0) 35%,rgba(4,5,12,.88)), ' + img);
    el.setAttribute('data-ill', '1'); el.classList.add('has-cover');
  }
  function decorateEntry(head) {
    const entry = head.parentElement; if (!entry || !entry.classList.contains('entry') || entry.querySelector('.smap')) return;
    const modal = head.closest('.modal'), t = modal && modal.querySelector('.modal-head h3'); if (!t) return;
    const e = conByName(t.textContent); if (!e) return;
    const spec = G.conSpec(e.id, e); if (!spec || (spec.approx && spec.pts.length < 3)) return;
    const sec = h('section', { class: 'sec' }, h('h4', null, G.x('Mapa de la constelación', 'Constellation map')), G.starMap(spec));
    const btn = h('button', { type: 'button', class: 'chip smap-cover' }, '');
    const label = () => { btn.textContent = e.cover === '__ill' ? G.x('✓ Esta ilustración es la portada', '✓ This illustration is the cover') : G.x('🖼 Usar la ilustración como portada', '🖼 Use the illustration as cover'); };
    btn.addEventListener('click', () => { e.cover = e.cover === '__ill' ? null : '__ill'; saveEntries(); label(); });
    label(); sec.append(btn);
    const first = [...entry.children].find(x => x.classList.contains('sec'));
    entry.insertBefore(sec, first || null);
  }
  function scan(n) {
    if (n.nodeType !== 1) return;
    if (n.classList.contains('card')) decorateCard(n);
    else if (n.classList.contains('entry-head')) decorateEntry(n);
    if (n.querySelectorAll) { n.querySelectorAll('.card').forEach(decorateCard); n.querySelectorAll('.entry-head').forEach(decorateEntry); }
  }
  const safeScan = n => { try { scan(n); } catch (err) { try { console.warn('skymap', err); } catch (_) { } } };
  const start = () => {
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(safeScan))).observe(document.body, { childList: true, subtree: true });
    safeScan(document.body);
    // reintentos: las fichas pueden cargarse después de pintar las tarjetas
    [600, 1500, 3500].forEach(t => setTimeout(() => safeScan(document.body), t));
    document.addEventListener('click', () => setTimeout(() => safeScan(document.body), 350), true);
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})(window.G);

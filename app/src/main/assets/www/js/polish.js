// Girounivers v5.0 · pulido visual: transiciones y movimiento suave
(function () {
  'use strict';
  if (window.__polish) return; window.__polish = true;
  const css = `
:root { --spring: cubic-bezier(.32,.72,0,1); --out: cubic-bezier(.2,.7,.2,1); }

/* hojas (modales): entran con muelle, salen rápido; fondo con desenfoque */
.modal-back { transition: opacity .2s ease-in, backdrop-filter .2s; backdrop-filter: blur(0); -webkit-backdrop-filter: blur(0); }
.modal-back.open { transition: opacity .3s ease-out, backdrop-filter .35s; backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
.modal { transform: translateY(100%); transition: transform .22s ease-in; will-change: transform; }
.modal-back.open .modal { transform: none; transition: transform .45s var(--spring); }
.modal.dragging { transition: none !important; }
.modal-head { touch-action: none; }

/* sin botón de nueva ficha en el catálogo */
#view-catalogo .fab { display: none !important; }
.modal-head::before { content: ''; position: absolute; left: 50%; top: 6px; width: 36px; height: 4px; margin-left: -18px; border-radius: 4px; background: rgba(255,255,255,.18); }
.modal-head { position: relative; padding-top: 16px; }

/* cambio de pestaña */
.view.active { animation: pl-view .35s var(--out); }
#view-cielo.active { animation: pl-fade .4s ease-out; }
@keyframes pl-view { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@keyframes pl-fade { from { opacity: 0; } to { opacity: 1; } }

/* barra de navegación: indicador deslizante y pulsación */
#nav { position: relative; }
#nav button { transition: color .25s, transform .15s; }
#nav button:active { transform: scale(.9); }
#nav button svg { transition: transform .3s var(--spring), filter .3s; }
#nav button.active svg { transform: translateY(-2px) scale(1.08); }
#pl-ind { position: absolute; top: 0; left: 0; height: 2px; width: 28px; border-radius: 0 0 3px 3px; background: var(--gold); box-shadow: 0 0 10px rgba(255,210,138,.7); transition: transform .4s var(--spring); pointer-events: none; }

/* tarjetas: entrada escalonada y pulsación */
.grid > .card { transition: transform .18s var(--out), border-color .25s, box-shadow .25s; }
.grid > .card.pl-in { animation: pl-card .42s var(--out) backwards; animation-delay: calc(var(--i, 0) * 30ms); }
.grid > .card:active { transform: scale(.965); }
@keyframes pl-card { from { opacity: 0; transform: translateY(16px) scale(.97); } to { opacity: 1; transform: none; } }

/* chips, botones y fotos */
.chip, .chip-btn, .icon-btn { transition: background-color .25s, color .25s, border-color .25s, transform .15s; }
.chip:active, .chip-btn:active, .icon-btn:active { transform: scale(.93); }
img.pl-img { opacity: 0; transition: opacity .5s ease-out; }
img.pl-img.pl-ok { opacity: 1; }

/* aro de progreso (retos) y pantalla de inicio */
.ring { animation: pl-ring 1.1s var(--out); }
@property --p { syntax: '<number>'; inherits: false; initial-value: 0; }
@keyframes pl-ring { from { --p: 0; } }
.ring { transition: --p .8s var(--out); }
#splash.hide { transform: scale(1.04); transition: opacity .6s, transform .7s var(--out); }
#splash .logo-svg { animation: pl-logo 1.6s var(--out) both; }
@keyframes pl-logo { from { opacity: 0; transform: scale(.88) rotate(-6deg); } to { opacity: 1; transform: none; } }

@media (prefers-reduced-motion: reduce) {
  .ring { animation: none !important; }
  .view.active, #view-cielo.active, .grid > .card.pl-in { animation: none !important; }
  .modal, .modal-back, #pl-ind, #nav button svg, img.pl-img { transition-duration: .01s !important; }
}`;
  const st = document.createElement('style'); st.id = 'polish-css'; st.textContent = css; document.head.appendChild(st);

  // indicador deslizante de la barra inferior
  function nav() {
    const n = document.getElementById('nav'); if (!n) return;
    const ind = document.createElement('i'); ind.id = 'pl-ind'; n.appendChild(ind);
    const move = () => {
      const b = n.querySelector('button.active'); if (!b) return;
      ind.style.transform = `translateX(${b.offsetLeft + b.offsetWidth / 2 - 14}px)`;
    };
    new MutationObserver(move).observe(n, { subtree: true, attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', move); move(); setTimeout(move, 400);
  }

  // aparición escalonada de tarjetas y fundido de fotos
  let burst = 0, burstT = 0;
  function prepare(node) {
    if (node.nodeType !== 1) return;
    // quita el botón «Eliminar ficha» de las fichas del catálogo
    (node.matches('.btn.danger') ? [node] : node.querySelectorAll ? [...node.querySelectorAll('.btn.danger')] : []).forEach(b => {
      if (/^(Eliminar ficha|Delete entry)$/.test(b.textContent.trim())) (b.closest('.row-btns') || b).remove();
    });
    const cards = node.matches('.grid') ? node.children : node.matches('.grid > .card') ? [node] : node.querySelectorAll ? node.querySelectorAll('.grid > .card') : [];
    // solo se animan las primeras tarjetas visibles, y no al volver de cerrar una ficha
    const now = performance.now(); if (now - burstT > 120) burst = 0; burstT = now;
    for (const c of cards) {
      if (c.classList.contains('pl-in')) continue;
      if (burst >= 12) break;
      const closing = [...document.querySelectorAll('.modal-back:not(.open)')].some(m => !m.contains(c));
      if (closing) break;
      c.style.setProperty('--i', burst++); c.classList.add('pl-in');
    }
    const imgs = node.tagName === 'IMG' ? [node] : node.querySelectorAll ? node.querySelectorAll('img') : [];
    imgs.forEach(im => {
      if (im.classList.contains('pl-img') || im.closest('#splash, #top')) return;
      if (im.complete && im.naturalWidth) return;
      im.classList.add('pl-img');
      const ok = () => im.classList.add('pl-ok');
      im.addEventListener('load', ok, { once: true }); im.addEventListener('error', ok, { once: true });
    });
  }
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(prepare))).observe(document.body, { childList: true, subtree: true });
  prepare(document.body);

  // contadores que suben desde 0 (p. ej. 3/40 en Retos)
  function countUp(b) {
    if (b.__cu || matchMedia('(prefers-reduced-motion: reduce)').matches) return; b.__cu = 1;
    const m = /^(\d+)(.*)$/.exec(b.textContent); if (!m) return;
    const end = +m[1], rest = m[2]; if (end < 1) return;
    const t0 = performance.now();
    (function f(t) {
      const k = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - k, 3);
      b.textContent = Math.round(end * e) + rest; if (k < 1 && b.isConnected) requestAnimationFrame(f);
    })(t0);
  }
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType === 1) (n.matches('.ring') ? [n] : n.querySelectorAll ? [...n.querySelectorAll('.ring')] : []).forEach(r => r.firstElementChild && r.querySelector('b') && countUp(r.querySelector('b')));
  }))).observe(document.body, { childList: true, subtree: true });

  // arrastrar hacia abajo la cabecera de una hoja para cerrarla
  let drag = null;
  document.addEventListener('pointerdown', e => {
    const head = e.target.closest && e.target.closest('.modal-head'); if (!head || e.target.closest('button')) return;
    const sheet = head.parentElement; drag = { sheet, y0: e.clientY, t0: performance.now(), dy: 0, id: e.pointerId };
    sheet.classList.add('dragging'); try { head.setPointerCapture(e.pointerId); } catch (_) {}
  });
  document.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    drag.dy = Math.max(0, e.clientY - drag.y0); drag.sheet.style.transform = `translateY(${drag.dy}px)`;
  });
  const end = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const { sheet, dy, t0 } = drag; drag = null; sheet.classList.remove('dragging');
    const fast = dy / Math.max(1, performance.now() - t0) > .6;
    sheet.style.transform = '';
    if (dy > 120 || (fast && dy > 40)) { const x = sheet.querySelector('.modal-head .icon-btn'); if (x) x.click(); }
  };
  document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end);

  // si hay una versión nueva de la web (service worker nuevo), recarga sola una vez
  try {
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      let done = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (!done) { done = true; location.reload(); } });
    }
  } catch (_) {}

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', nav); else nav();
})();

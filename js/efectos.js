/* Bajo la Lupa v2 · efectos.js. Confeti, mascota «Lupi», destellos al pulsar, paralaje de la portada y carga de videos 3D de Blender
   (si existen en assets/v2/; si no, quedan los respaldos en CSS y SVG). Todo se desactiva con prefers-reduced-motion. */
(function (global) {
 'use strict';
 var BLL = global.BLL = global.BLL || {}, D = global.document, NS = 'http://www.w3.org/2000/svg';
 var COLORES = ['#FF6B6B', '#FFC84A', '#2BD9A0', '#4DC9FF', '#FF8FB3', '#9C8BFA', '#FFE066'];
 var mq = null;
 /* Videos a cuadro completo (sin transparencia): admiten webm y mp4 */
 var OPACOS = ['hero-loop', 'hero-full-loop', 'hero-full-vertical-loop', 'mapa-intro'];
 function ahorro() { try { var c = global.navigator.connection; return !!(c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))); } catch (e) { return false; } }
 function url(r) { return BLL.ui && BLL.ui.url ? BLL.ui.url(r) : r; }
 function reducido() { try { mq = mq || global.matchMedia('(prefers-reduced-motion: reduce)'); return !!mq.matches; } catch (e) { return false; } }
 function el(tag, a, kids) {
  var e = D.createElementNS(NS, tag), k;
  for (k in a) e.setAttribute(k, a[k]);
  (kids || []).forEach(function (c) { e.appendChild(c); });
  return e;
 }

 /* ---------- Confeti en canvas ---------- */
 var cv = null, cx = null, parts = [], raf = 0, ultimo = 0;
 function lienzo() {
  if (cv && cv.isConnected) return cv;
  cv = D.createElement('canvas');
  cv.className = 'confeti'; cv.setAttribute('aria-hidden', 'true');
  D.body.appendChild(cv);
  cx = cv.getContext('2d');
  var dpr = Math.min(global.devicePixelRatio || 1, 2);
  cv.width = Math.round(global.innerWidth * dpr); cv.height = Math.round(global.innerHeight * dpr);
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return cv;
 }
 function estrella(c, r) {
  var i, a;
  c.beginPath();
  for (i = 0; i < 10; i++) { a = i * Math.PI / 5 - Math.PI / 2; c.lineTo(Math.cos(a) * (i % 2 ? r * 0.45 : r), Math.sin(a) * (i % 2 ? r * 0.45 : r)); }
  c.closePath(); c.fill();
 }
 function paso(t) {
  var dt = Math.min(0.05, (t - ultimo) / 1000 || 0.016), i, p, vivos = 0;
  ultimo = t;
  cx.clearRect(0, 0, global.innerWidth, global.innerHeight);
  for (i = 0; i < parts.length; i++) {
   p = parts[i];
   if (p.v <= 0) continue;
   p.vy += 900 * dt; p.vx *= 0.992; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.v -= dt;
   if (p.y > global.innerHeight + 30) p.v = 0;
   if (p.v <= 0) continue;
   vivos++;
   cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.globalAlpha = Math.min(1, p.v * 1.6); cx.fillStyle = p.c;
   if (p.f === 0) cx.fillRect(-p.s, -p.s * 0.5, p.s * 2, p.s); else if (p.f === 1) { cx.beginPath(); cx.arc(0, 0, p.s * 0.7, 0, 6.3); cx.fill(); } else estrella(cx, p.s * 1.2);
   cx.restore();
  }
  if (vivos) raf = global.requestAnimationFrame(paso);
  else { raf = 0; parts = []; if (cv && cv.parentNode) cv.parentNode.removeChild(cv); cv = null; }
 }
 /* confeti({x, y, n, fuerza, angulo, abanico}) con x,y en píxeles de la ventana; sin x,y sale de abajo al centro */
 function confeti(o) {
  if (reducido() || !D || !D.body) return false;
  o = o || {};
  lienzo();
  var n = o.n || 90, x = o.x != null ? o.x : global.innerWidth / 2, y = o.y != null ? o.y : global.innerHeight * 0.62, i, a, v;
  for (i = 0; i < n; i++) {
   a = (o.angulo != null ? o.angulo : -Math.PI / 2) + (Math.random() - 0.5) * (o.abanico || 2.6);
   v = (o.fuerza || 620) * (0.45 + Math.random() * 0.7);
   parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, vr: (Math.random() - 0.5) * 14, s: 4 + Math.random() * 5, c: COLORES[(Math.random() * COLORES.length) | 0], f: (Math.random() * 3) | 0, v: 1.6 + Math.random() * 1.4 });
  }
  if (!raf) { ultimo = global.performance.now(); raf = global.requestAnimationFrame(paso); }
  return true;
 }
 function lluvia() { confeti({ n: 70, x: global.innerWidth * 0.2, y: global.innerHeight * 0.7, angulo: -1.1, abanico: 1, fuerza: 760 }); confeti({ n: 70, x: global.innerWidth * 0.8, y: global.innerHeight * 0.7, angulo: -2.05, abanico: 1, fuerza: 760 }); global.setTimeout(function () { confeti({ n: 110, fuerza: 820 }); }, 280); }
 /* Destello pequeño al pulsar: seis chispas desde el punto del clic */
 function chispas(x, y) {
  if (reducido() || !D || !D.body) return;
  var i, s;
  for (i = 0; i < 6; i++) {
   s = D.createElement('span'); s.className = 'chispa'; s.setAttribute('aria-hidden', 'true');
   s.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--dx:' + Math.round(Math.cos(i * 1.047) * 34) + 'px;--dy:' + Math.round(Math.sin(i * 1.047) * 34) + 'px;background:' + COLORES[(i + (x | 0)) % COLORES.length];
   D.body.appendChild(s);
   global.setTimeout((function (n) { return function () { if (n.parentNode) n.parentNode.removeChild(n); }; })(s), 650);
  }
 }

 /* ---------- Lupi, la lupa mascota (SVG propio; si hay lupa-mascota.webm de Blender se usa ese video) ---------- */
 function lupiSVG() {
  var s = el('svg', { viewBox: '0 0 140 170', class: 'lupi__svg', 'aria-hidden': 'true', focusable: 'false' });
  s.appendChild(el('rect', { x: 61, y: 108, width: 18, height: 52, rx: 9, fill: '#6C5CE7', stroke: '#2A1B6E', 'stroke-width': 4 }));
  s.appendChild(el('rect', { x: 58, y: 108, width: 24, height: 11, rx: 4, fill: '#FFC84A', stroke: '#2A1B6E', 'stroke-width': 3 }));
  s.appendChild(el('circle', { cx: 70, cy: 62, r: 54, fill: '#FF6B6B', stroke: '#2A1B6E', 'stroke-width': 4 }));
  s.appendChild(el('circle', { cx: 70, cy: 62, r: 42, fill: '#8EE0FF', stroke: '#FFC84A', 'stroke-width': 4 }));
  s.appendChild(el('path', { d: 'M40 50 A32 32 0 0 1 62 34', fill: 'none', stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: '.8' }));
  var ojos = el('g', { class: 'lupi__ojos' });
  [-15, 15].forEach(function (dx) {
   var g = el('g', { class: 'lupi__ojo', transform: 'translate(' + (70 + dx) + ' 58)' });
   g.appendChild(el('ellipse', { rx: 10, ry: 12, fill: '#fff', stroke: '#2A1B6E', 'stroke-width': 3 }));
   g.appendChild(el('circle', { class: 'lupi__pupila', r: 5.5, fill: '#2A1B6E' }));
   ojos.appendChild(g);
  });
  s.appendChild(ojos);
  s.appendChild(el('circle', { cx: 46, cy: 76, r: 6, fill: '#FF8FB3', opacity: '.8' }));
  s.appendChild(el('circle', { cx: 94, cy: 76, r: 6, fill: '#FF8FB3', opacity: '.8' }));
  s.appendChild(el('path', { class: 'lupi__boca', d: 'M56 80 Q70 94 84 80', fill: 'none', stroke: '#2A1B6E', 'stroke-width': 4, 'stroke-linecap': 'round' }));
  s.appendChild(el('path', { class: 'lupi__ceja', d: 'M52 42 Q60 36 68 41 M72 41 Q80 36 88 42', fill: 'none', stroke: '#2A1B6E', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
  return s;
 }
 /* activo(nombre, clase, una): video 3D de Blender. Los de fondo transparente (todos menos hero-loop) son webm VP9 con alfa: si el navegador no los reproduce se devuelve null y queda el respaldo CSS/SVG
    (el mp4 no tiene alfa y se vería con recuadro). una=true: se reproduce una vez y se quita solo. */
 function activo(nombre, clase, una, quitar) {
  var A = BLL.activos, a = A && A.animaciones && A.animaciones[nombre], v, s, alfa = OPACOS.indexOf(nombre) < 0;
  if (!a || (!a.webm && !a.mp4) || reducido() || ahorro()) return null;
  if (alfa) {
   if (!a.webm) return null;
   try { v = D.createElement('video'); if (!v.canPlayType || !/probably|maybe/.test(v.canPlayType('video/webm; codecs="vp9"'))) return null; } catch (e) { return null; }
  }
  v = D.createElement('video');
  v.className = 'activo ' + (clase || ''); v.muted = true; v.loop = !una; v.autoplay = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
  v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
  if (a.poster) v.poster = url(A.ruta + a.poster);
  if (a.mp4 && !alfa) { s = D.createElement('source'); s.src = url(A.ruta + a.mp4); s.type = 'video/mp4'; v.appendChild(s); }
  if (a.webm) { s = D.createElement('source'); s.src = url(A.ruta + a.webm); s.type = 'video/webm; codecs="vp9"'; v.appendChild(s); }
  if (false) { s = D.createElement('source'); s.src = url(A.ruta + a.mp4); s.type = 'video/mp4'; v.appendChild(s); }
  v.addEventListener('error', function () { v.classList.add('activo--roto'); }, true);
  if (quitar) { v.addEventListener('ended', function () { if (v.parentNode) v.parentNode.removeChild(v); }); global.setTimeout(function () { if (v.parentNode) v.parentNode.removeChild(v); }, 6000); }
  return v;
 }
 /* Animación de un solo uso superpuesta en la ventana: (nombre, x, y, tam) con x,y en píxeles de la ventana */
 function destello(nombre, x, y, tam) {
  var v = activo(nombre, 'activo--flota', true, true);
  if (!v || !D.body) return false;
  tam = tam || 360; v.style.cssText = 'left:' + (x - tam / 2) + 'px;top:' + (y - tam / 2) + 'px;width:' + tam + 'px;height:' + tam + 'px';
  D.body.appendChild(v); return true;
 }
 /* Hero de la portada: prefiere el de pantalla completa de Blender (hero-full-loop / hero-full-vertical-loop) y cae a hero-loop */
 function hero() {
  var A = BLL.activos, an = (A && A.animaciones) || {}, vert = global.innerHeight > global.innerWidth, orden = vert ? ['hero-full-vertical-loop', 'hero-full-loop', 'hero-loop'] : ['hero-full-loop', 'hero-loop'], i, n;
  for (i = 0; i < orden.length; i++) { n = orden[i]; if (an[n]) return { nombre: n, completo: n !== 'hero-loop', datos: an[n], video: activo(n, 'portada__video'), ruta: A.ruta }; }
  return null;
 }
 var lupi = null, burbuja = null, tBurbuja = 0;
 function montarLupi(host) {
  if (!host) return null;
  host.textContent = '';
  var cont = D.createElement('div'), vid = activo('lupa-mascota', 'lupi__video');
  cont.className = 'lupi'; cont.setAttribute('data-estado', 'idle');
  burbuja = D.createElement('p'); burbuja.className = 'lupi__burbuja'; burbuja.hidden = true;
  cont.appendChild(burbuja);
  cont.appendChild(vid || lupiSVG());
  host.appendChild(cont);
  lupi = cont;
  return cont;
 }
 function estadoLupi(e, texto, ms) {
  if (!lupi || !lupi.isConnected) return;
  lupi.setAttribute('data-estado', e);
  if (burbuja && texto) {
   burbuja.textContent = texto; burbuja.hidden = false;
   global.clearTimeout(tBurbuja);
   tBurbuja = global.setTimeout(function () { if (burbuja) burbuja.hidden = true; }, ms || 4200);
  }
  global.setTimeout(function () { if (lupi && lupi.getAttribute('data-estado') === e) lupi.setAttribute('data-estado', 'idle'); }, 1300);
 }
 /* Las pupilas siguen al puntero (solo un cálculo por movimiento; sin movimiento reducido) */
 function seguirPuntero() {
  if (!D || reducido()) return;
  var pend = false, px = 0, py = 0;
  D.addEventListener('pointermove', function (ev) {
   px = ev.clientX; py = ev.clientY;
   if (pend) return;
   pend = true;
   global.requestAnimationFrame(function () {
    pend = false;
    [].forEach.call(D.querySelectorAll('.lupi__svg, .portada__lupa'), function (s) {
     var r = s.getBoundingClientRect(), dx, dy, d, k;
     if (!r.width) return;
     dx = px - (r.left + r.width / 2); dy = py - (r.top + r.height * 0.4); d = Math.hypot(dx, dy) || 1; k = Math.min(1, d / 220);
     s.style.setProperty('--ox', (dx / d * 3.2 * k).toFixed(2) + 'px'); s.style.setProperty('--oy', (dy / d * 3.2 * k).toFixed(2) + 'px');
    });
   });
  }, { passive: true });
 }
 /* Paralaje suave del panel héroe de la portada */
 function paralaje(host) {
  if (!host || reducido()) return;
  host.addEventListener('pointermove', function (ev) {
   var r = host.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
   host.style.setProperty('--px', (x * 14).toFixed(1) + 'px'); host.style.setProperty('--py', (y * 10).toFixed(1) + 'px');
   host.style.setProperty('--rx', (-y * 5).toFixed(1) + 'deg'); host.style.setProperty('--ry', (x * 7).toFixed(1) + 'deg');
  }, { passive: true });
  host.addEventListener('pointerleave', function () { ['--px', '--py', '--rx', '--ry'].forEach(function (k) { host.style.removeProperty(k); }); });
 }
 /* Un clic cualquiera sobre un botón suelta chispas */
 function vincular() {
  if (!D) return;
  D.addEventListener('click', function (ev) {
   var b = ev.target && ev.target.closest && ev.target.closest('button, .opcion, .casilla, [data-accion]');
   if (!b || b.disabled || (ev.clientX === 0 && ev.clientY === 0)) return;
   chispas(ev.clientX, ev.clientY);
  }, true);
  seguirPuntero();
 }
 BLL.efectos = { confeti: confeti, lluvia: lluvia, chispas: chispas, montarLupi: montarLupi, estadoLupi: estadoLupi, activo: activo, hero: hero, destello: destello, paralaje: paralaje, reducido: reducido, vincular: vincular, lupiSVG: lupiSVG };
})(typeof window !== 'undefined' ? window : globalThis);

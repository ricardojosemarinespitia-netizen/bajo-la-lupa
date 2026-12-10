/* Bajo la Lupa v2 · mapa.js. Mapa del tesoro interactivo: arrastre, zoom (rueda tras hacer clic, botones, pellizco, teclado), tooltip al pasar o enfocar,
   estaciones bloqueadas/desbloqueadas, camino que se dibuja al cerrar cada misión y cofre final.
   Datos: BLL.mapaDatos (data/mapa-coords.json → js/mapa-coords.js). Imágenes: assets/v2/ (marcadores ahora; renders de Blender después, mismos nombres). */
(function (global) {
 'use strict';
 var BLL = global.BLL = global.BLL || {}, D = global.document, NS = 'http://www.w3.org/2000/svg', RUTA = 'assets/v2/';
 var limpiezas = [], cam = null;
 function url(r) { return BLL.ui && BLL.ui.url ? BLL.ui.url(r) : r; }
 function h(tag, a, kids) {
  var e = D.createElement(tag), k;
  for (k in (a || {})) { if (a[k] == null || a[k] === false) continue; if (k === 'text') e.textContent = a[k]; else e.setAttribute(k, a[k] === true ? '' : a[k]); }
  [].concat(kids || []).forEach(function (c) { if (c != null && c !== false) e.appendChild(typeof c === 'string' ? D.createTextNode(c) : c); });
  return e;
 }
 function s(tag, a, kids, p) {
  var e = D.createElementNS(NS, tag), k;
  for (k in (a || {})) e.setAttribute(k, a[k]);
  [].concat(kids || []).forEach(function (c) { if (c) e.appendChild(c); });
  if (p) p.appendChild(c_(e));
  return e;
 }
 function c_(e) { return e; }
 function f(t, d) { return String(t).replace(/\{(\w+)\}/g, function (m, k) { return d && d[k] != null ? d[k] : m; }); }
 function entre(v, a, b) { return Math.max(a, Math.min(b, v)); }
 function suave(pts) {
  var d = 'M' + pts[0][0] + ',' + pts[0][1], i, p0, p1, p2, p3;
  for (i = 0; i < pts.length - 1; i++) {
   p0 = pts[Math.max(0, i - 1)]; p1 = pts[i]; p2 = pts[i + 1]; p3 = pts[Math.min(pts.length - 1, i + 2)];
   d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ',' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + ' ' + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ',' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + ' ' + p2[0] + ',' + p2[1];
  }
  return d;
 }
 function icono(nombre) {
  var sv = s('svg', { viewBox: '0 0 24 24', class: 'mapa__ico', 'aria-hidden': 'true', focusable: 'false' });
  sv.appendChild(s('path', { d: { mas: 'M12 5v14M5 12h14', menos: 'M5 12h14', todo: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', objetivo: 'M12 3v4M12 17v4M3 12h4M17 12h4' }[nombre], fill: 'none', stroke: 'currentColor', 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  if (nombre === 'objetivo') sv.appendChild(s('circle', { cx: 12, cy: 12, r: 3.4, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.4 }));
  return sv;
 }
 function candado() {
  var sv = s('svg', { viewBox: '0 0 32 32', class: 'estacion__candado-svg', 'aria-hidden': 'true', focusable: 'false' });
  sv.appendChild(s('path', { d: 'M10 14v-4a6 6 0 0 1 12 0v4', fill: 'none', stroke: '#2A1B6E', 'stroke-width': 4, 'stroke-linecap': 'round' }));
  sv.appendChild(s('rect', { x: 6, y: 13, width: 20, height: 15, rx: 4, fill: '#FFC84A', stroke: '#2A1B6E', 'stroke-width': 3 }));
  sv.appendChild(s('circle', { cx: 16, cy: 20, r: 2.4, fill: '#2A1B6E' }));
  return sv;
 }
 function cofreSVG() {
  var sv = s('svg', { viewBox: '0 0 200 190', class: 'cofre__svg', 'aria-hidden': 'true', focusable: 'false' });
  sv.appendChild(s('ellipse', { cx: 100, cy: 170, rx: 86, ry: 14, fill: '#000', opacity: '.18' }));
  sv.appendChild(s('g', { class: 'cofre__monedas' }, [s('circle', { cx: 70, cy: 90, r: 14, fill: '#FFC84A', stroke: '#B8860B', 'stroke-width': 3 }), s('circle', { cx: 104, cy: 82, r: 14, fill: '#FFE066', stroke: '#B8860B', 'stroke-width': 3 }), s('circle', { cx: 134, cy: 92, r: 13, fill: '#FFC84A', stroke: '#B8860B', 'stroke-width': 3 })]));
  sv.appendChild(s('path', { class: 'cofre__rayos', d: 'M100 100 L40 20 M100 100 L100 6 M100 100 L160 20', stroke: '#FFE066', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: '0' }));
  sv.appendChild(s('rect', { x: 24, y: 96, width: 152, height: 72, rx: 10, fill: '#B9773B', stroke: '#5A3512', 'stroke-width': 5 }));
  sv.appendChild(s('rect', { x: 24, y: 118, width: 152, height: 12, fill: '#FFC84A', stroke: '#5A3512', 'stroke-width': 3 }));
  sv.appendChild(s('rect', { x: 86, y: 110, width: 28, height: 36, rx: 6, fill: '#FFC84A', stroke: '#5A3512', 'stroke-width': 4 }));
  sv.appendChild(s('circle', { cx: 100, cy: 126, r: 4.5, fill: '#5A3512' }));
  sv.appendChild(s('g', { class: 'cofre__tapa' }, [s('path', { d: 'M24 96 Q24 46 100 46 Q176 46 176 96 Z', fill: '#D9914A', stroke: '#5A3512', 'stroke-width': 5 }), s('path', { d: 'M24 82 L176 82', stroke: '#FFC84A', 'stroke-width': 10 }), s('rect', { x: 88, y: 72, width: 24, height: 22, rx: 5, fill: '#FFC84A', stroke: '#5A3512', 'stroke-width': 4 })]));
  return sv;
 }
 function nube(x, y, escala, dur, ret) {
  var n = h('span', { class: 'mapa__nube', 'aria-hidden': 'true', style: 'left:' + x + 'px;top:' + y + 'px;--esc:' + escala + ';animation-duration:' + dur + 's;animation-delay:-' + ret + 's' });
  return n;
 }

 function pos(e) {
  var d = BLL.mapaDatos, W = d.base.ancho, H = d.base.alto, z = e.zona, c = e.caja;
  return { btn: 'left:' + (z.x / W * 100) + '%;top:' + (z.y / H * 100) + '%;width:' + (z.ancho / W * 100) + '%;height:' + (z.alto / H * 100) + '%',
   img: 'left:' + ((c.x - z.x) / z.ancho * 100) + '%;top:' + ((c.y - z.y) / z.alto * 100) + '%;width:' + (c.ancho / z.ancho * 100) + '%;height:' + (c.alto / z.alto * 100) + '%' };
 }
 function limpiar() { limpiezas.splice(0).forEach(function (fn) { try { fn(); } catch (e) { /* ya no existe */ } }); }

 /* o: { casos:[{id,n,estado,puntos}], cerrados, animar:-1|tramo, textos, reducido, alVer }  → elemento .mapa */
 function vista(o) {
  limpiar();
  var d = global.BLL.mapaDatos, W = d.base.ancho, H = d.base.alto, T = o.textos, red = !!o.reducido;
  var pequeno = global.innerWidth < 700, archivo = pequeno ? d.base.archivoPequeno : d.base.archivo;
  var raiz = h('div', { class: 'mapa' }), visor = h('div', { class: 'mapa__visor', tabindex: '0', role: 'group', 'aria-roledescription': 'mapa', 'aria-label': T.aria }), mundo = h('div', { class: 'mapa__mundo', style: 'width:' + W + 'px;height:' + H + 'px' });
  var tip = h('div', { class: 'mapa__tip', 'aria-hidden': 'true', hidden: true }), ctrl = h('div', { class: 'mapa__controles', role: 'group', 'aria-label': T.controles });
  var base = h('img', { class: 'mapa__base', src: url(RUTA + archivo), width: W, height: H, alt: '', draggable: 'false', decoding: 'async' });
  var svg = s('svg', { class: 'mapa__camino', viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true', focusable: 'false' });
  var defs = s('defs'), g = s('g'), cerr = o.cerrados, tramos = d.tramos, dibujados = Math.min(tramos.length, cerr + 1), tramosD = tramos.map(suave), walker = null, anim = o.animar;
  svg.appendChild(defs); svg.appendChild(g);
  tramosD.forEach(function (td, i) {
   g.appendChild(s('path', { d: td, class: 'camino__fantasma', fill: 'none' }));
  });
  tramosD.forEach(function (td, i) {
   if (i >= dibujados) return;
   var gr = s('g', { class: 'camino__hecho' + (i === anim ? ' camino__hecho--nuevo' : ''), 'data-tramo': i }), m;
   if (i === anim && !red) {
    m = s('mask', { id: 'bll-m' + i, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H });
    m.appendChild(s('path', { d: td, fill: 'none', stroke: '#fff', 'stroke-width': 60, 'stroke-linecap': 'round', pathLength: 100, class: 'camino__mascara' }));
    defs.appendChild(m); gr.setAttribute('mask', 'url(#bll-m' + i + ')');
   }
   gr.appendChild(s('path', { d: td, class: 'camino__borde', fill: 'none' }));
   gr.appendChild(s('path', { d: td, class: 'camino__punteado', fill: 'none' }));
   svg.appendChild(gr);
  });
  mundo.appendChild(base); mundo.appendChild(svg);
  [[160, 130, 1, 70, 0], [900, 40, 1.3, 95, 40], [1500, 980, 1, 80, 20]].forEach(function (n) { mundo.appendChild(nube(n[0], n[1], n[2], n[3], n[4])); });

  /* Salida */
  mundo.appendChild(h('span', { class: 'mapa__salida', 'aria-hidden': 'true', style: 'left:' + (d.inicio.x / W * 100) + '%;top:' + (d.inicio.y / H * 100) + '%', text: T.salida }));

  /* Estaciones */
  var botones = [];
  d.estaciones.forEach(function (e) {
   var c = o.casos[e.n - 1], est = c.estado, nueva = !red && o.nueva === e.n;
   var tx = est === 'cerrado' ? f(T.cerrada, { puntos: c.puntos }) : est === 'bloqueado' ? f(T.bloqueada, { n: e.n - 1 }) : est === 'en-curso' ? T.enCurso : T.disponible;
   var ps = pos(e), b = h('button', { type: 'button', class: 'estacion estacion--' + est + (nueva ? ' estacion--nueva' : ''), 'data-accion': 'abrir', 'data-caso': e.id, 'data-n': e.n, 'data-estado': est,
    'aria-label': f(T.estacion, { n: e.n, nombre: e.nombre }) + ' ' + tx + '.', 'aria-disabled': est === 'bloqueado' ? 'true' : null,
    style: ps.btn }, [
    h('img', { class: 'estacion__img', src: url(RUTA + e.archivo), alt: '', draggable: 'false', decoding: 'async', width: 512, height: 512, style: ps.img }),
    h('span', { class: 'estacion__num', 'aria-hidden': 'true', text: String(e.n) }),
    h('span', { class: 'estacion__candado', 'aria-hidden': 'true' }, [candado()]),
    h('span', { class: 'estacion__sello', 'aria-hidden': 'true', text: '★' }),
    h('span', { class: 'estacion__rotulo', 'aria-hidden': 'true', text: e.nombre })]);
   b._tip = { nombre: e.nombre, estado: tx, pista: e.pista, n: e.n };
   botones.push(b); mundo.appendChild(b);
  });
  /* Cofre */
  var co = d.cofre, cps = pos(co), listo = cerr >= 5, cofre = h('button', { type: 'button', class: 'cofre ' + (listo ? 'cofre--listo' : 'cofre--cerrado') + (listo && !red && o.nueva === 6 ? ' cofre--nuevo' : ''), 'data-accion': 'cofre', 'data-estado': listo ? 'listo' : 'bloqueado',
   'aria-label': T.cofre + '. ' + (listo ? T.cofreListo : T.cofreBloqueado), 'aria-disabled': listo ? null : 'true',
   style: cps.btn }, [
   h('img', { class: 'estacion__img cofre__img', src: url(RUTA + co.archivo), alt: '', draggable: 'false', decoding: 'async', width: 512, height: 512, style: cps.img }), h('span', { class: 'estacion__candado', 'aria-hidden': 'true' }, [candado()]), h('span', { class: 'estacion__rotulo', 'aria-hidden': 'true', text: T.cofre })]);
  cofre._tip = { nombre: T.cofre, estado: listo ? T.cofreListo : T.cofreBloqueado, pista: '', n: 6 };
  botones.push(cofre); mundo.appendChild(cofre);
  visor.appendChild(mundo);

  /* Controles */
  function cb(id, ic, txt) { return h('button', { type: 'button', class: 'mapa__ctrl', 'data-ctrl': id, 'aria-label': txt, title: txt }, [icono(ic)]); }
  ctrl.appendChild(cb('mas', 'mas', T.acercar)); ctrl.appendChild(cb('menos', 'menos', T.alejar)); ctrl.appendChild(cb('todo', 'todo', T.verTodo)); ctrl.appendChild(cb('actual', 'objetivo', T.irActual));
  visor.appendChild(tip); visor.appendChild(ctrl);
  raiz.appendChild(visor);
  raiz.appendChild(h('p', { class: 'mapa__ayuda' }, [T.ayuda]));

  /* ---------- Cámara ---------- */
  var k = 1, x = 0, y = 0, vw = 1, vh = 1, KMAX = 2.4, activo = false, seguir = false;
  function medir() { var r = visor.getBoundingClientRect(); vw = r.width || 1; vh = r.height || 1; }
  function kmin() { return Math.min(vw / W, vh / H); }
  function acotar() {
    k = entre(k, kmin(), KMAX);
    var sw = W * k, sh = H * k;
    x = sw <= vw ? (vw - sw) / 2 : entre(x, vw - sw, 0);
    y = sh <= vh ? (vh - sh) / 2 : entre(y, vh - sh, 0);
  }
  function aplicar(sua) {
    mundo.classList.toggle('mapa__mundo--suave', !!sua && !red);
    mundo.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + k.toFixed(4) + ')';
    visor.style.setProperty('--k', k.toFixed(3));
    cam = { k: k, x: x, y: y, vw: vw, vh: vh };
  }
  function centrar(px, py, kk, sua) { if (kk) k = kk; acotar(); x = vw / 2 - px * k; y = vh / 2 - py * k; acotar(); aplicar(sua); }
  function zoomEn(cx, cy, factor, sua) { var wx = (cx - x) / k, wy = (cy - y) / k; k = entre(k * factor, kmin(), KMAX); x = cx - wx * k; y = cy - wy * k; acotar(); aplicar(sua); }
  function kInicial() { return pequeno ? Math.max(kmin(), 0.5) : kmin(); }
  function foco() {
    var n = cerr >= 5 ? d.cofre : d.estaciones[Math.min(cerr, 4)];
    return { x: n.centro.x, y: n.centro.y };
  }
  medir();
  var inicial = cam && Math.abs(cam.vw - vw) < 2 && Math.abs(cam.vh - vh) < 2;
  if (inicial) { k = cam.k; x = cam.x; y = cam.y; acotar(); aplicar(false); } else { k = kInicial(); acotar(); var fi = foco(); centrar(fi.x, fi.y, k, false); }
  /* Tras montarse en la página se recalcula el tamaño y se centra en la misión actual */
  global.requestAnimationFrame(function () {
   medir();
   if (!inicial) { var f0 = foco(); centrar(f0.x, f0.y, kInicial(), false); }
   if (anim < 0 || red) { var f1 = foco(); global.requestAnimationFrame(function () { centrar(f1.x, f1.y, Math.max(k, pequeno ? 0.6 : kmin()), true); }); }
   else caminar();
  });
  function enfocarEstacion(b) {
   var r = b.getBoundingClientRect(), v = visor.getBoundingClientRect(), pad = 70;
   if (r.left < v.left + pad || r.right > v.right - pad || r.top < v.top + pad || r.bottom > v.bottom - pad) {
    var n = b._tip.n, e = n === 6 ? d.cofre : d.estaciones[n - 1];
    centrar(e.centro.x, e.centro.y, Math.max(k, 0.7), true);
   }
  }

  /* Recorrido animado del camino recién abierto */
  function caminar() {
   var gr = svg.querySelector('.camino__hecho--nuevo'), p = gr && gr.querySelector('.camino__punteado');
   if (!p || !p.getTotalLength) return;
   var len = p.getTotalLength(), t0 = null, dur = 2200, kk = Math.max(kInicial(), pequeno ? 0.7 : 0.8);
   walker = s('g', { class: 'caminante', 'aria-hidden': 'true' }, [s('circle', { r: 20, fill: '#FFE066', stroke: '#2A1B6E', 'stroke-width': 5 }), s('circle', { r: 9, fill: '#8EE0FF', stroke: '#2A1B6E', 'stroke-width': 3 }), s('path', { d: 'M8 8 L22 22', stroke: '#2A1B6E', 'stroke-width': 6, 'stroke-linecap': 'round' })]);
   svg.appendChild(walker);
   seguir = true;
   gr.classList.add('camino__hecho--corre');
   if (BLL.audio) BLL.audio.tocar('paso');
   var p0 = p.getPointAtLength(0); centrar(p0.x, p0.y, kk, false);
   function cuadro(t) {
    if (!walker || !walker.isConnected) return;
    if (t0 == null) t0 = t;
    var u = Math.min(1, (t - t0) / dur), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, pt = p.getPointAtLength(len * e);
    walker.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');
    if (seguir) centrar(pt.x, pt.y, kk, false);
    if (u < 1) global.requestAnimationFrame(cuadro);
    else { if (walker.parentNode) walker.parentNode.removeChild(walker); walker = null; seguir = false; var f2 = foco(); centrar(f2.x, f2.y, kk, true); if (o.alVer) o.alVer(); }
   }
   global.requestAnimationFrame(cuadro);
  }
  function soltarSeguir() { seguir = false; }

  /* ---------- Arrastre, pellizco, rueda, teclado ---------- */
  var ptrs = {}, nptr = 0, arr = false, d0 = 0, ini = null, suprimir = false, k0 = 1;
  function dist() { var ids = Object.keys(ptrs); return Math.hypot(ptrs[ids[0]].x - ptrs[ids[1]].x, ptrs[ids[0]].y - ptrs[ids[1]].y); }
  function alBajar(ev) {
   if (ev.target.closest && ev.target.closest('.mapa__controles')) return;
   ptrs[ev.pointerId] = { x: ev.clientX, y: ev.clientY }; nptr = Object.keys(ptrs).length; soltarSeguir(); activo = true; ocultarTip();
   ini = { x: ev.clientX, y: ev.clientY, px: x, py: y };
   if (nptr === 2) { d0 = dist(); k0 = k; arr = true; }
  }
  function alMover(ev) {
   if (!ptrs[ev.pointerId]) return;
   ptrs[ev.pointerId].x = ev.clientX; ptrs[ev.pointerId].y = ev.clientY;
   if (nptr === 2) {
    var ids = Object.keys(ptrs), r = visor.getBoundingClientRect(), cx = (ptrs[ids[0]].x + ptrs[ids[1]].x) / 2 - r.left, cy = (ptrs[ids[0]].y + ptrs[ids[1]].y) / 2 - r.top;
    var f2 = entre(k0 * dist() / d0, kmin(), KMAX) / k; zoomEn(cx, cy, f2, false); return;
   }
   if (!arr && Math.hypot(ev.clientX - ini.x, ev.clientY - ini.y) > 6) { arr = true; try { visor.setPointerCapture(ev.pointerId); } catch (e) { /* sin captura */ } visor.classList.add('mapa__visor--arrastra'); }
   if (arr) { x = ini.px + (ev.clientX - ini.x); y = ini.py + (ev.clientY - ini.y); acotar(); aplicar(false); }
  }
  function alSubir(ev) {
   if (!ptrs[ev.pointerId]) return;
   delete ptrs[ev.pointerId]; nptr = Object.keys(ptrs).length;
   if (arr) { suprimir = true; global.setTimeout(function () { suprimir = false; }, 0); }
   if (nptr === 0) { arr = false; visor.classList.remove('mapa__visor--arrastra'); }
   else if (nptr === 1) { var i = Object.keys(ptrs)[0]; ini = { x: ptrs[i].x, y: ptrs[i].y, px: x, py: y }; }
  }
  visor.addEventListener('pointerdown', alBajar);
  visor.addEventListener('pointermove', alMover);
  visor.addEventListener('pointerup', alSubir);
  visor.addEventListener('pointercancel', alSubir);
  visor.addEventListener('click', function (ev) { if (suprimir) { ev.stopPropagation(); ev.preventDefault(); } }, true);
  visor.addEventListener('dblclick', function (ev) { if (ev.target.closest('.estacion, .cofre, .mapa__controles')) return; var r = visor.getBoundingClientRect(); zoomEn(ev.clientX - r.left, ev.clientY - r.top, 1.6, true); });
  visor.addEventListener('wheel', function (ev) {
   if (!(activo || ev.ctrlKey || ev.metaKey)) return;
   ev.preventDefault(); soltarSeguir();
   var r = visor.getBoundingClientRect(); zoomEn(ev.clientX - r.left, ev.clientY - r.top, Math.exp(-ev.deltaY * (ev.ctrlKey ? 0.01 : 0.0016)), false);
  }, { passive: false });
  visor.addEventListener('pointerleave', function (ev) { if (ev.pointerType === 'mouse') activo = false; });
  visor.addEventListener('keydown', function (ev) {
   if (ev.target !== visor) return;
   var paso = 90, m = { ArrowLeft: [paso, 0], ArrowRight: [-paso, 0], ArrowUp: [0, paso], ArrowDown: [0, -paso] }[ev.key];
   soltarSeguir();
   if (m) { ev.preventDefault(); x += m[0]; y += m[1]; acotar(); aplicar(true); }
   else if (ev.key === '+' || ev.key === '=') { ev.preventDefault(); zoomEn(vw / 2, vh / 2, 1.3, true); }
   else if (ev.key === '-' || ev.key === '_') { ev.preventDefault(); zoomEn(vw / 2, vh / 2, 1 / 1.3, true); }
   else if (ev.key === '0') { ev.preventDefault(); k = kmin(); centrar(W / 2, H / 2, k, true); }
  });
  ctrl.addEventListener('click', function (ev) {
   var b = ev.target.closest('[data-ctrl]'), t, ff;
   if (!b) return;
   t = b.getAttribute('data-ctrl'); soltarSeguir();
   if (t === 'mas') zoomEn(vw / 2, vh / 2, 1.35, true);
   else if (t === 'menos') zoomEn(vw / 2, vh / 2, 1 / 1.35, true);
   else if (t === 'todo') { k = kmin(); centrar(W / 2, H / 2, k, true); }
   else if (t === 'actual') { ff = foco(); centrar(ff.x, ff.y, Math.max(k, 0.9), true); }
   if (BLL.audio) BLL.audio.tocar('clic');
  });

  /* ---------- Tooltip ---------- */
  var tTip = 0;
  function mostrarTip(b) {
   if (arr) return;
   var t = b._tip, r = b.getBoundingClientRect(), v = visor.getBoundingClientRect(), tw, th, left, top;
   tip.textContent = '';
   tip.appendChild(h('strong', { class: 'mapa__tip-t', text: (t.n < 6 ? t.n + '. ' : '') + t.nombre }));
   tip.appendChild(h('span', { class: 'mapa__tip-e', text: t.estado }));
   if (t.pista) tip.appendChild(h('span', { class: 'mapa__tip-p', text: t.pista }));
   tip.hidden = false;
   tw = tip.offsetWidth; th = tip.offsetHeight;
   left = entre(r.left + r.width / 2 - v.left - tw / 2, 8, v.width - tw - 8);
   top = r.top - v.top - th - 6; if (top < 8) top = Math.min(v.height - th - 8, r.bottom - v.top + 6);
   tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  function ocultarTip() { global.clearTimeout(tTip); tip.hidden = true; }
  botones.forEach(function (b) {
   b.addEventListener('mouseenter', function (ev) { if (ev.pointerType === 'touch') return; global.clearTimeout(tTip); mostrarTip(b); if (BLL.audio && b.getAttribute('aria-disabled') !== 'true') BLL.audio.tocar('hover'); });
   b.addEventListener('mouseleave', ocultarTip);
   b.addEventListener('focus', function () { soltarSeguir(); if (b.matches(':focus-visible')) { enfocarEstacion(b); global.setTimeout(function () { mostrarTip(b); }, 120); } });
   b.addEventListener('blur', ocultarTip);
  });
  visor.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') ocultarTip(); });
  if (global.ResizeObserver) {
   var ro = new global.ResizeObserver(function () { var rx = vw / W; medir(); acotar(); aplicar(false); }); ro.observe(visor); limpiezas.push(function () { ro.disconnect(); });
  } else { var onr = function () { medir(); acotar(); aplicar(false); }; global.addEventListener('resize', onr); limpiezas.push(function () { global.removeEventListener('resize', onr); }); }
  limpiezas.push(function () { seguir = false; walker = null; });
  return raiz;
 }
 BLL.mapa = { vista: vista, limpiar: limpiar, recordar: function () { return cam; }, olvidar: function () { cam = null; } };
})(typeof window !== 'undefined' ? window : globalThis);

/* Bajo la Lupa · js/ui.js (T09). BLL.ui: aviso, anunciar, abrirDialogo, cerrarDialogo, tema, sonido, enfocar, vincular.
   Script clásico, sin red ni dependencias. Los textos salen de BLL.contenido.ui; T es el respaldo para las páginas sin contenido.js. */
(function (global) {
 'use strict';
 var BLL = global.BLL = global.BLL || {}, doc = global.document || null;
 var CLAVE_TEMA = 'bll.tema', CLAVE_SONIDO = 'bll.sonido', DURACION_AVISO = 8000, MAX_AVISOS = 3;
 var T = { cerrar: 'Cerrar', info: 'Información', exito: 'Acierto', pista: 'Pista', aviso: 'Aviso', temaClaro: 'Tema claro', temaOscuro: 'Tema oscuro',
  sonidoOn: 'Sonido: activado', sonidoOff: 'Sonido: desactivado' };
 var RUTA = { cerrar: ['dialogos', 'cerrar'], exito: ['micro', 'retroAcierto'], pista: ['micro', 'retroPista'], aviso: ['micro', 'retroAviso'] };
 function t(k) {
  try {
   var r = RUTA[k] || ['hud', k], v = BLL.contenido.ui[r[0]][r[1]];
   if (typeof v === 'string' && v) return v;
  } catch (e) { /* respaldo */ }
  return T[k];
 }
 function leer(k) { try { return global.sessionStorage.getItem(k); } catch (e) { return null; } }
 function escribir(k, v) { try { global.sessionStorage.setItem(k, v); return true; } catch (e) { return false; } }
 function quitarReloj(r) { if (r) global.clearTimeout(r); return null; }

 /* Enfoque */
 var NATIVO = 'a[href], button, input, select, textarea, summary', FOCALIZABLE = NATIVO + ', [tabindex], [contenteditable="true"]';
 function enfocar(el) {
  if (!el || typeof el.focus !== 'function') return false;
  try {
   if (!(el.matches && el.matches(NATIVO)) && el.getAttribute('tabindex') === null) el.setAttribute('tabindex', '-1');
   el.focus();
   return doc ? doc.activeElement === el : true;
  } catch (e) { return false; }
 }
 function visible(el) {
  if (el.hidden || el.disabled || el.type === 'hidden' || el.getAttribute('aria-hidden') === 'true' || el.getAttribute('tabindex') === '-1') return false;
  return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
 }

 /* Anuncios para lector de pantalla y avisos flotantes (role="status") */
 var regionLive = null, contenedorAvisos = null;
 function caja(actual, clase, attrs) {
  if (actual && actual.isConnected) return actual;
  if (!doc || !doc.body) return null;
  var e = doc.createElement('div');
  if (clase) e.className = clase;
  for (var a in attrs) e.setAttribute(a, attrs[a]);
  doc.body.appendChild(e);
  return e;
 }
 function anunciar(texto) {
  var nueva = !(regionLive && regionLive.isConnected), r = regionLive = caja(regionLive, '', { 'aria-live': 'polite', 'aria-atomic': 'true', 'data-bll-anuncios': '' });
  if (!r) return false;
  if (nueva) r.style.cssText = 'position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;border:0;';
  r.textContent = ''; /* el vacío previo hace que también se anuncie un texto repetido */
  global.setTimeout(function () { r.textContent = String(texto == null ? '' : texto); }, 60);
  return true;
 }
 function pieza(tag, clase, texto) { var e = doc.createElement(tag); e.className = clase; e.textContent = texto; return e; }
 /* aviso(texto, tipo) → elemento o null. tipo: 'info' | 'exito' | 'pista' | 'aviso' */
 function aviso(texto, tipo) {
  var cont = contenedorAvisos = caja(contenedorAvisos, 'avisos', { 'data-bll-avisos': '' });
  if (!cont) return null;
  var tp = tipo === 'exito' || tipo === 'acierto' ? 'exito' : tipo === 'pista' ? 'pista' : tipo === 'aviso' || tipo === 'error' ? 'aviso' : 'info';
  var el = pieza('div', 'aviso-flotante aviso-flotante--' + tp, ''), cierre = pieza('button', 'aviso-flotante__cerrar', t('cerrar')), reloj = null;
  el.setAttribute('role', 'status');
  cierre.type = 'button';
  cierre.setAttribute('aria-label', t('cerrar'));
  el.appendChild(pieza('strong', 'aviso-flotante__rotulo', t(tp)));
  el.appendChild(doc.createTextNode(' '));
  el.appendChild(pieza('span', 'aviso-flotante__texto', String(texto == null ? '' : texto)));
  el.appendChild(cierre);
  function quitar() { reloj = quitarReloj(reloj); if (el.parentNode) el.parentNode.removeChild(el); }
  function armar() { quitarReloj(reloj); reloj = global.setTimeout(quitar, DURACION_AVISO); }
  function pausar() { reloj = quitarReloj(reloj); }
  cierre.addEventListener('click', quitar);
  el.addEventListener('mouseenter', pausar);
  el.addEventListener('mouseleave', armar);
  el.addEventListener('focusin', pausar);
  el.addEventListener('focusout', armar);
  while (cont.children.length >= MAX_AVISOS) cont.removeChild(cont.firstChild);
  cont.appendChild(el);
  armar();
  return el;
 }

 /* Diálogos <dialog>: foco atrapado, cierre por fondo y devolución del foco al disparador */
 var disparadores = {}, preparados = [];
 function dlg(id) { var d = doc && (typeof id === 'string' ? doc.getElementById(id) : id); return d && d.tagName === 'DIALOG' ? d : null; }
 function prepararDialogo(d) {
  if (preparados.indexOf(d) !== -1) return;
  preparados.push(d);
  d.addEventListener('keydown', function (ev) {
   if (ev.key !== 'Tab') return;
   var lista = [].filter.call(d.querySelectorAll(FOCALIZABLE), visible), a = doc.activeElement;
   if (!lista.length) { ev.preventDefault(); enfocar(d); return; }
   if (ev.shiftKey && (a === lista[0] || a === d)) { ev.preventDefault(); lista[lista.length - 1].focus(); }
   else if (!ev.shiftKey && a === lista[lista.length - 1]) { ev.preventDefault(); lista[0].focus(); }
  });
  d.addEventListener('click', function (ev) {
   if (ev.target !== d) return;
   var r = d.getBoundingClientRect();
   if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) cerrarDialogo(d);
  });
  d.addEventListener('close', function () {
   doc.documentElement.classList.remove('dialogo-abierto');
   var disp = disparadores[d.id];
   delete disparadores[d.id];
   enfocar(disp && disp.isConnected ? disp : doc.querySelector('h1'));
  });
 }
 function abrirDialogo(id, disparador) {
  var d = dlg(id);
  if (!d) return false;
  prepararDialogo(d);
  if (d.open) return true;
  disparadores[d.id] = disparador || doc.activeElement || null;
  if (!d.hasAttribute('aria-modal')) d.setAttribute('aria-modal', 'true');
  try { d.showModal(); } catch (e) { d.setAttribute('open', ''); } /* respaldo sin <dialog> modal */
  doc.documentElement.classList.add('dialogo-abierto');
  if (!d.contains(doc.activeElement)) enfocar(d.querySelector('h1, h2, h3') || d);
  return true;
 }
 function cerrarDialogo(id) {
  var d = dlg(id);
  if (!d) return false;
  if (typeof d.close === 'function' && d.open) d.close();
  else if (d.hasAttribute('open')) { d.removeAttribute('open'); d.dispatchEvent(new global.Event('close')); }
  return true;
 }

 /* Tema: la versión 2 es de un solo tema (claro y colorido); se deja la interfaz para no romper llamadas antiguas */
 var tema = { iniciar: function () { if (doc && doc.documentElement) doc.documentElement.setAttribute('data-tema', 'claro'); return 'claro'; }, alternar: function () { return 'claro'; }, actual: function () { return 'claro'; } };

 /* Sonido: lo gestiona audio.js (música y efectos sintetizados). Aquí solo se delega para conservar la interfaz BLL.ui.sonido */
 function A() { return BLL.audio || null; }
 var sonido = {
  iniciar: function () { return A() ? A().iniciar() : false; },
  alternar: function () { return A() ? A().alternar() : false; },
  tocar: function (n) { return A() ? A().tocar(n === 'clic' ? 'clic' : n) : false; },
  activo: function () { return A() ? A().activo() : false; },
  disponible: function () { return A() ? A().disponible() : false; }
 };

 /* Una sola escucha delegada: [data-bll-tema], [data-bll-sonido], [data-bll-abrir="id"], [data-bll-cerrar] */
 var vinculado = false;
 function vincular() {
  if (!doc || vinculado) return false;
  vinculado = true;
  doc.addEventListener('click', function (ev) {
   var o = ev.target && ev.target.closest ? ev.target : null, b;
   if (!o) return;
   if (o.closest('[data-bll-tema]')) tema.alternar();
   else if (o.closest('[data-bll-sonido]')) sonido.alternar();
   else if ((b = o.closest('[data-bll-abrir]'))) abrirDialogo(b.getAttribute('data-bll-abrir'), b);
   else if ((b = o.closest('[data-bll-cerrar]')) && (b = b.closest('dialog'))) cerrarDialogo(b);
  });
  return true;
 }

 /* Todas las rutas de recursos pasan por url(): el portable (un solo archivo) las resuelve con BLL.recursos (data URI). */
 function url(r) { return (BLL.recursos && BLL.recursos[r]) || r; }

 BLL.ui = { url: url, aviso: aviso, anunciar: anunciar, abrirDialogo: abrirDialogo, cerrarDialogo: cerrarDialogo, tema: tema, sonido: sonido, enfocar: enfocar, vincular: vincular };
})(typeof window !== 'undefined' ? window : globalThis);

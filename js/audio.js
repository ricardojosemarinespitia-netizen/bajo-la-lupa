/* Bajo la Lupa v2 · audio.js. Música de fondo y efectos sintetizados con Web Audio: todo es original, no hay archivos de audio ni red.
   BLL.audio: iniciar, alternar, tocar, activo, disponible, estado, renderizar (para pruebas sin altavoz).
   Política de autoplay: el contexto se crea en el primer gesto (clic, toque o tecla). La preferencia se guarda en sessionStorage ('bll2.sonido': '1' | '0'). */
(function (global) {
 'use strict';
 var BLL = global.BLL = global.BLL || {}, doc = global.document || null, CLAVE = 'bll2.sonido';
 var TEMPO = 112, OCTAVO = 60 / TEMPO / 2, PASOS = 64, ANTICIPO = 0.28, TIC = 90;
 var ctx = null, maestra = null, musGan = null, sfxGan = null, ruido = null;
 var activo = true, disponible = null, listo = false, sonando = false, proximo = 0, paso = 0, reloj = null, armado = false;
 var cola = [];

 function leer() { try { return global.sessionStorage.getItem(CLAVE); } catch (e) { return null; } }
 function escribir(v) { try { global.sessionStorage.setItem(CLAVE, v); } catch (e) { /* sin almacenamiento */ } }
 function Clase() { return global.AudioContext || global.webkitAudioContext || null; }
 function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

 /* ---------- Instrumentos (reciben contexto y destino, para poder renderizar sin conexión) ---------- */
 function mkRuido(c) {
  var n = c.sampleRate * 1, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0), s = 22222, i;
  for (i = 0; i < n; i++) { s = (s * 1664525 + 1013904223) % 4294967296; d[i] = (s / 4294967296) * 2 - 1; }
  return b;
 }
 function nota(c, dst, f, t, dur, tipo, vol, o) {
  o = o || {};
  var os = c.createOscillator(), g = c.createGain(), f2 = o.hasta;
  os.type = tipo;
  os.frequency.setValueAtTime(f, t);
  if (f2) os.frequency.exponentialRampToValueAtTime(f2, t + dur);
  if (o.detune) os.detune.value = o.detune;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + (o.ataque || 0.008));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  os.connect(g);
  if (o.filtro) { var fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = o.filtro; g.connect(fl); fl.connect(dst); } else g.connect(dst);
  os.start(t); os.stop(t + dur + 0.03);
 }
 function campana(c, dst, f, t, dur, vol) { nota(c, dst, f, t, dur, 'sine', vol); nota(c, dst, f * 2.01, t, dur * 0.6, 'sine', vol * 0.35); nota(c, dst, f * 3.99, t, dur * 0.25, 'sine', vol * 0.12); }
 function golpeRuido(c, dst, buf, t, dur, vol, tipo, frec, q) {
  var s = c.createBufferSource(), g = c.createGain(), fl = c.createBiquadFilter();
  s.buffer = buf; fl.type = tipo; fl.frequency.value = frec; fl.Q.value = q || 0.7;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(fl); fl.connect(g); g.connect(dst);
  s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
 }
 function bombo(c, dst, t, vol) {
  var os = c.createOscillator(), g = c.createGain();
  os.type = 'sine'; os.frequency.setValueAtTime(150, t); os.frequency.exponentialRampToValueAtTime(42, t + 0.14);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
  os.connect(g); g.connect(dst); os.start(t); os.stop(t + 0.22);
 }

 /* ---------- Música: 8 compases en do mayor (C, G, Am, F), 112 pulsos por minuto ---------- */
 var RAIZ = [48, 48, 43, 43, 45, 45, 41, 41];
 var ACORDE = [[60, 64, 67], [60, 64, 67], [59, 62, 67], [59, 62, 67], [57, 60, 64], [57, 60, 64], [57, 60, 65], [57, 60, 65]];
 var _ = null;
 var MELODIA = [[76, _, 79, 76, 72, _, 74, 76], [79, _, 76, _, 74, 72, _, _], [74, _, 79, 74, 71, _, 74, 79], [83, _, 79, _, 74, _, 71, _],
  [76, _, 81, 76, 72, _, 76, 81], [84, _, 81, _, 76, 72, _, _], [77, _, 81, 77, 72, _, 77, 81], [79, 77, 76, _, 74, _, 72, _]];
 /* Programa el paso p (0..63) en el tiempo t */
 function pasoMusica(c, dst, buf, p, t) {
  var b = (p >> 3) % 8, s = p % 8, r = RAIZ[b], m = MELODIA[b][s], bajo = [0, _, 12, _, 7, _, 12, _][s];
  if (bajo != null) nota(c, dst, hz(r + bajo), t, OCTAVO * 1.7, 'triangle', 0.34, { filtro: 900 });
  if (s % 2 === 1) ACORDE[b].forEach(function (n, i) { nota(c, dst, hz(n), t, OCTAVO * 0.9, 'triangle', 0.075, { detune: i * 3, filtro: 2600 }); });
  if (m != null) { nota(c, dst, hz(m), t, OCTAVO * 1.6, 'sine', 0.17); nota(c, dst, hz(m + 12), t, OCTAVO * 0.8, 'sine', 0.045); }
  if (s === 0 || s === 4) bombo(c, dst, t, 0.5);
  if (s === 2 || s === 6) golpeRuido(c, dst, buf, t, 0.09, 0.2, 'bandpass', 1900, 0.9);
  golpeRuido(c, dst, buf, t, 0.03, s % 2 ? 0.075 : 0.045, 'highpass', 7500, 0.7);
  if (p === 63 || p % 16 === 15) { campana(c, dst, hz(96), t + OCTAVO * 0.5, 0.5, 0.03); }
 }

 /* ---------- Efectos ---------- */
 var SFX = {
  clic: function (c, d, b, t) { nota(c, d, 880, t, 0.07, 'triangle', 0.22, { hasta: 1320 }); },
  hover: function (c, d, b, t) { nota(c, d, 1568, t, 0.05, 'sine', 0.05); },
  pista: function (c, d, b, t) { campana(c, d, hz(76), t, 0.3, 0.16); campana(c, d, hz(83), t + 0.11, 0.42, 0.16); },
  acierto: function (c, d, b, t) { [72, 76, 79, 84].forEach(function (m, i) { campana(c, d, hz(m), t + i * 0.075, 0.38, 0.2); }); campana(c, d, hz(96), t + 0.32, 0.5, 0.08); },
  error: function (c, d, b, t) { nota(c, d, 233, t, 0.22, 'sawtooth', 0.16, { hasta: 150, filtro: 900 }); nota(c, d, 196, t + 0.17, 0.34, 'sawtooth', 0.16, { hasta: 110, filtro: 800, detune: 14 }); },
  escudo: function (c, d, b, t) { golpeRuido(c, d, b, t, 0.18, 0.4, 'highpass', 2400, 0.8); nota(c, d, 520, t, 0.3, 'square', 0.1, { hasta: 120, filtro: 1400 }); bombo(c, d, t + 0.02, 0.35); },
  sello: function (c, d, b, t) { bombo(c, d, t, 0.8); golpeRuido(c, d, b, t, 0.12, 0.35, 'lowpass', 1200, 0.6); campana(c, d, hz(79), t + 0.1, 0.5, 0.12); },
  desbloqueo: function (c, d, b, t) { nota(c, d, 300, t, 0.3, 'triangle', 0.15, { hasta: 1200, ataque: 0.05 }); campana(c, d, hz(79), t + 0.28, 0.4, 0.2); campana(c, d, hz(86), t + 0.4, 0.6, 0.2); },
  paso: function (c, d, b, t) { nota(c, d, 660, t, 0.06, 'square', 0.07, { filtro: 1800 }); },
  pop: function (c, d, b, t) { golpeRuido(c, d, b, t, 0.1, 0.25, 'bandpass', 3000, 1.2); [88, 91, 95].forEach(function (m, i) { campana(c, d, hz(m), t + 0.03 + i * 0.06, 0.25, 0.1); }); },
  medalla: function (c, d, b, t) { [[72, 0], [76, 0.11], [79, 0.22], [84, 0.38]].forEach(function (x) { nota(c, d, hz(x[0]), t + x[1], 0.3, 'square', 0.1, { filtro: 3000 }); nota(c, d, hz(x[0] + 12), t + x[1], 0.3, 'triangle', 0.1); }); campana(c, d, hz(96), t + 0.4, 0.9, 0.12); },
  cofre: function (c, d, b, t) { nota(c, d, 180, t, 0.5, 'sawtooth', 0.1, { hasta: 90, filtro: 500 }); [76, 79, 83, 88, 91].forEach(function (m, i) { campana(c, d, hz(m), t + 0.45 + i * 0.09, 0.8, 0.16); });
   for (var i = 0; i < 6; i++) campana(c, d, hz(96 + (i % 3) * 2), t + 0.9 + i * 0.07, 0.25, 0.06); },
  fin: function (c, d, b, t) { [[72, 0], [72, 0.14], [72, 0.28], [76, 0.42], [79, 0.7], [76, 0.84], [79, 0.98], [84, 1.2]].forEach(function (x) { nota(c, d, hz(x[0]), t + x[1], 0.34, 'square', 0.09, { filtro: 3200 }); nota(c, d, hz(x[0] - 12), t + x[1], 0.34, 'triangle', 0.14); });
   [84, 88, 91, 96].forEach(function (m, i) { campana(c, d, hz(m), t + 1.3 + i * 0.1, 1, 0.1); }); },
  inicio: function (c, d, b, t) { [60, 64, 67, 72].forEach(function (m, i) { nota(c, d, hz(m), t + i * 0.09, 0.3, 'triangle', 0.2); }); campana(c, d, hz(84), t + 0.4, 0.6, 0.12); }
 };

 /* ---------- Contexto y planificador ---------- */
 function crear() {
  if (ctx) return ctx;
  var C = Clase();
  if (!C) return null;
  try {
   ctx = new C();
   var comp = ctx.createDynamicsCompressor();
   maestra = ctx.createGain(); maestra.gain.value = 1;
   musGan = ctx.createGain(); musGan.gain.value = 0.0001;
   sfxGan = ctx.createGain(); sfxGan.gain.value = 0.85;
   musGan.connect(maestra); sfxGan.connect(maestra); maestra.connect(comp); comp.connect(ctx.destination);
   ruido = mkRuido(ctx);
  } catch (e) { ctx = null; }
  return ctx;
 }
 function planificar() {
  if (!ctx || !sonando) return;
  if (ctx.state !== 'running') return;
  if (proximo < ctx.currentTime) proximo = ctx.currentTime + 0.05;
  while (proximo < ctx.currentTime + ANTICIPO) {
   pasoMusica(ctx, musGan, ruido, paso, proximo);
   paso = (paso + 1) % PASOS; proximo += OCTAVO;
  }
 }
 function musica(on) {
  if (!ctx) return;
  if (on && !sonando) {
   sonando = true; proximo = 0;
   musGan.gain.cancelScheduledValues(ctx.currentTime); musGan.gain.setValueAtTime(0.0001, ctx.currentTime); musGan.gain.exponentialRampToValueAtTime(0.7, ctx.currentTime + 1.2);
   reloj = global.setInterval(planificar, TIC); planificar();
  } else if (!on && sonando) {
   sonando = false; if (reloj) global.clearInterval(reloj); reloj = null;
   try { musGan.gain.cancelScheduledValues(ctx.currentTime); musGan.gain.setValueAtTime(Math.max(musGan.gain.value, 0.0001), ctx.currentTime); musGan.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25); } catch (e) { /* ya parado */ }
  }
 }
 function sincronizarBoton() {
  if (!doc) return;
  var txt = activo ? 'Música y sonidos activados' : 'Música y sonidos desactivados';
  [].forEach.call(doc.querySelectorAll('[data-bll-sonido]'), function (b) {
   b.hidden = disponible === false;
   b.setAttribute('aria-pressed', activo ? 'true' : 'false');
   b.setAttribute('aria-label', txt + ' (pulsa para ' + (activo ? 'silenciar' : 'activar') + ')');
   var e = b.querySelector('[data-bll-etiqueta]');
   if (e) e.textContent = activo ? 'Música y Sonidos ON' : 'Silencio';
   b.setAttribute('data-estado', activo ? 'on' : 'off');
  });
 }
 /* Se llama dentro de un gesto del usuario */
 function arrancar() {
  if (!activo) return false;
  if (!crear()) return false;
  try { if (ctx.state === 'suspended' && ctx.resume) ctx.resume(); } catch (e) { /* nada */ }
  listo = true;
  musica(true);
  cola.splice(0).forEach(function (n) { tocar(n); });
  return true;
 }
 function armar() {
  if (armado || !doc) return;
  armado = true;
  var EV = ['pointerdown', 'pointerup', 'keydown', 'touchstart', 'touchend', 'click'];
  var f = function (ev) {
   if (!doc) return;
   /* Si el primer toque es el propio botón de sonido, que decida el botón (si no, se apagaría solo) */
   if (ev && ev.target && ev.target.closest && ev.target.closest('[data-bll-sonido]')) return;
   desbloquearIOS();
   arrancar();
   /* Solo se suelta cuando el audio de verdad está sonando (iOS no acepta todos los gestos) */
   if (ctx && ctx.state === 'running') EV.forEach(function (e) { doc.removeEventListener(e, f, true); });
  };
  EV.forEach(function (e) { doc.addEventListener(e, f, true); });
 }
 /* iPhone: el interruptor de silencio apaga Web Audio salvo que la sesión sea de reproducción */
 var iosHecho = false;
 function desbloquearIOS() {
  if (iosHecho) return;
  iosHecho = true;
  try { if (global.navigator && global.navigator.audioSession) global.navigator.audioSession.type = 'playback'; } catch (e) { /* nada */ }
  try {
   var a = doc.createElement('audio');
   a.setAttribute('playsinline', ''); a.loop = true; a.volume = 0.01;
   a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
   var p = a.play(); if (p && p.catch) p.catch(function () { iosHecho = false; });
  } catch (e) { iosHecho = false; }
 }
 function tocar(nombre) {
  if (!activo || !SFX[nombre]) return false;
  if (!ctx || !listo) { if (cola.length < 4 && nombre !== 'hover') cola.push(nombre); return false; }
  try {
   if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
   SFX[nombre](ctx, sfxGan, ruido, ctx.currentTime + 0.01);
   return true;
  } catch (e) { return false; }
 }
 function iniciar() {
  disponible = !!Clase();
  /* Orden de Ricardo: el sonido arranca siempre activo al abrir (se puede apagar con el botón) */
  activo = disponible; escribir('1');
  sincronizarBoton();
  if (disponible && doc) {
   armar();
   /* Intento de arranque automático; si el navegador lo bloquea, una pantalla de entrada pide un toque */
   arrancar();
   global.setTimeout(function () {
    if (ctx && ctx.state === 'running') return;
    var v = doc.createElement('button');
    v.type = 'button'; v.className = 'entrada-sonido';
    v.setAttribute('aria-label', 'Entrar al juego con música y sonidos');
    v.innerHTML = '<span class="entrada-sonido__caja"><span class="entrada-sonido__icono" aria-hidden="true">🔊</span><strong>¡Toca para comenzar!</strong><small>El juego tiene música y sonidos</small></span>';
    v.style.cssText = 'position:fixed;inset:0;z-index:99999;border:0;background:rgba(27,16,78,.82);backdrop-filter:blur(6px);display:grid;place-items:center;cursor:pointer;color:#fff;font:inherit';
    v.firstChild.style.cssText = 'display:grid;gap:.5rem;justify-items:center;padding:2rem 2.5rem;border-radius:1.5rem;background:#2ED3A0;color:#1B104E;box-shadow:0 .5rem 0 #1B104E;font-family:Fredoka,Nunito,sans-serif;font-size:clamp(1.3rem,4vw,2rem);animation:entradaLate 1.2s ease-in-out infinite';
    var st = doc.createElement('style'); st.textContent = '@keyframes entradaLate{50%{transform:scale(1.06)}}@media (prefers-reduced-motion:reduce){.entrada-sonido__caja{animation:none!important}}.entrada-sonido small{font-size:.55em;font-weight:600}.entrada-sonido__icono{font-size:2.2em}';
    doc.head.appendChild(st);
    var quitar = function () { desbloquearIOS(); arrancar(); tocar('inicio'); if (v.parentNode) v.parentNode.removeChild(v); };
    v.addEventListener('click', quitar);
    doc.body.appendChild(v); try { v.focus(); } catch (e) { /* nada */ }
   }, 350);
   doc.addEventListener('visibilitychange', function () {
    if (!ctx) return;
    try { if (doc.hidden) ctx.suspend(); else if (activo) ctx.resume(); } catch (e) { /* nada */ }
   });
  }
  return activo;
 }
 function alternar() {
  if (disponible === null) iniciar();
  if (!disponible) return false;
  /* Si estaba "ON" pero aún no sonaba (primer toque), el botón enciende en vez de apagar */
  if (activo && (!ctx || ctx.state !== 'running' || !sonando)) { desbloquearIOS(); arrancar(); tocar('clic'); sincronizarBoton(); return true; }
  activo = !activo;
  escribir(activo ? '1' : '0');
  if (activo) { arrancar(); tocar('clic'); } else { musica(false); }
  sincronizarBoton();
  if (BLL.ui && BLL.ui.anunciar) BLL.ui.anunciar(activo ? 'Música y sonidos activados.' : 'Música y sonidos desactivados.');
  return activo;
 }
 /* Para pruebas: renderiza n compases de música (y opcionalmente un efecto) en un contexto sin conexión */
 function renderizar(oc, compases, efecto) {
  var buf = mkRuido(oc), g = oc.createGain(), p;
  g.gain.value = 0.3; g.connect(oc.destination);
  for (p = 0; p < compases * 8; p++) pasoMusica(oc, g, buf, p % PASOS, 0.05 + p * OCTAVO);
  if (efecto && SFX[efecto]) { var s = oc.createGain(); s.gain.value = 0.85; s.connect(oc.destination); SFX[efecto](oc, s, buf, 0.1); }
 }
 BLL.audio = {
  iniciar: iniciar, alternar: alternar, tocar: tocar, activo: function () { return activo; }, disponible: function () { return !!disponible; },
  estado: function () { return { activo: activo, contexto: ctx ? ctx.state : null, sonando: sonando, paso: paso, efectos: Object.keys(SFX) }; },
  renderizar: renderizar, efectos: Object.keys(SFX), _arrancar: arrancar
 };
})(typeof window !== 'undefined' ? window : globalThis);

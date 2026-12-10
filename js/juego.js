/* Bajo la Lupa v2 · juego.js: pantallas y flujo (misma lógica y contenido que la v1; piel nueva: portada, mapa del tesoro, efectos y sonido). E: estado; V: lo transitorio. */
(function () {
 'use strict';
 var B = window.BLL || {}, C = B.contenido, N = B.nucleo, U = B.ui || {}, FX = B.efectos || {}, M = B.mapa, PT = B.portada, D = document, NS = 'http://www.w3.org/2000/svg';
 if (!C || !N || !PT) return;
 var CAS = ['m1', 'm2', 'm3', 'm4', 'm5'], MI = C.ui.micro, E, V, PARES = {};
 var R = { /* PENDIENTE: pasar a contenido.js */
 rosa: 'Rosa de los vientos',
 pistasAyuda: 'Abre las tres pistas para habilitar la decisión.', pistasN: 'Pistas abiertas: {n} de 3',
 actividad: 'Actividad formativa', comprobarSenales: 'Comprobar señales', comprobarTabla: 'Comprobar tabla',
 tablaRes: 'Criterios acertados: {n} de {de}', comprobarEvidencia: 'Comprobar evidencia',
 dosEvidencias: 'Selecciona exactamente dos afirmaciones.', enviar: 'Enviar argumento', calificar: 'Calificar acreditación',
 cumple: 'Cumple', pendiente: 'Pendiente', puntosCaso: 'Puntaje del caso: {p} · Intentos: {n}', puntosPaso: 'Puntaje: {p} de 0,40',
 glosario: 'Glosario', autoras: 'Autoras', licencia: 'Licencia', ia: 'Uso de inteligencia artificial', citar: 'Cómo citar', refs: 'Referencias',
  mision: 'Misión {n} · {nombre}', mapaAria: 'Mapa del tesoro interactivo con las cinco estaciones. Arrastra para moverte; usa los botones de zoom. Las estaciones son botones: recórrelas con la tecla Tab y ábrelas con Enter.',
 mapaCtrl: 'Controles del mapa', acercar: 'Acercar el mapa', alejar: 'Alejar el mapa', verTodo: 'Ver todo el mapa', irActual: 'Ir a la misión actual', salida: 'Salida',
 estacion: 'Estación {n}: {nombre}.', mapaCerrada: 'Cerrada · {puntos} puntos', mapaBloqueada: 'Bloqueada: cierra antes la misión {n}', mapaEnCurso: 'En curso', mapaDisponible: 'Disponible: ábrela',
 cofre: 'Cofre del tesoro', cofreListo: 'Listo: ábrelo para ver tu expediente', cofreBloqueado: 'Bloqueado: cierra las cinco misiones', cofreAviso: 'El cofre se abre cuando cierras las cinco misiones.',
 mapaAyuda: 'Arrastra para recorrer la isla. Haz clic dentro del mapa y usa la rueda para acercar, o usa los botones de zoom. Toca una estación para abrir la misión.',
 misiones: 'Misiones', medalla: 'Medalla', verCofre: 'Ir al cofre del tesoro', saludo: '¡Hola! Soy Lupi, tu lupa detective. Te acompaño en cada misión.',
 desbloqueada: '¡Misión {n} desbloqueada!', cofreDesb: '¡El cofre del tesoro está listo!', continuarInv: 'CONTINUAR INVESTIGACIÓN', borrarEmp: 'Borrar y empezar de nuevo',
 altHero: 'Ilustración 3D: la lupa mascota rodeada de un periódico, un celular con mensajes, libros y un mapa del tesoro.',
 altM2: 'Fotografía impresa de archivo: una avenida muy ancha, a pleno sol, llena de una multitud pacífica vestida de blanco, vista de lejos y de espaldas.'
};
 function f(t, d) { return String(t == null ? '' : t).replace(/\{(\w+)\}/g, function (m, k) { return d && d[k] != null ? d[k] : m;}); }
 function g(p) { var r = function (raiz) { return p.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, raiz); }, v = r(C); return v != null ? v : r(B); }
 function $(id) { return D.getElementById(id); }
 function corr(l) { return l.filter(function (x) { return x.correcta; })[0].id; }
 function ids(l, fn) { return l.filter(fn).map(function (x) { return x.id; }); }
 function qa(sel, fn) { [].forEach.call(D.querySelectorAll(sel), fn); }
 function bus(l, id) { for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
 function ord(ids, l) { return ids.map(function (i) { return bus(l, i);}).filter(Boolean); }
 function fm(c) { return N.formato(c); }
 function sv() { N.guardar(E); }
 function snd(n) { try { U.sonido.tocar(n); } catch (e) {} }
 function url(r) { return U.url ? U.url(r) : r; }
 function nombreEst(id) { var d = B.mapaDatos, i = CAS.indexOf(id), e = d && d.estaciones[i]; return e ? e.nombre : ''; }
 function redu() { return FX.reducido ? FX.reducido() : false; }
 function lupi(est, txt) { try { FX.estadoLupi(est, txt); } catch (e) {} }
 function azar(l) { return l[Math.floor(Math.random() * l.length)]; }
 function haceFalta(r) { var d = B.activos && B.activos.animaciones; return !!(d && d[r]); }
 function aviso(t, tipo) { try { U.aviso(t, tipo); } catch (e) {} }
 function h(tag, a, k) {
  var e = D.createElement(tag), n, v;
  for (n in (a || {})) { v = a[n]; if (v == null || v === false) continue; if (n === 'text') e.textContent = String(v); else e.setAttribute(n, v === true ? '' : v); }
  [].concat(k || []).forEach(function (c) { if (c != null && c !== false) e.appendChild(typeof c === 'string' ? D.createTextNode(c) : c);});
  return e;
 }
 function dv(c, k, id) { return h('div', {class: c, id: id, tabindex: id ? '-1' : null}, k); }
 function P(t, c, id) { return h('p', {class: c, id: id, tabindex: id ? '-1' : null, text: t}); }
 function H2(t) { return h('h2', {text: t}); }
 function sv_(tag, a, p) { var e = D.createElementNS(NS, tag); for (var n in a) e.setAttribute(n, a[n]); if (p) p.appendChild(e); return e; }
 function ico(id, c) { var s = sv_('svg', {class: 'icono' + (c ? ' ' + c : ''), 'aria-hidden': 'true', focusable: 'false'}); sv_('use', {href: '#i-' + id}, s); return s; }
 function btn(t, acc, tipo, x) { return h('button', Object.assign({type: 'button', class: 'boton boton--' + tipo, 'data-accion': acc, text: t}, x)); }
 function err(id, t) { var e = $(id); if (e) { e.textContent = t; e.hidden = false; } }
 function accion(id, b) { return dv('accion', [h('p', {class: 'campo__error', id: id, role: 'alert', hidden: true}), b]); }
 function enf(s) { var e = typeof s === 'string' ? D.querySelector(s) : s; if (e) e.focus(); return !!e; }
 function nuevaVista() {
  return {pantalla: 'ingreso', sesion: false, nombre: '', errNombre: false, sel: {}, retro: null, ar: {}, tabla: {}, ev: [], sen: [], arg: '',
   pausaSel: {}, pausaRetro: {}, sello: null, foco: null, ultima: '', mapaVisto: null, fx: null, credPrev: null, puntPrev: null, cofreAbierto: false};
 }
 function puntosCaso(id) {
  var c = E.casos[id];
  return id === 'm4' ? c.puntos + E.m4.evidenciasPuntos + E.m4.argumentoPuntos : id === 'm5' ? E.quiz.puntos : c.puntos;
 }
 function cerrados() { return CAS.filter(function (i) { return E.casos[i].estado === 'cerrado';}).length; }
 function numActual() { var i = CAS.indexOf(E.casoActual); return V.pantalla === 'caso' && i >= 0 ? i + 1 : Math.min(5, cerrados() + 1); }
 function hud() {
  var t = N.total(E), u = C.ui.hud, cr = E.credibilidad, cap = V.pantalla === 'ingreso';
  qa('.hud__escudo', function (e, i) {
   var lleno = i < cr;
   e.setAttribute('data-lleno', lleno ? 'true' : 'false');
   e.classList.remove('hud__escudo--roto', 'hud__escudo--gana');
   if (V.credPrev != null && cr < V.credPrev && i === cr) { void e.getBoundingClientRect(); e.classList.add('hud__escudo--roto'); }
   if (V.credPrev != null && cr > V.credPrev && i >= V.credPrev && lleno) e.classList.add('hud__escudo--gana');
  });
  if (V.credPrev != null && cr < V.credPrev) { snd('escudo'); var sh = D.querySelectorAll('.hud__escudo')[cr], rc = sh && sh.getBoundingClientRect(); if (rc && FX.destello) FX.destello('escudo-credibilidad-rompe', rc.left + rc.width / 2, rc.top + rc.height / 2, 150); }
  V.credPrev = cr;
  $('h-cred').textContent = cr + ' de 3';
  $('h-credx').textContent = f(u.credibilidadAccesible, {n: cr});
  $('h-punt').textContent = fm(t.cent) + ' / 5,00';
  $('h-puntx').textContent = f(u.puntaje, {p: fm(t.cent)});
  if (V.puntPrev != null && t.cent > V.puntPrev) { var ch = $('chip-punt'); ch.classList.remove('chip--sube'); void ch.offsetWidth; ch.classList.add('chip--sube'); }
  V.puntPrev = t.cent;
  $('h-caso').textContent = f(u.progreso, {n: numActual()});
  $('h-caso').hidden = cap;
  $('b-mapa').hidden = !E.inicio || V.pantalla === 'ingreso' || V.pantalla === 'mapa' || E.pausa.activa;
  $('b-reiniciar').hidden = !E.inicio;
 }
 function titulo(eb, t) { return [P(eb, 'eyebrow'), h('h1', {id: 't-h1', tabindex: '-1', text: t})]; }
 function retro(tipo, txt, id) {
  var m = {acierto: ['sello', MI.retroAcierto], pista: ['lupa', MI.retroPista], aviso: ['escudo', MI.retroAviso]}[tipo];
  return dv('retro retro--' + tipo, [h('p', {class: 'retro__titulo'}, [ico(m[0]), m[1]]), P(txt)], id);
 }
 function retroV() { return V.retro ? retro(V.retro.tipo, V.retro.texto, 'retro') : null; }
 function etq(t, v) { return h('span', {class: 'opcion__estado etiqueta etiqueta--' + v, text: t}); }
 /* o: legend, nombre, g, items, sel, desc, ok, mal, ro, tipo */
 function grupo(o) {
  var fs = h('fieldset', {class: 'grupo'}, [h('legend', {text: o.legend})]), ck = o.tipo === 'checkbox';
  o.items.forEach(function (it, i) {
   var dis = (o.desc || []).indexOf(it.id) > -1, ok = (o.ok || []).indexOf(it.id) > -1, mal = (o.mal || []).indexOf(it.id) > -1;
   var sel = ck ? (o.sel || []).indexOf(it.id) > -1 : o.sel === it.id;
   var lab = h('label', {class: (ck ? 'casilla' : 'opcion') + (ok ? ' opcion--correcta' : mal ? ' opcion--incorrecta' : ''), 'aria-disabled': dis ? 'true' : null}, [
    h('input', {type: ck ? 'checkbox' : 'radio', name: o.nombre, value: it.id, 'data-g': o.g, checked: sel, disabled: o.ro || dis}),
    ck ? null : h('span', {class: 'opcion__letra', 'aria-hidden': 'true', text: String.fromCharCode(65 + i)}),
    h('span', {class: 'opcion__texto'}, [it.texto, it.nota ? h('span', {class: 'opcion__nota', text: it.nota}) : null]),
    dis ? etq(MI.yaDescartada, 'aviso') : ok ? etq(MI.retroAcierto, 'acierto') : mal ? etq(MI.retroAviso, 'aviso') : null]);
   fs.appendChild(lab);
});
  return fs;
 }
 function img(n, anchos, sz, w, hh, alt) {
  var portable = !!B.recursos, a = h('img', {src: url('assets/img/' + n + '-' + anchos[1] + '.webp'), width: w, height: hh, alt: alt || '', decoding: 'async'});
  if (!portable) { a.setAttribute('srcset', 'assets/img/' + n + '-' + anchos[0] + '.webp ' + anchos[0] + 'w, assets/img/' + n + '-' + anchos[1] + '.webp ' + anchos[1] + 'w'); a.setAttribute('sizes', sz); }
  return a;
 }
 function sello(txt, anim) {
  var s = sv_('svg', {class: 'sello' + (anim ? ' sello--estampar' : ''), viewBox: '0 0 200 200', role: 'img', 'aria-label': txt}), t;
  sv_('circle', {class: 'sello__anillo', cx: 100, cy: 100, r: 92}, s);
  sv_('circle', {class: 'sello__anillo sello__anillo--fino', cx: 100, cy: 100, r: 78}, s);
  t = sv_('text', {class: 'sello__texto', x: 100, y: 107, 'text-anchor': 'middle', 'aria-hidden': 'true'}, s);
  t.textContent = txt;
  return s;
 }
 function vIngreso() {
  var u = C.ui.ingreso, P0 = PT, s = h('section', {class: 'portada', 'aria-labelledby': 't-h1'}), izq = dv('portada__col'), hero = dv('hero__fondo'), chips = h('ul', {class: 'chips', 'aria-label': 'Datos del recurso'});
  izq.appendChild(h('h1', {id: 't-h1', tabindex: '-1', class: 'portada__titulo', text: P0.titulo}));
  izq.appendChild(P(P0.subtitulo, 'portada__sub'));
  P0.texto.forEach(function (t) { izq.appendChild(P(t, 'portada__copy')); });
  P0.chips.forEach(function (c, i) { chips.appendChild(h('li', {class: 'chip-dato chip-dato--' + ['menta', 'cielo', 'amarillo'][i % 3], style: '--i:' + i}, [ico(['medalla', 'documento', 'balanza'][i % 3]), h('span', {text: c})])); });
  izq.appendChild(chips);
  var filaBtn = [h('button', {type: 'button', class: 'boton boton--cta boton--cielo', 'data-accion': 'como', 'data-bll-abrir': 'dlg-como'}, [ico('lupa'), h('span', {text: P0.botones.como})]),
   h('button', {type: 'button', class: 'boton boton--cta boton--rosa', 'data-accion': 'refs', 'data-bll-abrir': 'dlg-ficha', 'data-ancla': 'ref-titulo'}, [ico('expediente'), h('span', {text: P0.botones.referencias})])];
  if (V.sesion && E.inicio) {
   izq.appendChild(dv('nombre-caja tarjeta', [h('p', {class: 'nombre-caja__texto', text: f(u.sesionGuardada, {nombre: E.nombre})}), dv('fila', [btn(R.continuarInv, 'continuar', 'primario', {class: 'boton boton--cta boton--primario'}), btn(R.borrarEmp, 'borrar', 'secundario')])]));
   izq.appendChild(dv('fila botones-portada', filaBtn));
  } else {
   var inp = h('input', {class: 'campo__control nombre-input', id: 'nombre', name: 'nombre', maxlength: u.campoMax, autocomplete: 'off', placeholder: P0.nombre.marcador, 'aria-describedby': 'nombre-ayuda nombre-error', 'aria-invalid': V.errNombre ? 'true' : null});
   inp.value = V.nombre;
   izq.appendChild(h('form', {novalidate: true, 'data-form': 'ingreso', class: 'pila portada__form'}, [
    dv('nombre-caja', [h('label', {class: 'campo__etiqueta', 'for': 'nombre'}, [ico('expediente'), ' ' + P0.nombre.etiqueta]), inp,
     h('p', {class: 'campo__ayuda', id: 'nombre-ayuda', text: u.campoAyuda}),
     h('p', {class: 'campo__error', id: 'nombre-error', role: 'alert', hidden: !V.errNombre, text: P0.nombre.error})]),
    dv('fila botones-portada', [h('button', {type: 'submit', class: 'boton boton--cta boton--primario'}, [ico('lupa'), h('span', {text: P0.botones.comenzar})])].concat(filaBtn))]));
  }
  /* Héroe: video 3D de Blender si existe; si no, póster; si tampoco, Lupi en SVG con objetos que orbitan */
  var hr = FX.hero ? FX.hero() : null, vid = hr && hr.video, a = hr && hr.datos, marco = dv('hero__medio' + (hr && hr.completo ? ' hero__medio--full' : ''));
  marco.setAttribute('role', 'img'); marco.setAttribute('aria-label', R.altHero);
  if (vid) { marco.appendChild(vid); }
  else if (a && a.poster) { marco.appendChild(h('img', {class: 'portada__poster', src: url(hr.ruta + a.poster), width: 1600, height: 900, alt: '', decoding: 'async'})); }
  else {
   marco.classList.add('hero__medio--svg');
   marco.appendChild(dv('portada__orbita', ['\u{1F4F0}', '\u{1F4F1}', '\u{1F4DA}', '\u{1F5FA}\uFE0F', '\u2B50'].map(function (e, i) { return h('span', {class: 'orbita__obj', style: '--i:' + i, text: e}); })));
   var lu = FX.lupiSVG ? FX.lupiSVG() : null;
   if (lu) { lu.setAttribute('class', 'portada__lupa'); marco.appendChild(lu); }
  }
  hero.appendChild(marco); hero.appendChild(dv('hero__velo'));
  s.appendChild(hero); s.appendChild(izq);
  return s;
 }
 function introMapa(alFin) {
  var v = FX.activo ? FX.activo('mapa-intro', 'intro__video', true) : null, c, b, fin;
  if (!v) return false;
  c = dv('intro', [v]); c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', 'Introducción: vuelo sobre la isla del tesoro');
  b = h('button', {type: 'button', class: 'boton boton--primario intro__saltar', text: 'Saltar introducción'});
  c.appendChild(b); D.body.appendChild(c); window.setTimeout(function () { b.focus(); }, 60);
  fin = function () { if (!c.parentNode) return; c.classList.add('intro--sale'); window.setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, 400); alFin(); };
  b.addEventListener('click', fin); v.addEventListener('ended', fin); v.addEventListener('error', fin, true); window.setTimeout(fin, 11000);
  return true;
 }
 function vMapa() {
  var m = C.ui.mapa, cer = cerrados(), s = h('section', {class: 'pila mapa-pantalla', 'aria-labelledby': 't-h1'}), ol = h('ol', {class: 'ruta'}), vis = V.mapaVisto, animar = -1, nueva = 0;
  if (vis == null && !V.introVista) {
   V.introVista = true;
   if (introMapa(function () { if (V.pantalla === 'mapa') { V.ultima = ''; render(); } })) return h('section', {class: 'pila mapa-pantalla', 'aria-labelledby': 't-h1'}, titulo(m.eyebrow, m.titulo));
  }
  if (vis == null) { animar = 0; nueva = 1; } else if (cer > vis) { animar = cer; nueva = cer + 1; }
  var casos = CAS.map(function (id, i) { var st = E.casos[id].estado; return {id: id, n: i + 1, estado: st, puntos: fm(puntosCaso(id))}; });
  s.appendChild(dv('mapa__cabeza', [h('div', {}, titulo(m.eyebrow, m.titulo).concat([h('p', {class: 'mapa__meta', text: f(m.contador, {n: cer})}), h('p', {class: 'mapa__meta', text: f(m.analista, {nombre: E.nombre})})]))]));
  var T = {aria: R.mapaAria, controles: R.mapaCtrl, acercar: R.acercar, alejar: R.alejar, verTodo: R.verTodo, irActual: R.irActual, salida: R.salida, estacion: R.estacion,
   cerrada: R.mapaCerrada, bloqueada: R.mapaBloqueada, enCurso: R.mapaEnCurso, disponible: R.mapaDisponible, cofre: R.cofre, cofreListo: R.cofreListo, cofreBloqueado: R.cofreBloqueado, ayuda: R.mapaAyuda};
  s.appendChild(M.vista({casos: casos, cerrados: cer, animar: animar, nueva: nueva, textos: T, reducido: redu(), alVer: function () {
   if (nueva) { snd('desbloqueo'); var msg = nueva > 5 ? R.cofreDesb : f(R.desbloqueada, {n: nueva}); lupi('feliz', msg); try { U.anunciar(msg); } catch (e) {} FX.confeti && FX.confeti({n: 40, y: window.innerHeight * 0.45, abanico: 3.2, fuerza: 380}); }
  }}));
  V.mapaVisto = cer;
  s.appendChild(H2(R.misiones));
  CAS.forEach(function (id, i) {
   var ca = C.casos[id], st = E.casos[id].estado, bl = st === 'bloqueado', est = B.mapaDatos.estaciones[i];
   var tx = st === 'cerrado' ? f(m.estados.cerrado, {puntos: fm(puntosCaso(id))}) : bl ? f(m.estados.bloqueado, {n: i}) : st === 'en-curso' ? m.estados.enCurso : m.estados.disponible;
   ol.appendChild(h('li', {class: 'ruta__item', style: '--i:' + i}, [h('article', {class: 'tarjeta ruta__caso', 'data-estado': st}, [
    h('img', {src: url('assets/v2/' + est.archivo), width: 512, height: 512, alt: '', loading: 'lazy', decoding: 'async'}),
    dv('ruta__texto pila', [P(f(R.mision, {n: i + 1, nombre: est.nombre}), 'codigo ruta__codigo'), H2(ca.titulo),
     h('p', {class: 'ruta__estado'}, [ico(st === 'cerrado' ? 'sello' : bl ? 'reloj' : 'lupa'), ' ' + tx]),
     btn(f(MI.abrirSiguiente, {n: i + 1}), 'abrir', bl ? 'secundario' : 'primario', { 'data-caso': id, 'aria-disabled': bl ? 'true' : null})])])]));
});
  s.appendChild(ol);
  if (E.casos.m5.estado === 'cerrado') s.appendChild(btn(C.casos.m5.verExpediente, 'resultados', 'primario'));
  return s;
 }
 function cabCaso(id, ca) {
  var k = titulo(ca.codigo, ca.titulo), n = id.slice(1), fig, est = B.mapaDatos.estaciones[+n - 1], ex = [], cab;
  if (ca.etiqueta) ex.push(h('p', {}, [h('span', {class: 'etiqueta' + (id === 'm2' ? ' etiqueta--acento' : ''), text: ca.etiqueta})]));
  cab = dv('caso__cabeza', [h('img', {class: 'caso__estacion', src: url('assets/v2/' + est.archivo), width: 512, height: 512, alt: '', decoding: 'async'}),
   dv('caso__titulos', [h('p', {class: 'caso__mision', text: f(R.mision, {n: n, nombre: est.nombre})}), k[0], k[1]].concat(ex))]);
  if (id === 'm1' && FX.activo) { var cel = FX.activo('celular-notificaciones', 'caso__deco'); if (cel) cab.appendChild(cel); }
  k = [cab];
  if (id === 'm5') k.push(h('img', {class: 'caso__objeto', src: url('assets/img/caso-5-objeto-720.webp'), width: 720, height: 720, alt: '', decoding: 'async'}));
  else {
   fig = h('figure', {class: 'caso__figura'}, [img('caso-' + n + '-escena', [600, 1200], '(min-width:800px) 760px, 100vw', 1200, 800, id === 'm2' ? R.altM2 : '')]);
   if (ca.pieImagen) fig.appendChild(h('figcaption', {text: ca.pieImagen}));
   k.push(fig);
  }
  return k;
 }
 function cierre(id) {
  var ca = C.casos[id], c = E.casos[id], i = CAS.indexOf(id), fila = [btn(MI.volverMapa, 'mapa', 'secundario')], med = N.medallas(E)[i], vid = FX.activo ? FX.activo('medalla-girando-' + (i + 1), 'medalla-giro') : null;
  fila.push(id === 'm5' ? btn(R.verCofre, 'mapa', 'primario', {class: 'boton boton--cta boton--primario'}) : btn(f(MI.abrirSiguiente, {n: i + 2}), 'abrir', 'primario', { 'data-caso': CAS[i + 1]}));
  if (id === 'm5') fila.push(btn(ca.verExpediente, 'resultados', 'secundario'));
  var medalla = dv('cierre__medalla' + (med && med.obtenida ? ' cierre__medalla--ok' : ''), [vid || h('img', {class: 'medalla-giro', src: url('assets/img/medalla-' + (i + 1) + '-320.webp'), width: 320, height: 320, alt: '', decoding: 'async'}),
   h('p', {class: 'cierre__medalla-txt', text: med ? (med.obtenida ? R.medalla + ': ' + med.nombre + (med.distincion ? ' · ' + C.ui.resultados.medallaDistincion : '') : (id === 'm5' ? C.ui.resultados.medallaQuizNoObtenida : C.ui.resultados.medallaNoObtenida)) : ''})]);
  var sv3 = V.sello === id && FX.activo ? FX.activo('sello-aprobado', 'cierre__sello-video', true) : null;
  return h('div', {class: 'cierre pila', id: 'cierre', tabindex: '-1'}, [sv3 ? dv('', [sv3, h('span', {class: 'solo-lectores', text: MI.casoCerrado})]) : sello(MI.casoCerrado, V.sello === id), medalla,
   id === 'm4' ? P(ca.retro.cierre) : null,
   P(f(R.puntosCaso, {p: fm(puntosCaso(id)), n: c.intentos}), 'cierre__datos'),
   dv('fila', fila)]);
 }
 function vCaso() {
  var id = E.casoActual, ca = C.casos[id], c = E.casos[id], cer = c.estado === 'cerrado', i = CAS.indexOf(id);
  var s = h('section', {class: 'caso pila', 'aria-labelledby': 't-h1'}, cabCaso(id, ca));
  [cM1, cM2, cM3, cM4, cM5][i](ca, c, cer).forEach(function (n) { if (n) s.appendChild(n);});
  if (cer) s.appendChild(cierre(id));
  return s;
 }
 /* Actividad formativa (no suma) */
 function actividad(a, clave, c, orden) {
  var hecho = c.extras[clave], items = ord(orden, a.opciones), r = V.ar[clave], k = [P(R.actividad, 'eyebrow'), H2(a.titulo)];
  k.push(grupo({legend: a.pregunta, nombre: clave, g: 'act', items: items, sel: hecho || V.sel[clave], ok: hecho ? [hecho] : [], ro: !!hecho}));
  if (hecho) { var o = bus(a.opciones, hecho); if (o.retro) k.push(retro('acierto', o.retro, 'act')); }
  else { if (r) k.push(retro('pista', r, 'act')); k.push(accion('err-' + clave, btn(MI.comprobar, 'actividad', 'secundario', { 'data-clave': clave}))); }
  return k;
 }
 function m1Sub(ca, c) {
  var tid = c.decision ? 'm1-t1' : V.sel.titular, t = tid && bus(ca.titulares, tid), items, okId;
  if (!t) return [];
  items = ord(E.orden.m1.sub[tid], t.sub.opciones);
  okId = ids(items, function (x) { return x.coherente; });
  return [grupo({legend: t.sub.pregunta, nombre: 'm1s', g: 'm1s', items: items, sel: c.decision ? okId[0] : V.sel.sub, desc: c.descartadas, ok: c.decision ? okId : [], ro: c.decision})];
 }
 /* true si ya está decidida */
 function dec(k, ca, c, id) {
  var d = c.decision, o = ca.decision.opciones, ok = corr(o);
  k.push(grupo({legend: ca.decision.pregunta, nombre: id, g: 'op', items: ord(E.orden[id].decision, o), sel: d ? ok : V.sel.op, desc: c.descartadas, ok: d ? [ok] : [], ro: d}));
  if (d) k.push(retro('acierto', ca.retro.acierto, 'retro'));
  else k.push(retroV(), accion('err-dec', btn(MI.comprobar, 'comprobar', 'primario')));
  return d;
 }
 function cM1(ca, c) {
  var dec = c.decision, s = ca.senales, k = [P(ca.contexto)], hecho = c.extras.senales, sel, items, ok, mal;
  k.push(grupo({legend: ca.pregunta, nombre: 'm1t', g: 'm1t', items: ord(E.orden.m1.titulares, ca.titulares), sel: dec ? 'm1-t1' : V.sel.titular, desc: c.descartadas, ok: dec ? ['m1-t1'] : [], ro: dec}));
  k.push(h('div', {id: 'm1-sub'}, m1Sub(ca, c)));
  if (!dec) { k.push(retroV()); k.push(accion('err-dec', btn(MI.comprobar, 'comprobar', 'primario'))); return k; }
  k.push(retro('acierto', ca.retro.acierto, 'retro'));
  sel = hecho ? c.extras.senalesSel || [] : V.sen;
  items = ord(E.orden.m1.senales, s.items);
  ok = hecho ? ids(items, function (x) { return x.presente && sel.indexOf(x.id) > -1; }) : [];
  mal = hecho ? ids(items, function (x) { return !x.presente && sel.indexOf(x.id) > -1; }) : [];
  k.push(P(R.actividad, 'eyebrow'), H2(s.titulo));
  k.push(grupo({legend: s.enunciado, nombre: 'm1sen', g: 'sen', tipo: 'checkbox', items: items.map(function (x) { return {id: x.id, texto: x.texto, nota: hecho ? x.explicacion : null};}), sel: sel, ok: ok, mal: mal, ro: !!hecho}));
  if (hecho) k.push(P(f(s.resultado, {n: hecho.n}), 'cifra-linea'));
  else k.push(accion('err-sen', btn(R.comprobarSenales, 'senales', 'primario')));
  return k;
 }
 function cM2(ca, c) {
  var ab = c.extras.pistas || [], k = [P(ca.contexto)], dl = h('dl', {class: 'expediente__ficha'}), pl = h('div', {class: 'pistas'});
  ca.ficha.forEach(function (r) { dl.appendChild(h('dt', {text: r.campo})); dl.appendChild(h('dd', {}, [r.valor, r.fuente ? h('span', {class: 'ficha__fuente', text: r.fuente}) : null]));});
  k.push(h('section', {class: 'expediente', 'aria-labelledby': 'ficha-t'}, [h('h2', {class: 'expediente__codigo codigo', id: 'ficha-t', text: ca.fichaTitulo}), dl]), H2(ca.pistasTitulo));
  ca.pistas.forEach(function (p) {
   var on = ab.indexOf(p.id) > -1;
   pl.appendChild(dv('pista', [h('button', {type: 'button', class: 'boton boton--secundario pista__boton', 'data-accion': 'pista', 'data-id': p.id, 'aria-expanded': on ? 'true' : 'false', 'aria-controls': 'pista-' + p.id, text: p.titulo}),
    h('div', {class: 'pista__texto', id: 'pista-' + p.id, hidden: !on}, [P(p.texto)])]));
});
  k.push(pl, P(f(R.pistasN, {n: ab.length}), 'campo__ayuda', 'pistas-n'));
  if (ab.length < 3 && !c.decision) return k.concat(P(R.pistasAyuda));
  return dec(k, ca, c, 'm2') ? k.concat(actividad(ca.metodo, 'metodo', c, E.orden.m2.metodo)) : k;
 }
 function piezas(ca) {
  var p = ca.piezas.publicacion, q = ca.piezas.circular;
  return dv('piezas', [
   h('section', {class: 'pieza pieza--post'}, [h('h2', {class: 'eyebrow', text: p.rotulo}), h('p', {class: 'pieza__cuenta'}, [ico('telefono'), ' ', h('strong', {text: p.cuenta})]), P(p.texto, 'pieza__texto'), P(p.compartido, 'pieza__meta'), P(p.nota, 'pieza__meta')]),
   h('section', {class: 'pieza pieza--doc'}, [h('h2', {class: 'eyebrow', text: q.rotulo}), h('p', {class: 'pieza__cuenta'}, [ico('documento'), ' ', h('strong', {text: q.emisor})]), P(q.numero, 'codigo'), P(q.fecha), P(q.asunto),
    h('blockquote', {class: 'pieza__texto', text: q.texto}), P(q.firma), P(q.consulta, 'pieza__meta')])]);
 }
 function cM3(ca, c) {
  var tr = c.extras.tablaResp, k = [P(ca.contexto), piezas(ca), P(R.actividad, 'eyebrow'), H2(ca.tablaTitulo), P(ca.tablaEnunciado)];
  ord(E.orden.m3.tabla, ca.tabla).forEach(function (r) {
   var sel = tr ? tr[r.id] : V.tabla[r.id], ok = tr && sel === r.respuesta;
   k.push(grupo({legend: r.criterio, nombre: 'tabla-' + r.id, g: 'tabla', items: ca.tablaOpciones, sel: sel, ro: !!tr, ok: ok ? [sel] : [], mal: tr && !ok ? [sel] : []}));
   if (tr) k.push(h('p', {class: 'nota'}, [h('strong', {text: bus(ca.tablaOpciones, r.respuesta).texto}), ' ' + r.explicacion]));
});
  if (!tr) return k.concat(accion('err-tab', btn(R.comprobarTabla, 'tabla', 'primario')));
  k.push(P(f(R.tablaRes, c.extras.tabla), 'cifra-linea', 'tabla-res'));
  dec(k, ca, c, 'm3');
  return k;
 }
 function cM4(ca, c, cer) {
  var m = E.m4, a = ca.argumento, k = [P(ca.caso)], evs = m.evidenciasEnviadas, env = m.argumentoEnviado, lis = [], ev, cr, ta;
  var val = ids(ca.evidencias, function (x) { return x.valida; });
  if (!dec(k, ca, c, 'm4')) return k;
  k.push(H2(ca.pasoA.titulo), grupo({legend: ca.pasoA.enunciado, nombre: 'm4e', g: 'ev', tipo: 'checkbox', sel: evs ? m.evidencias : V.ev, ro: evs,
   items: ord(E.orden.m4.evidencias, ca.evidencias).map(function (x) { return {id: x.id, texto: x.texto, nota: evs ? x.explicacion : null};}),
   ok: evs ? m.evidencias.filter(function (x) { return val.indexOf(x) > -1;}) : [], mal: evs ? m.evidencias.filter(function (x) { return val.indexOf(x) < 0;}) : []}));
  if (!evs) return k.concat(accion('err-ev', btn(R.comprobarEvidencia, 'evidencia', 'primario')));
  k.push(P(f(R.puntosPaso, {p: fm(m.evidenciasPuntos)}), 'cifra-linea', 'ev-res'), H2(ca.pasoB.titulo));
  ev = N.evaluarArgumento(env ? m.argumento : V.arg); cr = env ? m.criterios : ev.criterios;
  ['extension', 'evidencia', 'accion'].forEach(function (x, j) { lis.push(h('li', { 'data-ok': cr[x] ? 'true' : 'false'}, [a.lista[j] + ' ', h('span', {class: 'etiqueta', text: cr[x] ? R.cumple : R.pendiente})]));});
  ta = h('textarea', {class: 'campo__control', id: 'arg', rows: 7, 'data-g': 'arg', 'aria-describedby': 'arg-ayuda arg-n arg-error', readonly: env});
  ta.value = env ? m.argumento : V.arg;
  k.push(dv('campo', [h('label', {class: 'campo__etiqueta', 'for': 'arg', text: a.enunciado}), P(a.ayuda, 'campo__ayuda', 'arg-ayuda'), ta, P(f(a.contador, {n: ev.palabras}), 'campo__contador', 'arg-n'), h('ul', {class: 'lista-comprobacion', id: 'arg-lista'}, lis)]));
  k.push(env ? retro(m.argumentoPuntos < 60 ? 'aviso' : 'acierto', f(a.guardado, {x: fm(m.argumentoPuntos)})) : accion('err-arg', btn(R.enviar, 'argumento', 'primario')));
  return cer ? k.concat(actividad(ca.accion, 'accion', c, N.barajar(ca.accion.opciones.map(function (x) { return x.id;}), N.rng(E.semilla + 7)))) : k;
 }
 function cM5(ca) {
  var q = E.quiz, k = [P(ca.intro)];
  q.preguntas.forEach(function (p, i) {
   var d = PARES[p.id], items = ord(p.opciones, d.opciones), resp = q.respuestas[p.id], okId = corr(items);
   k.push(grupo({legend: (i + 1) + '. ' + d.pregunta, nombre: p.id, g: 'quiz', items: items, sel: resp, ro: q.calificado, ok: q.calificado ? [okId] : [], mal: q.calificado && resp !== okId ? [resp] : []}));
   if (q.calificado) k.push(retro(resp === okId ? 'acierto' : 'aviso', d.explicacion));
});
  if (q.calificado) k.push(P(f(ca.resultado, {n: q.aciertos, puntos: fm(q.puntos)}), 'cifra-linea', 'quiz-res'));
  else k.push(accion('err-quiz', btn(R.calificar, 'quiz', 'primario')));
  return k;
 }
 function vPausa() {
  var p = C.pausa, u = C.ui.pausa, lista = N.pausaLista(E), mov = h('div', {class: 'movimientos'});
  var s = h('section', {class: 'lectura pila', 'aria-labelledby': 't-h1'}, [h('figure', {class: 'caso__figura'}, [img('pausa-escena', [600, 1200], '(min-width:800px) 720px, 100vw', 1200, 800)])].concat(titulo(u.eyebrow, p.titulo)));
  var late = FX.activo ? FX.activo('escudo-credibilidad-late', 'pausa-escudo') : null;
  if (late) s.insertBefore(late, s.firstChild);
  s.appendChild(P(p.texto));
  p.movimientos.forEach(function (m, i) { mov.appendChild(h('article', {class: 'tarjeta'}, [P(String(i + 1), 'codigo'), H2(m.titulo), P(m.texto)]));});
  s.appendChild(mov);
  p.preguntas.forEach(function (q) {
   var ok = E.pausa.correctas.indexOf(q.id) > -1, okId = corr(q.opciones);
   s.appendChild(grupo({legend: q.pregunta, nombre: q.id, g: 'pausa', items: ord(E.orden.pausa[q.id], q.opciones), sel: ok ? okId : V.pausaSel[q.id], ok: ok ? [okId] : [], ro: ok}));
   if (V.pausaRetro[q.id] && !ok) s.appendChild(retro('pista', V.pausaRetro[q.id], 'retro-' + q.id));
});
  if (lista) s.appendChild(dv('pila', [retro('acierto', u.cierre, 'cierre'), btn(u.retomar, 'retomar', 'primario')]));
  else s.appendChild(accion('err-pausa', btn(MI.comprobar, 'pausa', 'primario')));
  return s;
 }
 function textoExp() { try { return B.expediente.construirTexto(E, C); } catch (e) { return ''; } }
 /* H02: el <pre> es lo que se imprime */
 function ponExp(x, p) { x.value = p.textContent = textoExp(); }
 function vResultados() {
  var u = C.ui.resultados, t = N.total(E), r = N.rango(t.cent, C), ac = u.acciones, med = h('div', {class: 'medallas'}), tit = f(u.titulo, {nombre: E.nombre});
  var s = h('section', {class: 'pila', 'aria-labelledby': 't-h1'}, titulo(u.eyebrow, tit)), fila = h('div', {class: 'fila accion'}), rf = dv('pila no-imp', [H2(u.reflexionTitulo), P(u.reflexionAyuda)]);
  s.appendChild(P(f(u.puntaje, {total: fm(t.cent)}), 'cifra resultado__cifra'));
  if (t.provisional) s.appendChild(P(f(u.provisional, {x: fm(t.provisional)}), 'etiqueta etiqueta--acento'));
  if (r) s.appendChild(dv('tarjeta', [H2(r.nombre), P(r.descripcion)]));
  s.appendChild(P('«' + C.meta.lema + '»', 'lema'));
  s.appendChild(H2(C.expediente.medallas));
  N.medallas(E).forEach(function (m, i) {
   med.appendChild(h('figure', {class: 'medalla', 'data-estado': m.obtenida ? 'obtenida' : 'perdida', style: '--i:' + i}, [(m.obtenida && FX.activo && FX.activo('medalla-girando-' + (i + 1), 'medalla-giro')) || h('img', {class: 'medalla-giro', src: url('assets/img/medalla-' + (i + 1) + '-320.webp'), width: 320, height: 320, alt: '', decoding: 'async'}),
    h('figcaption', {class: 'medalla__nombre', text: m.nombre}), h('span', {class: 'medalla__estado etiqueta' + (m.obtenida ? ' etiqueta--acierto' : ''), text: m.obtenida ? u.medallaObtenida : m.caso === 'm5' ? u.medallaQuizNoObtenida : u.medallaNoObtenida}),
    m.distincion ? h('span', {class: 'medalla__estado etiqueta etiqueta--acento', text: u.medallaDistincion}) : null]));
});
  s.appendChild(med); s.appendChild(rf);
  C.reflexion.forEach(function (q, i) {
   var ta = h('textarea', {class: 'campo__control', id: 'ref-' + i, rows: 4, 'data-g': 'ref', 'data-i': i});
   ta.value = E.reflexiones[i] || '';
   rf.appendChild(dv('campo', [h('label', {class: 'campo__etiqueta', 'for': 'ref-' + i, text: (i + 1) + '. ' + q}), ta]));
});
  var exp = h('textarea', {class: 'campo__control exp-texto', id: 'exp-texto', rows: 14, readonly: true, 'aria-describedby': 'exp-ayuda'});
  s.appendChild(dv('campo', [h('label', {class: 'campo__etiqueta', 'for': 'exp-texto', text: tit}), P(u.cuadroAyuda, 'campo__ayuda', 'exp-ayuda'), exp,
   h('pre', {class: 'exp-impresion', id: 'exp-imp', 'aria-hidden': 'true'})]));
  ponExp(exp, s.lastChild.lastChild);
  [['copiar', 'primario'], ['descargar', 'secundario'], ['imprimir', 'secundario']].concat(navigator.share ? [['compartir', 'secundario']] : []).forEach(function (a) { fila.appendChild(btn(ac[a[0]], a[0], a[1]));});
  fila.appendChild(btn(ac.reiniciar, 'reiniciar', 'fantasma', { 'data-bll-abrir': 'dlg-reinicio'}));
  s.appendChild(fila);
  return s;
 }
 function pantallaActual() { return V.pantalla === 'ingreso' ? 'ingreso' : E.pausa.activa ? 'pausa' : V.pantalla; }
 function sacudir() { var s = D.querySelector('#pantalla > section'); if (s) { s.classList.remove('sacude'); void s.offsetWidth; s.classList.add('sacude'); } }
 function estrellas() { if (FX.destello) FX.destello('estrella-confeti', window.innerWidth / 2, window.innerHeight * 0.42, Math.min(window.innerWidth, 560)); }
 function correrFx(t) {
  var i;
  if (t === 'acierto') { snd('acierto'); if (FX.confeti) FX.confeti({n: 60, y: window.innerHeight * 0.55}); estrellas(); lupi('feliz', azar(['¡Bien visto, detective!', '¡Eso es evidencia!', '¡Buen ojo!', '¡Así se verifica!'])); }
  else if (t === 'sello') {
   i = CAS.indexOf(V.sello); snd('sello');
   if (i >= 0 && N.medallas(E)[i].obtenida) window.setTimeout(function () { snd('medalla'); }, 450);
   if (FX.confeti) FX.confeti({n: 130}); estrellas(); lupi('feliz', azar(['¡Misión cumplida!', '¡Caso cerrado!', '¡Qué buen trabajo!']));
  } else if (t === 'error') { snd('error'); sacudir(); lupi('triste', azar(['Uy, revisa otra vez.', 'Mira las pistas con calma.', 'Casi. Verifica antes de decidir.'])); }
  else if (t === 'pista') { snd('pista'); lupi('pensando', azar(['Hmm… busca la fuente.', 'Contrasta con otra fuente.', 'Fíjate en quién lo publica.'])); }
  else if (t === 'fin') { snd('fin'); if (FX.lluvia) FX.lluvia(); lupi('feliz', '¡Lo lograste, detective!'); }
 }
 function render() {
  var p = pantallaActual(), cl = p + ':' + (p === 'caso' ? E.casoActual : ''), ct = $('pantalla'), cambio = cl !== V.ultima, fo = V.foco, fx = V.fx, n;
  V.ultima = cl; V.foco = null; V.fx = null;
  D.body.setAttribute('data-pantalla', p);
  hud();
  ct.textContent = '';
  if (p !== 'mapa' && M) M.limpiar();
  n = {ingreso: vIngreso, mapa: vMapa, caso: vCaso, pausa: vPausa, resultados: vResultados }[p]();
  if (cambio && p !== 'ingreso') n.classList.add('pantalla-nueva');
  ct.appendChild(n);
  if (cambio) window.scrollTo(0, 0);
  if (!(fo && enf(fo)) && cambio) enf('#t-h1');
  if (fx) correrFx(fx);
 }
 function reiniciar() {
  N.borrarTodo();
  E = N.crearEstado(); N.prepararPartida(E, C); V = nuevaVista();
  if (M) M.olvidar();
  qa('input,textarea,select', function (i) { if (i.type === 'checkbox' || i.type === 'radio') i.checked = false; else i.value = '';});
  qa('dialog', function (d) { if (d.open && U.cerrarDialogo) U.cerrarDialogo(d);});
  qa('.avisos > *', function (a) { a.remove();});
  render();
  window.setTimeout(function () { enf('#t-h1');}, 80);
 }
 function abrir(id) {
  var i = CAS.indexOf(id), b;
  if (i < 0) return;
  if (E.casos[id].estado === 'bloqueado') {
   b = D.querySelector('.estacion[data-caso="' + id + '"]');
   if (b) { b.classList.remove('estacion--sacude'); void b.offsetWidth; b.classList.add('estacion--sacude'); }
   snd('error'); lupi('triste', f(C.ui.mapa.bloqueadoAviso, {n: i}));
   aviso(f(C.ui.mapa.bloqueadoAviso, {n: i}), 'aviso'); return;
  }
  N.abrirCaso(E, id); V.pantalla = 'caso'; V.sel = {}; V.retro = null; V.ar = {}; V.sello = null; sv(); render();
 }
 function fin(ok, k) { var u = C.ui.resultados; aviso(ok ? u[k] : u.avisoNoCopiado, ok ? 'exito' : 'aviso'); }
 var A = {
  continuar: function () { V.sesion = false; V.pantalla = E.quiz.calificado ? 'resultados' : 'mapa'; render(); },
  borrar: reiniciar,
  'reiniciar-ok': function () { if (U.cerrarDialogo) U.cerrarDialogo('dlg-reinicio'); reiniciar();},
  mapa: function () { V.pantalla = 'mapa'; render();},
  resultados: function () { V.pantalla = 'resultados'; V.fx = 'fin'; render();},
  cofre: function (b) {
   if (cerrados() < 5) { b.classList.remove('cofre--sacude'); void b.offsetWidth; b.classList.add('cofre--sacude'); snd('error'); lupi('triste', R.cofreAviso); aviso(R.cofreAviso, 'aviso'); return; }
   if (b.classList.contains('cofre--abriendo')) return;
   b.classList.add('cofre--abriendo'); snd('cofre'); lupi('feliz', '¡El tesoro!');
   var im = b.querySelector('.cofre__img'), cv = FX.activo ? FX.activo('cofre-abriendo', 'estacion__img', true) : null;
   if (im && cv) { cv.setAttribute('style', im.getAttribute('style')); im.parentNode.replaceChild(cv, im); }
   if (FX.confeti) { FX.confeti({n: 100, x: b.getBoundingClientRect().left + b.offsetWidth / 2, y: b.getBoundingClientRect().top + b.offsetHeight / 3}); }
   window.setTimeout(function () { V.pantalla = 'resultados'; V.fx = 'fin'; render(); }, redu() ? 500 : 2400);
  },
  abrir: function (b) { abrir(b.getAttribute('data-caso'));},
  pista: function (b) {
   var id = b.getAttribute('data-id'), c = E.casos.m2, a = c.extras.pistas = c.extras.pistas || [], p = $('pista-' + id), on = b.getAttribute('aria-expanded') === 'true';
   b.setAttribute('aria-expanded', on ? 'false' : 'true'); p.hidden = on;
   if (on || a.indexOf(id) > -1) return;
   a.push(id); sv(); snd('pista');
   if (a.length === 3) { V.foco = '[data-id="' + id + '"]'; render(); } else $('pistas-n').textContent = f(R.pistasN, {n: a.length});
},
  comprobar: function () {
   var id = E.casoActual, m1 = id === 'm1', sel = m1 ? {titular: V.sel.titular, sub: V.sel.sub} : V.sel.op, r;
   if (m1 ? !(sel.titular && sel.sub) : !sel) { err('err-dec', MI.sinSeleccion); return; }
   r = N.responderCaso(E, id, sel); sv(); V.retro = null;
   if (r.error) V.sel = {};
   else if (r.correcto) { V.sel = {}; V.fx = r.cerrado ? 'sello' : 'acierto'; if (r.cerrado) V.sello = id; V.foco = '#retro'; }
   else {
    V.sel = m1 && sel.titular === 'm1-t1' ? {titular: sel.titular} : {};
    V.retro = r.coherente ? {tipo: 'aviso', texto: C.casos.m1.retro.coherenteNoCorrecta} : {tipo: 'pista', texto: r.pista};
    V.fx = 'error'; V.foco = '#retro';
   }
   render();
},
  senales: function () {
   if (!V.sen.length) { err('err-sen', MI.sinSeleccion); return; }
   N.calificarSenales(E, V.sen); E.casos.m1.extras.senalesSel = V.sen.slice(); V.sen = []; sv();
   if (E.casos.m1.estado === 'cerrado') V.sello = 'm1';
   V.fx = 'sello'; V.foco = '#cierre'; render();
},
  tabla: function () {
   var ca = C.casos.m3, c = E.casos.m3, n;
   if (ca.tabla.some(function (x) { return !V.tabla[x.id];})) { err('err-tab', MI.sinSeleccion); return; }
   n = ca.tabla.filter(function (x) { return V.tabla[x.id] === x.respuesta;}).length;
   c.extras.tablaResp = Object.assign({}, V.tabla); N.registrarActividad(E, 'm3', 'tabla', {n: n, de: ca.tabla.length});
   V.tabla = {}; sv(); V.fx = n === ca.tabla.length ? 'acierto' : 'pista'; V.foco = '#tabla-res'; render();
},
  evidencia: function () {
   if (V.ev.length !== 2) { err('err-ev', R.dosEvidencias); return; }
   var r = N.responderEvidencias(E, V.ev); sv(); V.ev = [];
   if (!r.error) { V.fx = r.puntos === 40 ? 'acierto' : 'pista'; V.foco = '#ev-res'; }
   render();
},
  argumento: function () {
   var a = C.casos.m4.argumento, ta = $('arg'), r = N.enviarArgumento(E, ta.value);
   if (!r.enviado) { if (r.faltan != null) { err('err-arg', f(a.faltan, {n: r.faltan})); ta.setAttribute('aria-invalid', 'true'); enf(ta); } return; }
   V.arg = ''; sv(); if (r.cerrado) V.sello = 'm4';
   V.fx = 'sello'; V.foco = '#cierre'; render();
},
  actividad: function (b) {
   var cl = b.getAttribute('data-clave'), id = cl === 'metodo' ? 'm2' : 'm4', a = C.casos[id][cl], o = V.sel[cl] && bus(a.opciones, V.sel[cl]);
   if (!o) { err('err-' + cl, MI.sinSeleccion); return; }
   if (o.correcta) N.registrarActividad(E, id, cl, o.id); else V.ar[cl] = o.retro;
   V.sel[cl] = null; sv(); V.fx = o.correcta ? 'acierto' : 'pista'; V.foco = '#act, #cierre'; render();
},
  quiz: function () {
   var pend = N.quizPendientes(E);
   if (pend.length) { err('err-quiz', f(C.casos.m5.faltan, {lista: pend.join(', ')})); enf('input[name="' + E.quiz.preguntas[pend[0] - 1].id + '"]'); return; }
   N.calificarQuiz(E); sv(); V.sello = 'm5'; V.fx = 'sello'; V.foco = '#quiz-res'; render();
},
  pausa: function () {
   var p = C.pausa.preguntas.filter(function (q) { return E.pausa.correctas.indexOf(q.id) < 0;}), pri = null;
   if (p.some(function (q) { return !V.pausaSel[q.id];})) { err('err-pausa', MI.sinSeleccion); return; }
   p.forEach(function (q) {
    var r = N.responderPausa(E, q.id, V.pausaSel[q.id]);
    if (r.correcto) delete V.pausaRetro[q.id]; else { V.pausaRetro[q.id] = r.retro; V.pausaSel[q.id] = null; pri = pri || '#retro-' + q.id; }
 });
   sv(); V.fx = pri ? 'error' : 'acierto'; V.foco = pri || '#cierre'; render();
},
  retomar: function () { if (!N.completarPausa(E)) return; V.pausaSel = {}; V.pausaRetro = {}; V.retro = null; sv(); render();},
  copiar: function () {
   var x = $('exp-texto');
   Promise.resolve(B.expediente.copiar(textoExp())).then(function (ok) { fin(ok, 'avisoCopiado'); if (!ok && x) { x.focus(); x.select(); }});
},
  descargar: function () {
   var ok = false;
   try { ok = B.expediente.descargar(textoExp(), B.expediente.nombreArchivo(E, C)); } catch (e) {}
   fin(ok, 'avisoDescarga');
},
  imprimir: function () { try { B.expediente.imprimir(); } catch (e) { fin(false); } },
  compartir: function () { Promise.resolve(B.expediente.compartir(textoExp())).then(function (ok) { if (ok) fin(true, 'avisoCopiado'); }); }
};
 function alCambiar(ev) {
  var i = ev.target, gr = i.getAttribute && i.getAttribute('data-g'), v = i.value, sub;
  if (!gr) return;
  qa('#pantalla .campo__error', function (e) { e.hidden = true;});
  if (gr === 'm1t') { V.sel = {titular: v}; V.retro = null; V.foco = 'input[value="' + v + '"]'; render(); }
  else if (gr === 'm1s') V.sel.sub = v;
  else if (gr === 'op') V.sel.op = v;
  else if (gr === 'act') V.sel[i.name] = v;
  else if (gr === 'tabla') V.tabla[i.name.slice(6)] = v;
  else if (gr === 'pausa') V.pausaSel[i.name] = v;
  else if (gr === 'quiz') { N.responderQuiz(E, i.name, v); sv(); }
  else if (gr === 'ev' || gr === 'sen') {
   sub = [].filter.call(D.querySelectorAll('input[data-g="' + gr + '"]'), function (x) { return x.checked;}).map(function (x) { return x.value;});
   if (gr === 'ev') V.ev = sub; else V.sen = sub;
  }
 }
 function alEscribir(ev) {
  var i = ev.target, gr = i.getAttribute && i.getAttribute('data-g'), a, e, lis;
  if (i.id === 'nombre') { V.nombre = i.value; V.errNombre = false; i.removeAttribute('aria-invalid'); $('nombre-error').hidden = true; return; }
  if (gr === 'ref') { E.reflexiones[+i.getAttribute('data-i')] = i.value; sv(); ponExp($('exp-texto'), $('exp-imp')); return; }
  if (gr !== 'arg' || i.readOnly) return;
  a = C.casos.m4.argumento; V.arg = i.value; e = N.evaluarArgumento(i.value);
  i.removeAttribute('aria-invalid'); $('err-arg').hidden = true;
  $('arg-n').textContent = f(a.contador, {n: e.palabras});
  lis = $('arg-lista').children;
  ['extension', 'evidencia', 'accion'].forEach(function (x, j) { lis[j].setAttribute('data-ok', e.criterios[x] ? 'true' : 'false'); lis[j].lastChild.textContent = e.criterios[x] ? R.cumple : R.pendiente;});
 }
 function alEnviar(ev) {
  var fo = ev.target, v;
  if (fo.getAttribute('data-form') !== 'ingreso') return;
  ev.preventDefault();
  v = ($('nombre').value || '').trim();
  if (!v) { V.errNombre = true; $('nombre').setAttribute('aria-invalid', 'true'); $('nombre-error').hidden = false; enf('#nombre'); return; }
  N.iniciarPartida(E, v, C); V.sesion = false; V.nombre = '';
  sv(); V.pantalla = 'mapa'; V.fx = null; snd('inicio'); if (FX.confeti) FX.confeti({n: 70}); lupi('feliz', f('¡Vamos, {nombre}! Empieza por la estación 1.', {nombre: v}));
  render();
 }
 function dialogos() {
  var u = C.ui.reinicio, m = C.meta, ol = h('ol'), dl = h('dl', {class: 'glosario'}), c = $('dlg-ficha-c'), ul = h('ul', {class: 'referencias'}), lic = P(m.licencia), ci = h('p');
  C.comoFunciona.forEach(function (t) { ol.appendChild(h('li', {text: t}));});
  $('dlg-como-c').appendChild(ol);
  C.glosario.forEach(function (x) { dl.appendChild(h('dt', {text: x.termino})); dl.appendChild(h('dd', {text: x.definicion}));});
  $('dlg-reinicio-c').appendChild(dv('pila', [P(u.texto), dv('fila', [btn(u.confirmar, 'reiniciar-ok', 'primario'), btn(u.cancelar, 'cancelar', 'secundario', { 'data-bll-cerrar': ''})])]));
  /* innerHTML: solo texto de contenido.js y de guia-docente.js (generado desde la guía de v1) */
  ci.innerHTML = m.comoCitar;
  C.referencias.forEach(function (r) { var li = h('li', {class: 'referencia'}); li.innerHTML = r.html; ul.appendChild(li);});
  [h('h3', {text: R.glosario}), dl, P(m.titulo + ': ' + m.subtitulo, 'lema'), h('h3', {text: R.autoras}), P(m.autoras.join(', ') + '.'), P(m.programa + ' · ' + m.universidad + ' · ' + m.anio),
   h('h3', {text: R.licencia}), lic, h('h3', {text: R.ia}), P(m.declaracionIA), h('h3', {text: R.citar}), ci, h('h3', {id: 'ref-titulo', tabindex: '-1', text: R.refs}), ul].forEach(function (n) { c.appendChild(n);});
  if (B.guiaDocente) $('dlg-docente-c').innerHTML = B.guiaDocente;
 }
 function iniciar() {
  qa('[data-t]', function (e) { e.textContent = g(e.getAttribute('data-t'));});
  qa('[data-t-aria]', function (e) { e.setAttribute('aria-label', g(e.getAttribute('data-t-aria')));});
  C.casos.m5.pares.forEach(function (par) { par.forEach(function (q) { PARES[q.id] = q;});});
  dialogos();
  if (U.tema) U.tema.iniciar();
  if (U.sonido) U.sonido.iniciar();
  if (U.vincular) U.vincular();
  if (FX.vincular) FX.vincular();
  var guardado = N.cargar();
  E = guardado && guardado.inicio ? guardado : N.crearEstado();
  N.prepararPartida(E, C);
  V = nuevaVista(); V.sesion = !!E.inicio;
  if (E.inicio) V.mapaVisto = cerrados();
  if (FX.montarLupi) FX.montarLupi($('lupi-host'));
  D.addEventListener('click', function (ev) {
   var b = ev.target.closest && ev.target.closest('[data-accion]'), a = b && A[b.getAttribute('data-accion')], c = ev.target.closest && ev.target.closest('button, .opcion, .casilla, a[href]'), an = ev.target.closest && ev.target.closest('[data-ancla]');
   if (c && !(c.matches('[data-bll-sonido]'))) snd('clic');
   if (a) a(b);
   if (an) window.setTimeout(function () { var t = $(an.getAttribute('data-ancla')); if (t && t.scrollIntoView) { t.scrollIntoView({block: 'start'}); } }, 80);
   var l = ev.target.closest && ev.target.closest('.guia a[href^="#g-"], #dlg-docente-c a[href^="#g-"]');
   if (l) { ev.preventDefault(); var t2 = $(l.getAttribute('href').slice(1)); if (t2 && t2.scrollIntoView) t2.scrollIntoView({block: 'start'}); }
});
  D.addEventListener('change', alCambiar);
  D.addEventListener('input', alEscribir);
  D.addEventListener('submit', alEnviar);
  render();
  if (!V.sesion) window.setTimeout(function () { lupi('feliz', R.saludo); }, 900);
 }
 iniciar();
})();

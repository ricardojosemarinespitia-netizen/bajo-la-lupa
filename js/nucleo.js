/* Bajo la Lupa · núcleo (BLL.nucleo): lógica pura, sin DOM; centésimas (500 = 5,00). ES2019. */
(function (raiz) {
 'use strict';
 var VERSION = 1, CLAVE = 'bll.v1', CASOS = ['m1', 'm2', 'm3', 'm4', 'm5'], MAX_NOMBRE = 60, MIN_PAL = 30;
 var R_EVID = ['fuente', 'emisor', 'origen', 'autor', 'quien', 'oficial', 'comunicado', 'documento', 'circular', 'rector', 'coordina', 'institu'];
 var R_ACCION = ['verific', 'comprob', 'confirm', 'contrast', 'consult', 'pregunt', 'averigu'];
 var cont = null;
 function norm(t) { return String(t == null ? '' : t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
 function ids(l) { return l.map(function (x) { return x.id; }); }
 function buscar(l, id) { for (var i = 0; i < (l || []).length; i++) if (l[i].id === id) return l[i]; return null; }
 function esta(l, x) { return l.indexOf(x) !== -1; }
 function unico(l) { return l.filter(function (x, i) { return l.indexOf(x) === i; }); }
 function rng(semilla) {
  var a = (semilla >>> 0) ^ 0x9E3779B9;
  a = Math.imul(a ^ (a >>> 16), 0x85EBCA6B); a = Math.imul(a ^ (a >>> 13), 0xC2B2AE35); a = (a ^ (a >>> 16)) | 0;
  return function () {
   a = (a + 0x6D2B79F5) | 0;
   var t = Math.imul(a ^ (a >>> 15), 1 | a);
   t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
   return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
 }
 function barajar(lista, azar) {
  var r = lista.slice();
  for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(azar() * (i + 1)), x = r[i]; r[i] = r[j]; r[j] = x; }
  return r;
 }
 function crearEstado(semilla) {
  var casos = {};
  CASOS.forEach(function (id, i) { casos[id] = { estado: i ? 'bloqueado' : 'disponible', intentos: 0, descartadas: [], puntos: 0, decision: false, extras: {} }; });
  return {
   version: VERSION, semilla: semilla == null ? Math.floor(Math.random() * 4294967296) : semilla >>> 0, nombre: '', inicio: null,
   credibilidad: 3, pausas: 0, pausa: { activa: false, correctas: [] }, casoActual: null, casos: casos,
   m4: { veredicto: null, evidencias: [], evidenciasPuntos: 0, evidenciasEnviadas: false, argumento: '', argumentoEnviado: false, criterios: null, argumentoPuntos: 0 },
   quiz: { preguntas: [], respuestas: {}, aciertos: 0, puntos: 0, calificado: false },
   reflexiones: ['', '', ''], orden: null, tema: null, sonido: false
  };
 }
 function almacen() { try { return raiz.sessionStorage || null; } catch (e) { return null; } }
 function guardar(estado) { try { var s = almacen(); if (!s) return false; s.setItem(CLAVE, JSON.stringify(estado)); return true; } catch (e) { return false; } }
 function borrarTodo() { try { var s = almacen(); if (!s) return false; s.removeItem(CLAVE); return true; } catch (e) { return false; } }
 function cargar() {
  try {
   var s = almacen(), t = s && s.getItem(CLAVE), e = t && JSON.parse(t);
   return e && e.version === VERSION && e.casos && e.quiz && e.m4 && e.pausa ? e : null;
  } catch (e) { return null; }
 }
 function reiniciar() { borrarTodo(); return crearEstado(); }
 function prepararPartida(estado, contenido) {
  if (contenido) cont = contenido;
  if (!cont || estado.orden) return estado; /* recarga: no se rebaraja */
  var az = rng(estado.semilla), ca = cont.casos || {}, mz = function (l) { return ids(barajar(l, az)); };
  var o = { m1: { titulares: [], sub: {}, senales: [] }, m2: { decision: [], metodo: [] }, m3: { tabla: [], decision: [] }, m4: { decision: [], evidencias: [] }, pausa: {} };
  if (ca.m1) {
   o.m1.titulares = mz(ca.m1.titulares);
   ca.m1.titulares.forEach(function (t) { o.m1.sub[t.id] = mz(t.sub.opciones); });
   if (ca.m1.senales) o.m1.senales = mz(ca.m1.senales.items);
  }
  if (ca.m2) { o.m2.decision = mz(ca.m2.decision.opciones); if (ca.m2.metodo) o.m2.metodo = mz(ca.m2.metodo.opciones); }
  if (ca.m3) { o.m3.tabla = mz(ca.m3.tabla); o.m3.decision = mz(ca.m3.decision.opciones); }
  if (ca.m4) { o.m4.decision = mz(ca.m4.decision.opciones); o.m4.evidencias = mz(ca.m4.evidencias); }
  ((cont.pausa && cont.pausa.preguntas) || []).forEach(function (p) { o.pausa[p.id] = mz(p.opciones); });
  estado.orden = o;
  if (ca.m5 && ca.m5.pares) {
   var el = ca.m5.pares.map(function (par) { return par[Math.floor(az() * par.length)]; });
   estado.quiz.preguntas = barajar(el, az).map(function (q) { return { id: q.id, opciones: mz(q.opciones) }; });
  }
  return estado;
 }
 function iniciarPartida(estado, nombre, contenido) {
  estado.nombre = String(nombre == null ? '' : nombre).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, MAX_NOMBRE);
  estado.inicio = new Date().toISOString();
  estado.casoActual = 'm1';
  return prepararPartida(estado, contenido);
 }
 function puntosPorIntentos(fallidos) { return Math.max(25, 75 - 25 * Math.max(0, Math.floor(Number(fallidos) || 0))); }
 function calificarEvidencias(lista) {
  var ev = cont && cont.casos.m4.evidencias;
  var validas = ev ? ev.filter(function (e) { return e.valida; }).map(function (e) { return e.id; }) : ['e1', 'e2'];
  return Math.min(2, unico(lista || []).filter(function (id) { return esta(validas, id); }).length) * 20;
 }
 function palabras(t) {
  return String(t == null ? '' : t).split(/\s+/).map(function (p) { return norm(p).replace(/[^\p{L}\p{N}]+/gu, ''); }).filter(Boolean);
 }
 function conRaiz(n, raices) { return raices.some(function (r) { return new RegExp('(^|[^a-z0-9])' + r).test(n); }); }
 function evaluarArgumento(texto) {
  var t = String(texto == null ? '' : texto), pal = palabras(t), dist = unico(pal).length;
  var ora = t.split(/[.!?\u2026]+/).filter(function (s) { return palabras(s).length; }).length, n = norm(t);
  var cr = { extension: pal.length >= MIN_PAL && ora >= 2 && dist >= 15, evidencia: conRaiz(n, R_EVID), accion: conRaiz(n, R_ACCION) };
  return { palabras: pal.length, oraciones: ora, distintas: dist, criterios: cr, puedeEnviar: pal.length >= MIN_PAL, faltan: Math.max(0, MIN_PAL - pal.length),
   puntos: (cr.extension ? 20 : 0) + (cr.evidencia ? 20 : 0) + (cr.accion ? 20 : 0) };
 }
 function abrirCaso(estado, id) {
  var c = estado.casos[id];
  if (!c || c.estado === 'bloqueado') return false;
  c.estado = c.estado === 'disponible' ? 'en-curso' : c.estado;
  estado.casoActual = id;
  return true;
 }
 function evaluar(id, sel) {
  var ca = cont && cont.casos[id];
  if (!ca) return { error: 'sin-contenido' };
  if (id === 'm1') {
   var t = sel && buscar(ca.titulares, sel.titular), s = t && buscar(t.sub.opciones, sel.sub);
   if (!s) return { error: 'invalida' };
   return { correcto: !!(t.correcta && s.coherente), coherente: !!s.coherente, pista: s.coherente ? undefined : s.pista,
    descartar: (t.correcta ? [] : [t.id]).concat(s.coherente ? [] : [s.id]), repetida: function (d) { return esta(d, t.correcta ? s.id : t.id); } };
  }
  var o = buscar(ca.decision.opciones, sel && typeof sel === 'object' ? sel.opcion : sel);
  if (!o) return { error: 'invalida' };
  return { correcto: !!o.correcta, pista: o.correcta ? undefined : o.pista, opcion: o.id, descartar: o.correcta ? [] : [o.id],
   repetida: function (d) { return !o.correcta && esta(d, o.id); } };
 }
 function intentarCerrar(estado, id) {
  var c = estado.casos[id], m4 = estado.m4;
  if (c.estado === 'cerrado') return true;
  if (!c.decision || (id === 'm1' && !c.extras.senales) || (id === 'm4' && !(m4.evidenciasEnviadas && m4.argumentoEnviado))) return false;
  c.estado = 'cerrado';
  var sig = estado.casos[CASOS[CASOS.indexOf(id) + 1]];
  if (sig && sig.estado === 'bloqueado') sig.estado = 'disponible';
  return true;
 }
 /* seleccion: m1 → {titular, sub}; m2, m3 y m4 (veredicto) → id de opción */
 function responderCaso(estado, id, seleccion) {
  var c = estado.casos[id];
  if (!c || id === 'm5') return { error: 'caso-invalido' };
  if (estado.pausa.activa) return { error: 'pausa', pausaRequerida: true, credibilidad: estado.credibilidad };
  if (c.estado === 'bloqueado' || c.estado === 'cerrado' || c.decision) return { error: 'no-disponible' };
  var ev = evaluar(id, seleccion);
  if (ev.error) return { error: ev.error };
  if (ev.repetida(c.descartadas)) return { error: 'descartada' };
  abrirCaso(estado, id);
  c.intentos += 1;
  var r = { correcto: ev.correcto, intentos: c.intentos, puntos: 0, credibilidad: estado.credibilidad, pausaRequerida: false, cerrado: false };
  if (ev.coherente !== undefined) r.coherente = ev.coherente;
  if (ev.correcto) {
   c.decision = true;
   r.puntos = c.puntos = puntosPorIntentos(c.intentos - 1);
   if (id === 'm4') estado.m4.veredicto = ev.opcion;
   r.cerrado = intentarCerrar(estado, id);
   return r;
  }
  ev.descartar.forEach(function (d) { if (!esta(c.descartadas, d)) c.descartadas.push(d); });
  r.credibilidad = estado.credibilidad = Math.max(0, estado.credibilidad - 1);
  r.puntosPosibles = puntosPorIntentos(c.intentos);
  if (ev.pista !== undefined) r.pista = ev.pista;
  if (r.credibilidad === 0) r.pausaRequerida = estado.pausa.activa = true;
  return r;
 }
 function registrarActividad(estado, id, clave, datos) { estado.casos[id].extras[clave] = datos == null ? true : datos; return intentarCerrar(estado, id); }
 function calificarSenales(estado, lista) {
  var items = cont.casos.m1.senales.items, sel = unico(lista || []), pres = items.filter(function (i) { return i.presente; });
  var r = { n: pres.filter(function (i) { return esta(sel, i.id); }).length, de: pres.length, falsos: sel.filter(function (x) { var i = buscar(items, x); return i && !i.presente; }).length };
  registrarActividad(estado, 'm1', 'senales', r);
  return r;
 }
 function previoM4(e) { return e.pausa.activa ? 'pausa' : e.casos.m4.decision ? null : 'sin-veredicto'; }
 function responderEvidencias(estado, lista) {
  var m4 = estado.m4, sel = unico(lista || []), e = previoM4(estado) || (m4.evidenciasEnviadas ? 'ya-enviado' : sel.length !== 2 ? 'seleccion-incompleta' : null);
  if (e) return { error: e };
  m4.evidencias = sel; m4.evidenciasPuntos = calificarEvidencias(sel); m4.evidenciasEnviadas = true;
  return { puntos: m4.evidenciasPuntos, cerrado: intentarCerrar(estado, 'm4') };
 }
 function enviarArgumento(estado, texto) {
  var m4 = estado.m4, ev = evaluarArgumento(texto), e = previoM4(estado) || (m4.argumentoEnviado ? 'ya-enviado' : null);
  if (e) return { enviado: false, error: e };
  if (!ev.puedeEnviar) return { enviado: false, faltan: ev.faltan, evaluacion: ev };
  m4.argumento = String(texto).trim(); m4.criterios = ev.criterios; m4.argumentoPuntos = ev.puntos; m4.argumentoEnviado = true;
  return { enviado: true, puntos: ev.puntos, evaluacion: ev, cerrado: intentarCerrar(estado, 'm4') };
 }
 function responderQuiz(estado, idPregunta, idOpcion) {
  var q = estado.quiz, p = buscar(q.preguntas, idPregunta);
  if (q.calificado || estado.pausa.activa || !p || !esta(p.opciones, idOpcion)) return false;
  q.respuestas[idPregunta] = idOpcion;
  return true;
 }
 function quizPendientes(estado) {
  var r = [];
  estado.quiz.preguntas.forEach(function (p, i) { if (!estado.quiz.respuestas[p.id]) r.push(i + 1); });
  return r;
 }
 function calificarQuiz(estado) {
  var q = estado.quiz, pend = quizPendientes(estado), pares = cont.casos.m5.pares;
  if (q.calificado) return { calificado: true, aciertos: q.aciertos, puntos: q.puntos };
  if (!q.preguntas.length || pend.length) return { calificado: false, pendientes: pend };
  var detalle = q.preguntas.map(function (p) {
   var qq = null;
   pares.forEach(function (par) { qq = buscar(par, p.id) || qq; });
   var o = buscar(qq && qq.opciones, q.respuestas[p.id]);
   return { id: p.id, correcta: !!(o && o.correcta) };
  });
  q.aciertos = detalle.filter(function (d) { return d.correcta; }).length;
  q.puntos = q.aciertos * 20; q.calificado = true;
  var c = estado.casos.m5;
  c.estado = 'cerrado'; c.intentos = 1; c.decision = true; c.puntos = q.puntos; c.extras.aciertos = q.aciertos;
  return { calificado: true, aciertos: q.aciertos, puntos: q.puntos, detalle: detalle };
 }
 function responderPausa(estado, idPregunta, idOpcion) {
  var p = buscar(cont && cont.pausa.preguntas, idPregunta), o = p && buscar(p.opciones, idOpcion);
  if (!o) return { error: 'invalida' };
  if (o.correcta && !esta(estado.pausa.correctas, idPregunta)) estado.pausa.correctas.push(idPregunta);
  return { correcto: !!o.correcta, retro: o.correcta ? undefined : o.retro };
 }
 function pausaLista(estado) {
  return ((cont && cont.pausa && cont.pausa.preguntas) || []).every(function (p) { return esta(estado.pausa.correctas, p.id); });
 }
 function completarPausa(estado) {
  if (!estado.pausa.activa || !pausaLista(estado)) return false;
  estado.pausa = { activa: false, correctas: [] };
  estado.credibilidad = 2;
  estado.pausas += 1;
  return true;
 }
 function total(estado) {
  var c = estado.casos, prov = estado.m4.argumentoPuntos;
  return { cent: c.m1.puntos + c.m2.puntos + c.m3.puntos + c.m4.puntos + estado.m4.evidenciasPuntos + prov + estado.quiz.puntos, provisional: prov, maximo: 500 };
 }
 /* min en puntos (4,5) o centésimas (450) */
 function rango(cent, contenido) {
  var rs = ((contenido || cont || {}).rangos || []).map(function (r) { return { min: r.min <= 5 ? Math.round(r.min * 100) : r.min, r: r }; })
   .sort(function (a, b) { return b.min - a.min; });
  for (var i = 0; i < rs.length; i++) if (cent >= rs[i].min) return rs[i].r;
  return rs.length ? rs[rs.length - 1].r : null;
 }
 function medallas(estado) {
  return ((cont && cont.medallas) || []).map(function (m, i) {
   var id = typeof m.caso === 'string' ? m.caso : CASOS[(m.caso || i + 1) - 1], c = estado.casos[id], q = estado.quiz;
   var ok = id === 'm5' ? q.calificado && q.aciertos >= 4 : c.estado === 'cerrado' && c.intentos <= 2;
   var dist = ok && (id === 'm5' ? q.aciertos === 5 : c.intentos === 1);
   return { id: m.id, nombre: m.nombre, caso: id, obtenida: !!ok, distincion: !!dist };
  });
 }
 function formato(cent) {
  var n = Math.max(0, Math.round(Number(cent) || 0));
  return Math.floor(n / 100) + ',' + (n % 100 < 10 ? '0' : '') + (n % 100);
 }
 var api = {
  crearEstado: crearEstado, cargar: cargar, guardar: guardar, borrarTodo: borrarTodo, reiniciar: reiniciar,
  rng: rng, barajar: barajar, prepararPartida: prepararPartida, iniciarPartida: iniciarPartida, abrirCaso: abrirCaso,
  responderCaso: responderCaso, registrarActividad: registrarActividad, calificarSenales: calificarSenales,
  puntosPorIntentos: puntosPorIntentos, calificarEvidencias: calificarEvidencias, responderEvidencias: responderEvidencias,
  evaluarArgumento: evaluarArgumento, enviarArgumento: enviarArgumento, responderQuiz: responderQuiz, quizPendientes: quizPendientes,
  calificarQuiz: calificarQuiz, responderPausa: responderPausa, pausaLista: pausaLista, completarPausa: completarPausa,
  total: total, rango: rango, medallas: medallas, formato: formato
 };
 raiz.BLL = raiz.BLL || {};
 raiz.BLL.nucleo = api;
 if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

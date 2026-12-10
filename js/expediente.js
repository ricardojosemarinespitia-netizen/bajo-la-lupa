/* Bajo la Lupa · expediente.js (T11). BLL.expediente { construirTexto, copiar, descargar, imprimir, compartir, nombreArchivo }.
   construirTexto es lógica pura (sin DOM, corre en Node). Los textos fijos salen de BLL.contenido.expediente. */
(function (raiz) {
 'use strict';
 var ANCHO = 40; /* columna donde terminan los puntos guía del desglose */
 function nucleo() { return (raiz.BLL && raiz.BLL.nucleo) || {}; }
 function plantilla(t, datos) {
  return String(t == null ? '' : t).replace(/\{(\w+)\}/g, function (m, k) { return datos[k] == null ? m : datos[k]; });
 }
 function dos(n) { return (n < 10 ? '0' : '') + n; }
 function fecha(d) {
  d = d instanceof Date && !isNaN(d) ? d : new Date();
  return dos(d.getDate()) + '/' + dos(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + dos(d.getHours()) + ':' + dos(d.getMinutes());
 }
 function fmt(c) {
  c = Math.max(0, Math.round(Number(c) || 0));
  return Math.floor(c / 100) + ',' + dos(c % 100);
 }
 /* «clave ........ valor» con puntos guía hasta una columna fija */
 function linea(izq, der, sangria) {
  var base = (sangria || '') + izq + ' ';
  return base + new Array(Math.max(2, ANCHO - base.length) + 1).join('.') + ' ' + der;
 }
 function numero(v) { return typeof v === 'number' ? v : v && typeof v.n === 'number' ? v.n : null; }
 /* Alias para el nombre de archivo: sin tildes ni símbolos, con guiones bajos */
 function alias(nombre) {
  var s = String(nombre == null ? '' : nombre);
  try { s = s.normalize('NFD').replace(/[̀-ͯ]/g, ''); } catch (e) { /* sin normalize */ }
  return s.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40) || 'analista';
 }
 function nombreArchivo(estado, contenido) {
  var ex = (contenido && contenido.expediente) || {};
  return plantilla(ex.nombreArchivo || 'Expediente_{alias}.txt', { alias: alias(estado && estado.nombre) });
 }

 function construirTexto(estado, contenido, ahora) {
  var n = nucleo(), c = contenido || (raiz.BLL && raiz.BLL.contenido) || {}, ex = c.expediente || {}, ca = c.casos || {};
  var tot = n.total ? n.total(estado) : { cent: 0 }, rg = n.rango ? n.rango(tot.cent, c) : null;
  var K = estado.casos || {}, m4 = estado.m4 || {}, quiz = estado.quiz || {}, sr = ex.sinResponder, out = [];
  function caso(i, extra) {
   var id = 'm' + i, k = K[id] || {}, v = fmt(k.puntos) + ' de 0,75 · ' + ex.intentos + ': ' + (k.intentos || 0), x = numero(k.extras && k.extras[extra]);
   if (x != null) v += ' · ' + ex[extra === 'tabla' ? 'tablaContraste' : extra] + ': ' + x + ' de 5';
   return linea('Caso ' + i + ' · ' + ((ca[id] && ca[id].titulo) || id), v);
  }
  out.push(ex.encabezado);
  out.push(ex.analista + ': ' + (estado.nombre || '') + '            ' + ex.fecha + ': ' + fecha(ahora));
  out.push(ex.puntaje + ': ' + plantilla(ex.de500, { total: fmt(tot.cent) }) + '      ' + ex.rango + ': ' + (rg ? rg.nombre : ''));
  out.push(ex.credibilidadFinal + ': ' + plantilla(ex.credibilidadDe, { n: estado.credibilidad }) + '  ' + ex.pausas + ': ' + (estado.pausas || 0));
  out.push('', ex.desglose, caso(1, 'senales'), caso(2), caso(3, 'tabla'), caso(4));

  var ev = (ca.m4 && ca.m4.evidencias) || [];
  var elegidas = (m4.evidencias || []).map(function (id) {
   for (var i = 0; i < ev.length; i++) if (ev[i].id === id) return ev[i].texto;
   return id;
  });
  out.push(linea(ex.evidencia, fmt(m4.evidenciasPuntos) + ' de 0,40 · ' + (elegidas.join(' | ') || sr), '  '));
  out.push(linea(ex.argumentoProvisional, fmt(m4.argumentoPuntos) + ' de 0,60 · ' + ex.loConfirma, '  '));
  out.push(linea('Caso 5 · ' + ((ca.m5 && ca.m5.titulo) || 'm5'), fmt(quiz.puntos) + ' de 1,00 · ' + ex.aciertos + ': ' + (quiz.aciertos || 0) + ' de 5'));

  var dist = c.ui && c.ui.resultados ? ' (' + c.ui.resultados.medallaDistincion.toLowerCase() + ')' : '';
  var meds = (n.medallas ? n.medallas(estado) : []).filter(function (m) { return m.obtenida; }).map(function (m) { return m.nombre + (m.distincion ? dist : ''); });
  out.push(ex.medallas + ': ' + (meds.join(', ') || '—'), '');

  var arg = String(m4.argumento || '').trim();
  out.push(plantilla(ex.argumentoTitulo, { n: arg ? arg.split(/\s+/).length : 0 }), arg || sr, '', ex.reflexionTitulo);
  for (var i = 0; i < 3; i++) out.push((i + 1) + '. ' + ((c.reflexion || [])[i] || '') + ' → ' + (String((estado.reflexiones || [])[i] || '').trim() || sr));
  out.push('', ex.valoracion, '«' + ((c.meta && c.meta.lema) || '') + '»');
  return out.join('\n');
 }

 /* Copia con la API moderna y, si falla, por selección sobre un textarea temporal */
 function copiarPorSeleccion(texto) {
  var d = raiz.document, ta, ok = false;
  try {
   if (!d || !d.body || !d.execCommand) return false;
   ta = d.createElement('textarea');
   ta.value = texto;
   ta.setAttribute('readonly', '');
   ta.setAttribute('aria-hidden', 'true');
   ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;';
   d.body.appendChild(ta);
   ta.focus();
   ta.select();
   try { ta.setSelectionRange(0, texto.length); } catch (e) { /* ignorar */ }
   ok = !!d.execCommand('copy');
  } catch (e) { ok = false; }
  try { if (ta && ta.parentNode) ta.parentNode.removeChild(ta); } catch (e) { /* ignorar */ }
  return ok;
 }
 function copiar(texto) {
  texto = String(texto == null ? '' : texto);
  return new Promise(function (resolver) {
   var respaldo = function () { resolver(copiarPorSeleccion(texto)); };
   try { raiz.navigator.clipboard.writeText(texto).then(function () { resolver(true); }, respaldo); } catch (e) { respaldo(); }
  });
 }
 /* Descarga UTF-8 con BOM. Devuelve true si se disparó la descarga */
 function descargar(texto, nombre) {
  var d = raiz.document, U = raiz.URL || raiz.webkitURL, a, url;
  try {
   if (!d || !d.body || typeof raiz.Blob !== 'function' || !U || !U.createObjectURL) return false;
   url = U.createObjectURL(new raiz.Blob(['﻿' + String(texto == null ? '' : texto)], { type: 'text/plain;charset=utf-8' }));
   a = d.createElement('a');
   a.href = url;
   a.download = nombre || 'Expediente_Bajo_la_Lupa.txt';
   a.style.display = 'none';
   d.body.appendChild(a);
   a.click();
   d.body.removeChild(a);
   raiz.setTimeout(function () { try { U.revokeObjectURL(url); } catch (e) { /* ignorar */ } }, 4000);
   return true;
  } catch (e) {
   try { if (a && a.parentNode) a.parentNode.removeChild(a); } catch (e2) { /* ignorar */ }
   return false;
  }
 }
 function imprimir() { try { raiz.print(); return true; } catch (e) { return false; } }
 function compartir(texto) {
  return new Promise(function (resolver) {
   var no = function () { resolver(false); };
   try { raiz.navigator.share({ title: 'Expediente · Bajo la Lupa', text: String(texto == null ? '' : texto) }).then(function () { resolver(true); }, no); } catch (e) { no(); }
  });
 }

 var api = { construirTexto: construirTexto, copiar: copiar, descargar: descargar, imprimir: imprimir, compartir: compartir, nombreArchivo: nombreArchivo };
 raiz.BLL = raiz.BLL || {};
 raiz.BLL.expediente = api;
 if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

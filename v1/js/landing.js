/* Bajo la Lupa · landing.js (T07). Script clásico: funciona en file://. Sin red. */
(function (win, doc) {
  'use strict';
  var BLL = win.BLL = win.BLL || {};

  function iniciarUi() {
    try {
      if (BLL.ui) {
        if (BLL.ui.tema && BLL.ui.tema.iniciar) BLL.ui.tema.iniciar();
        if (BLL.ui.vincular) BLL.ui.vincular();   // [data-bll-tema] alterna el tema (un solo oyente)
      }
    } catch (e) { /* la página funciona igual sin la capa común */ }
  }

  /* El icono del botón de tema muestra la acción que ofrece (sol en oscuro, luna en claro). */
  function sincronizarIconoTema() {
    var uso = doc.querySelectorAll('[data-bll-tema] use');
    var oscuro = doc.documentElement.getAttribute('data-tema') === 'oscuro';
    for (var i = 0; i < uso.length; i++) uso[i].setAttribute('href', oscuro ? '#i-sol' : '#i-luna');
  }

  /* Marca con aria-current el enlace de la sección visible. */
  function resaltarNavegacion() {
    if (!('IntersectionObserver' in win)) return;
    var enlaces = doc.querySelectorAll('.cabecera__nav a[href^="#"]');
    var porId = {};
    for (var i = 0; i < enlaces.length; i++) porId[enlaces[i].getAttribute('href').slice(1)] = enlaces[i];
    var ids = Object.keys(porId);
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        ids.forEach(function (id) { porId[id].removeAttribute('aria-current'); });
        porId[en.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    ids.forEach(function (id) { var s = doc.getElementById(id); if (s) obs.observe(s); });
  }

  function arrancar() {
    iniciarUi();
    sincronizarIconoTema();
    if ('MutationObserver' in win) {
      new MutationObserver(sincronizarIconoTema).observe(doc.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
    }
    resaltarNavegacion();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
})(window, document);

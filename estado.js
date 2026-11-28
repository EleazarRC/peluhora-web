/* PeluHora · el interruptor de la web (LEEME.md, «Borrador legal y autoalta»).
 *
 *   BORRADOR = true   Los textos legales están sin revisar o tienen huecos:
 *                     - franja «Borrador pendiente de revisión legal» en las páginas legales;
 *                     - noindex en las páginas legales;
 *                     - el botón «Empieza gratis» no sale (la autoalta es solo con el enlace de la comercial).
 *
 *   BORRADOR = false  La gestoría ha dado el visto bueno y /alta está abierta (ALTA_ABIERTA=true en la app):
 *                     sin franjas, legales indexables y «Empieza gratis» visible.
 *
 * Es la única línea que hay que tocar. Después, añade las legales al sitemap.xml (está explicado allí).
 */
var BORRADOR = true;

(function () {
  'use strict';
  var ALTA = 'https://panel.peluhora.com/alta';
  var html = document.documentElement;
  var legal = html.hasAttribute('data-legal');

  // 1. Las páginas legales en borrador no se indexan. Se añade aquí (y no en el HTML)
  //    para que al pasar BORRADOR a false desaparezca sin tocar cada página.
  if (BORRADOR && legal && document.head) {
    var m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex';
    document.head.appendChild(m);
  }
  // La franja está en el HTML (así se ve también sin JavaScript); esta clase la oculta antes de pintar.
  if (!BORRADOR) html.classList.add('publicable');

  // 2. ?ref=<código>: de qué comercial o de qué QR viene el salón (PRODUCTO-ESCALA §3.5).
  var ref = null;
  try {
    var r = new URLSearchParams(location.search).get('ref');
    if (r && /^[A-Za-z0-9_-]{1,40}$/.test(r)) ref = r;
  } catch (e) {}

  function conRef(url) {
    if (!ref) return url;
    var i = url.indexOf('#'), hash = i < 0 ? '' : url.slice(i), base = i < 0 ? url : url.slice(0, i);
    return base + (base.indexOf('?') < 0 ? '?' : '&') + 'ref=' + encodeURIComponent(ref) + hash;
  }

  function alCargar() {
    // «Empieza gratis»: lleva a /alta con el ref, y solo sale si la web ya no es borrador.
    document.querySelectorAll('[data-alta]').forEach(function (a) {
      a.href = conRef(ALTA);
      if (!BORRADOR) a.hidden = false;
    });
    // El ref sigue al salón mientras navega por la web (inicio, legales, contacto).
    if (ref) {
      document.querySelectorAll('a[href]').forEach(function (a) {
        var h = a.getAttribute('href');
        if (a.hasAttribute('data-alta') || /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(h)) return;
        a.setAttribute('href', conRef(h));
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', alCargar);
  else alCargar();

  window.peluEstado = { borrador: BORRADOR, ref: ref, alta: function () { return conRef(ALTA); } }; // para las pruebas
})();

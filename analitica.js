/* PeluHora · analítica con Umami Cloud (LEEME.md, «Analítica»).
 *
 * ES EL ÚNICO SITIO QUE HAY QUE TOCAR: pega los «Website ID» de Umami
 * (son 36 letras y números con guiones, como 1a2b3c4d-1111-2222-3333-444455556666):
 * el del sitio peluhora.com en UMAMI_ID y el de demo.peluhora.com en UMAMI_ID_DEMO.
 *
 *   - Mientras ponga PON-AQUI-EL-ID (o el ID esté mal pegado), no se carga nada.
 *   - Solo cuenta en peluhora.com y en demo.peluhora.com: en local y en pruebas no se carga.
 *   - La demo lee este mismo archivo desde https://peluhora.com/analitica.js,
 *     así que el ID se pega una sola vez para las dos.
 *   - Umami no usa cookies ni guarda la IP: no hace falta banner (cookies.html lo explica).
 *
 * Los clics se miden con data-umami-event en los enlaces y botones (WhatsApp, demo, llamar, correo).
 */
var UMAMI_ID = 'PON-AQUI-EL-ID';

// El sitio demo.peluhora.com de Umami. Si se deja vacío, la demo cuenta con el ID de arriba.
var UMAMI_ID_DEMO = 'PON-AQUI-EL-ID';

(function () {
  'use strict';
  var h = location.hostname.replace(/^www\./, '');
  var demo = h === 'demo.peluhora.com';
  if (h !== 'peluhora.com' && !demo) return;
  var id = demo && UMAMI_ID_DEMO ? UMAMI_ID_DEMO : UMAMI_ID;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return;
  if (document.querySelector('script[data-website-id]')) return;
  var s = document.createElement('script');
  s.src = 'https://cloud.umami.is/script.js';
  s.defer = true;
  s.setAttribute('data-website-id', id);
  s.setAttribute('data-domains', demo ? 'demo.peluhora.com' : 'peluhora.com,www.peluhora.com');
  document.head.appendChild(s);
})();

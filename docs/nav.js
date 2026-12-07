// Mejoras opcionales (la guía funciona sin JavaScript):
// - sección activa en el sidebar
(function () {
  var enlaces = Array.prototype.slice.call(document.querySelectorAll('.lateral a'));
  var secciones = enlaces
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);
  if (!secciones.length) return;

  /* ---------- Sección activa ---------- */
  if (!('IntersectionObserver' in window)) return;
  function marcar(id) {
    enlaces.forEach(function (a) {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) { if (e.isIntersecting) marcar(e.target.id); });
  }, { rootMargin: '-20% 0px -70% 0px' });
  secciones.forEach(function (s) { obs.observe(s); });
  marcar(secciones[0].id);
})();

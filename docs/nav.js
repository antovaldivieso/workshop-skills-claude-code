// Mejoras opcionales (la guía funciona sin JavaScript):
// - sección activa en el sidebar
// - tiempo de lectura calculado con el conteo real de palabras
(function () {
  var PPM = 200; // palabras por minuto

  var enlaces = Array.prototype.slice.call(document.querySelectorAll('.lateral a'));
  var secciones = enlaces
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);
  if (!secciones.length) return;

  /* ---------- Tiempo de lectura ---------- */
  function minutos(seccion) {
    var palabras = (seccion.textContent || '').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(palabras / PPM));
  }
  var suma = 0;
  secciones.forEach(function (s) {
    var m = minutos(s);
    suma += m;
    document.querySelectorAll('[data-seccion="' + s.id + '"]').forEach(function (el) {
      el.textContent = el.classList.contains('nav-tiempo')
        ? m + ' min'
        : '· ' + m + ' min de lectura';
    });
  });
  var totalEl = document.getElementById('total-min');
  if (totalEl) totalEl.textContent = suma;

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

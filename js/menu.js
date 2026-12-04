// Menú ☰ del celular: se abre con el botón y se cierra con ✕, al tocar un enlace, al tocar fuera o con Escape.
(function () {
  var nav = document.querySelector('nav'), boton = nav && nav.querySelector('.nav-toggle');
  if (!boton) return;
  function poner(abierto) {
    nav.classList.toggle('abierto', abierto);
    boton.setAttribute('aria-expanded', abierto);
    boton.setAttribute('aria-label', abierto ? 'Cerrar el menú' : 'Abrir el menú');
  }
  boton.addEventListener('click', function () { poner(!nav.classList.contains('abierto')); });
  nav.querySelectorAll('.nav-links a').forEach(function (a) { a.addEventListener('click', function () { poner(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') poner(false); });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) poner(false); });
})();

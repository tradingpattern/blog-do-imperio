/* Blog do Império — busca nos cards, captura de e-mail e animação de entrada.
   Gerado por .src/gerar_blog.py: edite o JS lá (constante JS), não só aqui. */
(function () {
  var input = document.getElementById('busca-input');
  if (!input) return;
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-busca]'));
  var vazio = document.getElementById('busca-vazio');
  function norm(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function filtrar() {
    var q = norm(input.value.trim());
    var visiveis = 0;
    cards.forEach(function (c) {
      var ok = !q || norm(c.getAttribute('data-busca')).indexOf(q) > -1;
      c.style.display = ok ? '' : 'none';
      if (ok) visiveis++;
    });
    if (vazio) vazio.style.display = visiveis ? 'none' : 'block';
  }
  input.addEventListener('input', filtrar);
  var form = document.getElementById('busca-form');
  if (form) form.addEventListener('submit', function (e) { e.preventDefault(); filtrar(); });
  /* Deep-link de busca (?q=termo), usado pelo SearchAction do schema. */
  try {
    var q = new URLSearchParams(window.location.search).get('q');
    if (q) { input.value = q; filtrar(); }
  } catch (e) { /* navegador antigo: busca continua manual */ }
})();

(function () {
  var form = document.getElementById('captura-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = document.getElementById('captura-email').value.trim();
    if (!email) return;
    var ok = document.getElementById('captura-ok');
    if (ok) ok.hidden = false;
    window.location.href = 'mailto:tradingparttern@gmail.com?subject=' +
      encodeURIComponent('Achadinhos da semana — quero receber') +
      '&body=' + encodeURIComponent('Quero receber os achadinhos da semana neste e-mail: ' + email);
  });
})();

/* Animação suave no scroll, só com JS e sem prefers-reduced-motion.
   Sem JS o conteúdo já nasce visível (classe reveal só entra aqui). */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var alvos = document.querySelectorAll('.card, .metodo, .cta, .captura, .veredito, .pros, .contras, .autor');
  if (!alvos.length) return;
  var io = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('visivel');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
  alvos.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 3) * 70 + 'ms';
    io.observe(el);
  });
})();

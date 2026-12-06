/* Calfuniarki — selector de idioma ES/EN (compartido por todas las páginas) */
(function () {
  var KEY = 'calfuniarki-lang';
  function get() { try { return localStorage.getItem(KEY) || 'es'; } catch (e) { return 'es'; } }
  function set(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('active', b.dataset.lang === lang);
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });
    document.querySelectorAll('[data-es][data-en]').forEach(function (el) {
      var t = el.dataset[lang];
      if (t) el.innerHTML = t;
    });
  }
  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { set(b.dataset.lang); });
  });
  set(get());
})();

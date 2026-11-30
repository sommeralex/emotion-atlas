// Läuft aus <head> vor bzw. beim ersten Zeichnen, damit das gespeicherte Farbschema greift.
(function () {
  var d = document.documentElement;
  var p = 'auto';
  try {
    var v = localStorage.getItem('theme');
    if (v === 'light' || v === 'dark') p = v;
  } catch (e) {}
  var dark = p === 'dark' || (p === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  d.dataset.theme = dark ? 'dark' : 'light';
  d.dataset.themePref = p;
})();

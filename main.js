// VEEZEE — menu toggle and gentle reveal on scroll. No libraries.
document.documentElement.classList.add('js');

(function () {
  var nav = document.querySelector('.nav');
  var btn = document.querySelector('.menu-toggle');
  if (nav && btn) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.menu a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
})();

var y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Light / dark theme: the <head> script already applied the saved or system theme.
(function () {
  var root = document.documentElement;
  document.querySelectorAll('.theme-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try { localStorage.setItem('vz-theme', next); } catch (e) {}
    });
  });
  // follow the system theme until the visitor picks one
  try {
    var mq = matchMedia('(prefers-color-scheme: light)');
    mq.addEventListener('change', function (e) {
      if (!localStorage.getItem('vz-theme')) root.dataset.theme = e.matches ? 'light' : 'dark';
    });
  } catch (e) {}
})();

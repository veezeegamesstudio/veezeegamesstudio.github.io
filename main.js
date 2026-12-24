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

// Hero screen: the VEEZEE title and a short silent gameplay clip take turns.
// The clip loads only after the page, never with reduced motion or data saver, and stops when off screen.
(function () {
  var box = document.getElementById('screen');
  var v = box && box.querySelector('video');
  var conn = navigator.connection || {};
  if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches || conn.saveData || /2g/.test(conn.effectiveType || '')) return;
  var visible = false, timer = 0;
  function play() {
    if (!visible || document.hidden) return;
    if (!v.src) v.src = v.dataset.src;
    var p = v.play();
    if (p) p.catch(function () { box.classList.remove('playing'); });
  }
  function rest(ms) { clearTimeout(timer); box.classList.remove('playing'); timer = setTimeout(play, ms); }
  v.addEventListener('playing', function () { box.classList.add('playing'); });
  v.addEventListener('ended', function () { rest(4000); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) v.pause(); else rest(1500); });
  window.addEventListener('load', function () {
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      if (visible) rest(5000); else { clearTimeout(timer); v.pause(); }
    }, { threshold: 0.3 }).observe(box);
  });
})();

// Screenshots in cards open full size.
(function () {
  var d = document.getElementById('shot');
  if (!d || !d.showModal) return;
  var img = d.querySelector('img');
  document.querySelectorAll('.pshot').forEach(function (b) {
    b.addEventListener('click', function () { img.src = b.dataset.full; img.alt = b.dataset.name + ' screenshot'; d.showModal(); });
  });
  d.addEventListener('click', function (e) { if (e.target !== img) d.close(); });
  d.addEventListener('close', function () { img.removeAttribute('src'); });
})();

// Share button: system share sheet, otherwise copy the link.
(function () {
  var b = document.getElementById('share');
  if (!b) return;
  var url = 'https://veezeegamesstudio.github.io/', text = b.textContent;
  b.addEventListener('click', function () {
    if (navigator.share) { navigator.share({ title: 'VEEZEE', url: url }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () {
      b.textContent = b.dataset.done; setTimeout(function () { b.textContent = text; }, 2000);
    });
  });
})();

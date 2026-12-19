/* Mon Site Studio, accueil v6 : apparitions, avant / après, vidéo au clic, en-tête. */
(function () {
  var doc = document.documentElement;
  var calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Apparitions décalées au défilement */
  var items = [].slice.call(document.querySelectorAll('.apparait'));
  if (!('IntersectionObserver' in window) || calme) {
    items.forEach(function (el) { el.classList.add('vu'); });
  } else {
    items.forEach(function (el) {
      var frere = [].slice.call(el.parentElement.children).filter(function (x) { return x.classList.contains('apparait'); });
      el.style.setProperty('--i', frere.indexOf(el));
    });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* Avant / après : le curseur pilote la découpe */
  document.querySelectorAll('[data-aa]').forEach(function (cadre) {
    var r = cadre.querySelector('.aa-curseur');
    function maj() { cadre.style.setProperty('--pos', r.value + '%'); }
    r.addEventListener('input', maj); maj();
  });

  /* Vidéo : elle ne se lance qu’au clic, et se met en pause au second clic */
  document.querySelectorAll('[data-video]').forEach(function (b) {
    var v = b.querySelector('video');
    b.addEventListener('click', function () {
      if (v.paused) { v.preload = 'auto'; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
    v.addEventListener('play', function () { b.classList.add('joue'); b.setAttribute('aria-label', 'Mettre la vidéo en pause'); });
    v.addEventListener('pause', function () { b.classList.remove('joue'); b.setAttribute('aria-label', 'Lire la vidéo du site de Sweet Délices'); });
    v.addEventListener('ended', function () { b.classList.remove('joue'); });
  });

  /* En-tête : se cache quand on descend, revient quand on remonte */
  var top = document.getElementById('top'), avant = 0;
  addEventListener('scroll', function () {
    var y = scrollY;
    top.classList.toggle('cache', y > 400 && y > avant);
    avant = y;
  }, { passive: true });

  var an = document.querySelector('[data-annee]'); if (an) an.textContent = new Date().getFullYear();
})();

// Nav active state, nav hide-on-scroll, reveal fallback, footer year. No dependencies.
(function () {
  var doc = document;
  doc.getElementById('year').textContent = new Date().getFullYear();

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var supportsSDA = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');

  // ---- reveal fallback for browsers without scroll-driven animations ----
  if (!supportsSDA || reduce) {
    doc.documentElement.classList.add('no-sda');
    var items = doc.querySelectorAll('.reveal');
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
      items.forEach(function (el) { io.observe(el); });
    }
    var bar = doc.querySelector('.progress span');
    if (bar) {
      var onScroll = function () {
        var max = doc.documentElement.scrollHeight - window.innerHeight;
        var p = max > 0 ? window.scrollY / max : 0;
        bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)) + ')';
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
    }
  }

  // ---- nav: active section + hide while reading downward ----
  var nav = doc.getElementById('nav');
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  var targets = links.map(function (a) { return doc.querySelector(a.getAttribute('href')); }).filter(Boolean);

  if ('IntersectionObserver' in window && targets.length) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    targets.forEach(function (t) { navIO.observe(t); });
  }

  var lastY = window.scrollY;
  var ticking = false;
  var setNav = function () {
    var y = window.scrollY;
    var goingDown = y > lastY + 6;
    var goingUp = y < lastY - 6;
    if (y < 140) {
      nav.classList.remove('is-hidden');
    } else if (goingDown) {
      nav.classList.add('is-hidden');
    } else if (goingUp) {
      nav.classList.remove('is-hidden');
    }
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(setNav); }
  }, { passive: true });

  // always show the nav again when the pointer reaches the top of the page
  window.addEventListener('pointermove', function (e) {
    if (e.clientY < 90) nav.classList.remove('is-hidden');
  }, { passive: true });
})();

// Nav active state, scroll fallback, footer year. No dependencies.
(function () {
  document.getElementById('year').textContent = new Date().getFullYear();

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var supportsSDA = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');

  // Fallback: reveal sections with IntersectionObserver when the browser
  // has no scroll-driven animations, or when the visitor asked for less motion.
  if (!supportsSDA || reduce) {
    document.documentElement.classList.add('no-sda');
    var items = document.querySelectorAll('.reveal');
    if (reduce) {
      items.forEach(function (el) { el.classList.add('in'); });
    } else if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add('in'); });
    }

    // Simple progress bar for the fallback path.
    var bar = document.querySelector('.progress span');
    var onScroll = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? window.scrollY / max : 0;
      bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)) + ')';
    };
    if (bar) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
    }
  }

  // Active section in the pill nav.
  var links = Array.prototype.slice.call(document.querySelectorAll('.pill a[href^="#"]'));
  var targets = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && targets.length) {
    var nav = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    targets.forEach(function (t) { nav.observe(t); });
  }
})();

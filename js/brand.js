/* mike-wolf.com: things arrive as you reach them. See css/brand.css.
   No library. If this file never loads, or the visitor asks for less motion, nothing is hidden. */
(function () {
  /* The film's poster starts as YouTube's small still, which every video has.
     If the large one exists, use it. (A missing one comes back as a 120px grey card.) */
  var film = document.querySelector('.film[data-yt]');
  if (film) {
    var big = new Image();
    big.onload = function () {
      if (big.naturalWidth > 480) film.style.setProperty('--poster', 'url("' + big.src + '")');
    };
    big.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(film.getAttribute('data-yt')) + '/maxresdefault.jpg';
  }
})();

(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var items = document.querySelectorAll(
    '.page > h2, .proof, .said, .film, .latest, .universe-card, .project-card:not(.reveal), .walk-card:not(.reveal), .greeting, .contact, .entry'
  );
  if (!items.length) return;
  /* Once a thing has arrived, hand it back to its own hover styles. */
  function show(el) {
    el.classList.add('in');
    window.setTimeout(function () { el.classList.remove('fx-item', 'in'); }, 900);
  }
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      show(entry.target);
      seen.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
  document.documentElement.classList.add('fx');
  Array.prototype.forEach.call(items, function (el) {
    if (el.closest('.reveal')) return;
    el.classList.add('fx-item');
    seen.observe(el);
  });
  /* Anything still hidden after a few seconds shows itself: a page must never stay blank. */
  window.setTimeout(function () {
    Array.prototype.forEach.call(document.querySelectorAll('.fx-item:not(.in)'), function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) show(el);
    });
  }, 2500);
})();

/* 앱 주요 화면 소개: 이미지 페이드인 · 스크롤 등장 · 갤러리 화살표 (2026-12-14) */
(function () {
  document.documentElement.classList.add('js');
  document.addEventListener('DOMContentLoaded', function () {
    /* 한 번 불러온 이미지는 캐시에서 바로 → complete 면 곧장 보이게 */
    document.querySelectorAll('.shot img').forEach(function (img) {
      var done = function () { img.parentNode.classList.add('is-loaded'); };
      if (img.complete && img.naturalWidth) done();
      else { img.addEventListener('load', done); img.addEventListener('error', done); }
    });

    var items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -12% 0px' });
      items.forEach(function (el) { io.observe(el); });
    } else items.forEach(function (el) { el.classList.add('in'); });

    document.querySelectorAll('.sc-b').forEach(function (sec) {
      var track = sec.querySelector('.sc-track');
      var prev = sec.querySelector('[data-sc-prev]'), next = sec.querySelector('[data-sc-next]');
      if (!track || !prev || !next) return;
      var step = function () { var c = track.querySelector('.sc-card'); return c ? c.getBoundingClientRect().width + 18 : 300; };
      var sync = function () {
        prev.disabled = track.scrollLeft < 4;
        next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
      };
      prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
      next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
      track.addEventListener('scroll', sync, { passive: true });
      window.addEventListener('resize', sync);
      sync();
    });
  });
})();

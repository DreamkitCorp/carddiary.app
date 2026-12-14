/* 앱 주요 화면 소개: 이미지 페이드인 · 스크롤 등장 (2026-12-14) */
(function () {
  document.documentElement.classList.add('js');

  /* 화면 이미지 언어 (레인 12-14): 한국어·일본어·중국어 간체·번체는 그 언어 앱 화면, 나머지는 영어 화면.
   * 한국어는 /assets/screens/x.webp·/assets/hero/x.webp, 다른 언어는 /assets/screens/<언어>/x.webp 처럼 폴더 하나 더.
   * SHOT_LANGS 에 있는 언어만 바꾼다 (캡처가 들어온 언어). data-l10n 이 붙은 img·source 의 src·srcset 을 바꾼다. */
  var SHOT_LANGS = { en: 1, ja: 1, 'zh-Hans': 1, 'zh-Hant': 1 };
  function shotLang(l) { return l === 'ko' ? 'ko' : (SHOT_LANGS[l] ? l : (SHOT_LANGS.en ? 'en' : 'ko')); }
  var RE = /\/assets\/(screens|hero)\/(?:(?:en|ja|zh-Hans|zh-Hant)\/)?/g;
  window.applyShotLang = function (lang) {
    var dir = shotLang(lang || window.SITE_LANG || 'ko');
    var to = function (v) { return v.replace(RE, function (m, kind) { return '/assets/' + kind + '/' + (dir === 'ko' ? '' : dir + '/'); }); };
    document.querySelectorAll('[data-l10n]').forEach(function (el) {
      ['srcset', 'src'].forEach(function (a) {
        var v = el.getAttribute(a);
        if (v) { var n = to(v); if (n !== v) el.setAttribute(a, n); }
      });
    });
  };
  document.addEventListener('site-lang', function (e) { window.applyShotLang(e.detail); });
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

    /* 그림 설명(alt)도 언어를 따라 바꾼다 */
    var ALT = {
      home: ['홈 화면: 월별 사진 카드', 'Home: monthly photo cards'], monthlist: ['일기 목록 화면', 'Diary list'],
      detail: ['일기 상세 화면', 'Diary detail'], photos: ['사진·비디오가 들어간 일기 편집 화면', 'Editing a diary with photos and videos'],
      otd: ['과거의 오늘 화면', 'On this day'], customize: ['글꼴 고르기 화면', 'Choosing a font'],
      widget: ['홈 화면 위젯', 'Home Screen widgets'], search: ['검색 화면', 'Search'], ipad: ['아이패드 일기 목록 화면', 'Diary list on iPad'],
      sync: ['iCloud 동기화 중인 홈 화면', 'Home screen syncing with iCloud'], 'ipad-home': ['아이패드 홈 화면', 'Home on iPad']
    };
    var setAlt = function (lang) {
      document.querySelectorAll('.shot img[data-alt]').forEach(function (img) {
        var a = ALT[img.getAttribute('data-alt')]; if (a) img.alt = a[lang === 'ko' ? 0 : 1];
      });
    };
    document.addEventListener('site-lang', function (e) { setAlt(e.detail); });
    setAlt(window.SITE_LANG || 'ko');
  });
})();

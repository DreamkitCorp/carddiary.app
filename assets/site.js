/* 공통: 언어(ko/en)·테마·앱 안 보기 (2026-12-02)
 *  ?lang=ko|en   언어 고정 (없으면 기기 언어, 한국어가 아니면 영어)
 *  ?theme=…      예전 앱이 다크 모드 설정을 붙여 보냄 — 사이트는 다크 모드가 없어 무시하고, 링크에만 그대로 이어 붙인다 (2026-12-14)
 *  ?app=1        앱 안 사파리 화면 — 머리줄(홈 링크)을 숨긴다
 * 글은 각 페이지의 window.I18N = { ko: {...}, en: {...} } 에서 data-i18n 키로 넣는다 (textContent 만).
 *
 * 여러 언어 (첫 화면, 레인 2026-12-14 '공지사항처럼'): 페이지가 window.SITE_I18N_SRC = '/assets/i18n/home-{lang}.js' 를 두면
 *   공지·FAQ 와 같은 35개 언어를 쓴다. 고르는 순서: 주소 ?nl= / ?lang= → 고른 언어(localStorage notice-lang, 공지·FAQ 와 같이 씀)
 *   → site-lang → 기기 언어. ko·en 밖의 글은 그 파일을 불러와 채우고, 없으면 영어. 아랍어·히브리어·페르시아어는 dir=rtl.
 *   머리줄 .lang-select(지구본 셀렉트박스)를 바꾸면 페이지를 다시 열지 않고 바로 바꾼다.
 */
(function () {
  var q = new URLSearchParams(location.search);
  var root = document.documentElement;
  var theme = q.get('theme');
  root.setAttribute('data-theme', 'light'); /* 다크 모드 없음 (레인 2026-12-14) */
  if (q.get('app') === '1') root.classList.add('in-app');

  var MULTI = !!window.SITE_I18N_SRC;
  /* 공지(notice/notice.js)·FAQ 와 같은 목록·규칙 (웍스 NOTICE_TARGET_LANGS) */
  var LANGS = [
    ['ko', '한국어'], ['en', 'English'], ['ja', '日本語'], ['zh-Hans', '简体中文'], ['zh-Hant', '繁體中文'],
    ['es', 'Español'], ['fr', 'Français'], ['de', 'Deutsch'], ['it', 'Italiano'], ['pt-BR', 'Português (Brasil)'],
    ['ru', 'Русский'], ['nl', 'Nederlands'], ['pl', 'Polski'], ['tr', 'Türkçe'], ['vi', 'Tiếng Việt'],
    ['th', 'ไทย'], ['id', 'Bahasa Indonesia'], ['ms', 'Bahasa Melayu'], ['hi', 'हिन्दी'], ['ar', 'العربية'],
    ['he', 'עברית'], ['fa', 'فارسی'], ['uk', 'Українська'], ['cs', 'Čeština'], ['sk', 'Slovenčina'],
    ['hu', 'Magyar'], ['ro', 'Română'], ['bg', 'Български'], ['hr', 'Hrvatski'], ['el', 'Ελληνικά'],
    ['sv', 'Svenska'], ['da', 'Dansk'], ['fi', 'Suomi'], ['nn-NO', 'Norsk'], ['ca', 'Català']
  ];
  var RTL = { ar: 1, he: 1, fa: 1 };
  function normLang(raw) {
    var v = String(raw || '').trim().replace(/_/g, '-').toLowerCase();
    if (!v) return 'en';
    if (v.indexOf('ko') === 0) return 'ko';
    if (v.indexOf('zh') === 0) return /hant|tw|hk|mo/.test(v) ? 'zh-Hant' : 'zh-Hans';
    if (v.indexOf('pt') === 0) return 'pt-BR';
    if (v === 'no' || v.indexOf('nb') === 0 || v.indexOf('nn') === 0 || v.indexOf('no-') === 0) return 'nn-NO';
    var i, base = v.split('-')[0];
    for (i = 0; i < LANGS.length; i++) if (LANGS[i][0].toLowerCase() === v) return LANGS[i][0];
    if (base === 'iw') base = 'he';
    if (base === 'in') base = 'id';
    for (i = 0; i < LANGS.length; i++) if (LANGS[i][0].toLowerCase() === base) return LANGS[i][0];
    return 'en';
  }
  function pickMulti() {
    var forced = q.get('nl') || q.get('lang');
    if (forced) return normLang(forced);
    try {
      var picked = localStorage.getItem('notice-lang'); if (picked) return normLang(picked);
      var saved = localStorage.getItem('site-lang'); if (saved === 'ko' || saved === 'en') return saved;
    } catch (e) {}
    return normLang((navigator.languages && navigator.languages[0]) || navigator.language || 'en');
  }

  function pickLang() {
    if (MULTI) return pickMulti();
    var forced = q.get('lang');
    if (forced === 'ko' || forced === 'en') return forced;
    try { var saved = localStorage.getItem('site-lang'); if (saved === 'ko' || saved === 'en') return saved; } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    return nav.toLowerCase().indexOf('ko') === 0 ? 'ko' : 'en';
  }

  var lang = pickLang();
  window.SITE_LANG = lang;

  /* ko·en 밖의 언어는 글 파일을 불러온 뒤 그린다 (못 불러오면 영어) */
  function ensure(code, done) {
    if (!MULTI || (window.I18N || {})[code]) return done();
    var sc = document.createElement('script');
    sc.src = window.SITE_I18N_SRC.replace('{lang}', code);
    sc.onload = sc.onerror = function () { done(); };
    document.head.appendChild(sc);
  }

  function apply() {
    var all = window.I18N || {};
    var dict = all[lang] || all.en || {};
    root.lang = MULTI && !all[lang] ? 'en' : lang;
    if (MULTI) root.dir = RTL[lang] && all[lang] ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-aria')];
      if (v != null) el.setAttribute('aria-label', v);
    });
    if (dict._title) document.title = dict._title;
    /* 같은 언어로 하위 페이지를 열도록 */
    document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
      var u = new URL(a.getAttribute('href'), location.href);
      u.searchParams.set('lang', lang);
      if (root.classList.contains('in-app')) u.searchParams.set('app', '1');
      if (theme) u.searchParams.set('theme', theme);
      a.href = u.pathname + u.search;
    });
    var btn = document.querySelector('.lang-btn');
    if (btn) btn.textContent = lang === 'ko' ? 'English' : '한국어';
    document.dispatchEvent(new CustomEvent('site-lang', { detail: lang }));
  }

  /* 머리줄 지구본 셀렉트박스 (공지사항·FAQ 와 같은 모양·목록) */
  function setupSelect() {
    /* 첫 화면처럼 SITE_I18N_SRC 를 둔 페이지만. FAQ 는 faq.js 가 자기 셀렉트박스를 채운다 (12-14 FAQ 언어 안 바뀜 버그) */
    if (!MULTI) return;
    var select = document.querySelector('.lang-select');
    if (!select || select.options.length) return;
    LANGS.forEach(function (l) {
      var opt = document.createElement('option');
      opt.value = l[0]; opt.textContent = l[1]; opt.lang = l[0];
      if (l[0] === lang) opt.selected = true;
      select.appendChild(opt);
    });
    function fitWidth() {
      var probe = document.createElement('span');
      var cs = getComputedStyle(select);
      probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:' + cs.font;
      probe.textContent = select.options[select.selectedIndex].textContent;
      document.body.appendChild(probe);
      var w = probe.getBoundingClientRect().width;
      document.body.removeChild(probe);
      select.style.width = Math.ceil(w + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 2) + 'px';
    }
    fitWidth();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWidth);
    select.addEventListener('change', function () {
      var code = select.value;
      try { localStorage.setItem('notice-lang', code); localStorage.setItem('site-lang', code === 'ko' ? 'ko' : 'en'); } catch (e) {}
      fitWidth();
      ensure(code, function () { lang = code; window.SITE_LANG = lang; apply(); });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.lang-btn');
    if (btn) btn.addEventListener('click', function () {
      lang = lang === 'ko' ? 'en' : 'ko';
      window.SITE_LANG = lang;
      try { localStorage.setItem('site-lang', lang); } catch (e) {}
      apply();
    });
    var y = document.querySelector('[data-year]');
    if (y) y.textContent = String(new Date().getFullYear());
    setupSelect();
    ensure(lang, apply);
  });
})();

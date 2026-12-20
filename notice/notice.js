/*
 * 카드 다이어리 공지사항 — 웍스 어드민(works.dreamkit.me/carddiary/admin)에서 게시한 공지를 읽어 보여 준다.
 * 앱 설정 '공지사항'이 이 페이지(/notice/ko/, /notice/en/)를 연다. 공지를 고치면 1분 안에 바뀐다.
 * 글은 textContent 로만 넣는다 (HTML 을 해석하지 않음). https:// 주소는 링크, **굵게**, 글머리(·)는 박스 목록으로 그린다.
 * 글마다 고유 주소 (2026-12-13): /notice/ko/?id=<공지 id> 로 열면 그 글이 펼쳐진 채 맨 위로 온다 (앱 PRO 화면 가격 안내 버튼 등).
 *   글을 펼치면 주소창도 ?id= 로 바뀐다. 글 링크 복사는 웍스 어드민에서만 (레인 2026-12-13).
 * 숨긴 공지 미리보기 (레인 2026-12-20): 레인 기기 앱이 ?pv=<확인값> 을 붙여 열면 웍스가 숨긴·예약 글도 주고(hidden: true),
 *   제목 앞에 '🔒 비공개' 표시를 단다. 확인값이 틀리면 웍스가 공개 글만 준다. pv 는 다른 언어로 옮겨도 주소에 그대로 남는다.
 * [수정 요청하기] (레인 2026-12-20): pv 가 있으면 펼친 글 아래에 버튼 → 요청을 적어 보내면 웍스(/api/public/notices/revise)가
 *   집 맥에 맡겨 한국어 원문을 고친다. 고치는 동안 4초마다 상태를 보고, 다 되면 목록을 다시 받아 그 글을 펼친 채 보여 준다. [되돌리기] 가능.
 *   확인값이 틀리면 웍스가 403 으로 막는다 (버튼은 pv 가 있을 때만 그린다).
 */
(function () {
  var API = 'https://works.dreamkit.me/api/public/carddiary/notices';
  var root = document.getElementById('notice-items');
  var lang = (document.documentElement.lang || 'en').indexOf('ko') === 0 ? 'ko' : 'en';
  /*
   * 공지 글 언어 (2026-12-13 레인 '앱 지원 언어 전체로 번역'): 화면 글자(버튼 등)는 한국어·영어 두 가지 그대로,
   * 공지 내용은 고른 언어 번역으로 받는다 (웍스가 그 언어 → English 번역 순으로 준다).
   * 오른쪽 위 셀렉트박스 (2026-12-13 레인): 번역을 준비한 모든 언어(앱 지원 35개)에서 고른다.
   *   한국어 → /notice/ko/, English → /notice/en/, 그 밖 → /notice/en/?nl=<언어> (주소 그대로 공유·앱 링크 OK)
   *   고르는 순서: 주소 ?nl= → 이 페이지에서 고른 언어(notice-lang) → [English]/English 고름(site-lang=en) → 브라우저(앱 안이면 기기) 언어
   * 목록은 웍스 shared/carddiary-notices.ts NOTICE_TARGET_LANGS 와 같게 (데이컬러 사이트 notice.js 도 같은 목록).
   */
  var LANGS = [
    ['ko', '한국어'], ['en', 'English'], ['ja', '日本語'], ['zh-Hans', '简体中文'], ['zh-Hant', '繁體中文'],
    ['es', 'Español'], ['fr', 'Français'], ['de', 'Deutsch'], ['it', 'Italiano'], ['pt-BR', 'Português (Brasil)'],
    ['ru', 'Русский'], ['nl', 'Nederlands'], ['pl', 'Polski'], ['tr', 'Türkçe'], ['vi', 'Tiếng Việt'],
    ['th', 'ไทย'], ['id', 'Bahasa Indonesia'], ['ms', 'Bahasa Melayu'], ['hi', 'हिन्दी'], ['ar', 'العربية'],
    ['he', 'עברית'], ['fa', 'فارسی'], ['uk', 'Українська'], ['cs', 'Čeština'], ['sk', 'Slovenčina'],
    ['hu', 'Magyar'], ['ro', 'Română'], ['bg', 'Български'], ['hr', 'Hrvatski'], ['el', 'Ελληνικά'],
    ['sv', 'Svenska'], ['da', 'Dansk'], ['fi', 'Suomi'], ['nn-NO', 'Norsk'], ['ca', 'Català']
  ];
  /* 기기·주소 언어 → 목록 언어 (웍스 noticeViewerLang 과 같은 규칙) */
  function normLang(raw) {
    var v = String(raw || '').trim().replace(/_/g, '-').toLowerCase();
    if (!v) return 'en';
    if (v.indexOf('ko') === 0) return 'ko';
    if (v.indexOf('zh') === 0) return /hant|tw|hk|mo/.test(v) ? 'zh-Hant' : 'zh-Hans';
    if (v.indexOf('pt') === 0) return 'pt-BR';
    if (v === 'no' || v.indexOf('nb') === 0 || v.indexOf('nn') === 0 || v.indexOf('no-') === 0) return 'nn-NO';
    var i;
    for (i = 0; i < LANGS.length; i++) if (LANGS[i][0].toLowerCase() === v) return LANGS[i][0];
    var base = v.split('-')[0];
    if (base === 'iw') return 'he';
    if (base === 'in') return 'id';
    for (i = 0; i < LANGS.length; i++) if (LANGS[i][0].toLowerCase() === base) return LANGS[i][0];
    return 'en';
  }
  var VALID = /^[A-Za-z]{2,3}([-_][A-Za-z0-9]{2,8})*$/;
  var contentLang = (function () {
    if (lang === 'ko') return 'ko';
    var forced = new URLSearchParams(location.search).get('nl');
    if (forced && VALID.test(forced)) return forced;
    try {
      var picked = localStorage.getItem('notice-lang');
      if (picked && picked !== 'ko' && VALID.test(picked)) return picked;
      if (localStorage.getItem('site-lang') === 'en') return 'en';
    } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    return /^ko/i.test(nav) ? 'en' : nav;
  })();
  var shownLang = lang === 'ko' ? 'ko' : normLang(contentLang);
  /* 지금 보는 언어를 기억 → 첫 화면·공지·FAQ 어디로 가도 같은 언어 (레인 12-14, 앱 안 화면 ?app=1 은 빼고) */
  try { if (new URLSearchParams(location.search).get('app') !== '1') { localStorage.setItem('notice-lang', shownLang); localStorage.setItem('site-lang', shownLang === 'ko' ? 'ko' : 'en'); } } catch (e) {}
  /* 맨 위 머리줄: 홈은 같은 언어로, 셀렉트박스는 고른 언어 공지 페이지로 (theme·app 등 주소 뒤 값은 그대로) */
  (function linkTop() {
    var q = new URLSearchParams(location.search);
    var home = document.querySelector('.page-top a.home');
    if (home) {
      var hq = new URLSearchParams(q);
      /* 보던 언어 그대로 첫 화면으로 (레인 12-14 '페이지끼리 언어 이어지게') */
      hq.delete('lang');
      hq.set('nl', shownLang);
      home.href = '/?' + hq.toString();
    }
    var select = document.querySelector('.page-top .lang-select');
    if (!select) return;
    LANGS.forEach(function (l) {
      var opt = document.createElement('option');
      opt.value = l[0];
      opt.textContent = l[1];
      opt.lang = l[0];
      if (l[0] === shownLang) opt.selected = true;
      select.appendChild(opt);
    });
    /* 셀렉트박스 폭 = 고른 언어 이름 폭 (가장 긴 언어 이름에 맞춰 넓어지지 않게) */
    (function fitWidth() {
      var probe = document.createElement('span');
      var cs = getComputedStyle(select);
      probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:' + cs.font;
      probe.textContent = select.options[select.selectedIndex].textContent;
      document.body.appendChild(probe);
      var w = probe.getBoundingClientRect().width;
      document.body.removeChild(probe);
      select.style.width = Math.ceil(w + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 2) + 'px';
      if (document.fonts && document.fonts.ready && !fitWidth.done) { fitWidth.done = true; document.fonts.ready.then(fitWidth); }
    })();
    select.addEventListener('change', function () {
      var code = select.value;
      var toKo = code === 'ko';
      var nq = new URLSearchParams(location.search);
      nq.delete('lang');
      nq.delete('nl');
      /* 한국어 ↔ 다른 언어로 건너가면 글 id 가 달라 ?id= 는 뺀다 (영어권 안에서는 같은 id) */
      if (toKo !== (lang === 'ko')) nq.delete('id');
      if (!toKo && code !== 'en') nq.set('nl', code);
      try {
        localStorage.setItem('notice-lang', code);
        localStorage.setItem('site-lang', toKo ? 'ko' : 'en');
      } catch (e) {}
      var s = nq.toString();
      location.href = '/notice/' + (toKo ? 'ko' : 'en') + '/' + (s ? '?' + s : '');
    });
  })();
  var TEXT = {
    ko: { empty: '아직 공지사항이 없어요.', error: '공지사항을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.', retry: '다시 불러오기' },
    en: { empty: 'No notices yet.', error: "We couldn't load the notices. Please try again in a moment.", retry: 'Try again' },
  }[lang];
  var HIDDEN_LABEL = lang === 'ko' ? '🔒 비공개' : '🔒 Hidden';
  var previewKey = new URLSearchParams(location.search).get('pv');
  var REVISE_API = 'https://works.dreamkit.me/api/public/notices/revise';
  var RT = {
    ko: {
      ask: '✏️ 수정 요청하기', placeholder: "어떻게 고칠지 적어 주세요.\n예) 1년권 줄에 '2개월 할인' 을 넣어 줘", send: '보내기', cancel: '취소',
      working: '고치는 중이에요… 보통 1~2분 걸려요.', done: '✅ 요청대로 고쳤어요.', undo: '되돌리기', again: '다시 요청하기',
      undone: '↩️ 고치기 전 글로 되돌렸어요.', failed: '고치지 못했어요.', error: '요청을 보내지 못했어요. 잠시 뒤 다시 해 주세요.', req: '요청: ',
      note: '한국어 원문을 고쳐요. 다른 언어는 웍스에서 다시 번역해 주세요.'
    },
    en: {
      ask: '✏️ Request edit', placeholder: 'Describe how to change this notice.', send: 'Send', cancel: 'Cancel',
      working: 'Editing… usually takes 1–2 minutes.', done: '✅ Edited as requested.', undo: 'Undo', again: 'Request again',
      undone: '↩️ Restored the previous text.', failed: "Couldn't edit.", error: "Couldn't send the request. Please try again.", req: 'Request: ',
      note: 'Edits the Korean original. Re-translate other languages in Works.'
    }
  }[lang];

  function reviseCall(method, payload, id) {
    var opts = { method: method, credentials: 'omit', cache: 'no-store' };
    var url = REVISE_API;
    if (method === 'GET') url += '?project=carddiary&id=' + encodeURIComponent(id) + '&pv=' + encodeURIComponent(previewKey);
    else {
      opts.headers = { 'Content-Type': 'application/json' };
      opts.body = JSON.stringify(Object.assign({ project: 'carddiary', id: id, pv: previewKey }, payload));
    }
    return fetch(url, opts).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) throw new Error(data.error || String(res.status));
        return data.revise || null;
      });
    });
  }

  /* 펼친 글 아래 [수정 요청하기] — 처음 펼칠 때 지금 상태를 한 번 받아 온다 */
  function reviseBox(id) {
    var box = el('div', 'revise');
    var timer = null;
    function btn(label, cls, onClick) {
      var b = el('button', 'revise-btn' + (cls ? ' ' + cls : ''), label);
      b.type = 'button';
      b.addEventListener('click', onClick);
      return b;
    }
    function clear() { box.innerHTML = ''; if (timer) { clearTimeout(timer); timer = null; } }
    function showAsk() {
      clear();
      box.appendChild(btn(RT.ask, '', showForm));
    }
    function showForm() {
      clear();
      var form = el('div', 'revise-form');
      var ta = el('textarea');
      ta.placeholder = RT.placeholder;
      ta.maxLength = 1000;
      form.appendChild(ta);
      var row = el('div', 'revise-row');
      var send = btn(RT.send, '', function () {
        var text = ta.value.trim();
        if (!text) { ta.focus(); return; }
        send.disabled = true;
        reviseCall('POST', { request: text }, id).then(showState, function (err) { send.disabled = false; showError(err.message || RT.error, true); });
      });
      row.appendChild(send);
      row.appendChild(btn(RT.cancel, 'ghost', showAsk));
      form.appendChild(row);
      form.appendChild(el('p', 'state', RT.note)).style.cssText = 'padding:8px 0 0;text-align:left;font-size:12px';
      box.appendChild(form);
      ta.focus();
    }
    function showError(msg, keepForm) {
      var p = el('div', 'revise-state err', msg);
      if (keepForm) { var old = box.querySelector('.revise-state.err'); if (old) old.remove(); box.appendChild(p); return; }
      clear();
      box.appendChild(p);
      var row = el('div', 'revise-row');
      row.appendChild(btn(RT.again, 'ghost', showForm));
      box.appendChild(row);
    }
    function stateLine(text, r, spin) {
      var st = el('div', 'revise-state');
      if (spin) st.appendChild(el('span', 'revise-spin'));
      st.appendChild(document.createTextNode(text));
      if (r && r.request) st.appendChild(el('span', 'req', RT.req + r.request));
      return st;
    }
    function showState(r) {
      clear();
      if (!r) { showAsk(); return; }
      if (r.status === 'pending' || r.status === 'running') {
        box.appendChild(stateLine(RT.working, r, true));
        timer = setTimeout(function () {
          reviseCall('GET', null, id).then(function (next) {
            if (next && next.status === 'done') { wantId = id; load(); return; }
            showState(next);
          }, function () { showState(r); });
        }, 4000);
        return;
      }
      var row = el('div', 'revise-row');
      if (r.status === 'done') {
        box.appendChild(stateLine(RT.done, r));
        if (r.canUndo) row.appendChild(btn(RT.undo, 'ghost', function (e) {
          e.target.disabled = true;
          reviseCall('POST', { action: 'undo' }, id).then(function () { wantId = id; load(); }, function (err) { showError(err.message || RT.error); });
        }));
      } else if (r.status === 'undone') {
        box.appendChild(stateLine(RT.undone, r));
      } else {
        var f = stateLine(RT.failed + (r.error ? ' (' + r.error + ')' : ''), r);
        f.classList.add('err');
        box.appendChild(f);
      }
      row.appendChild(btn(RT.again, '', showForm));
      box.appendChild(row);
    }
    box.load = function () {
      if (box.loaded) return;
      box.loaded = true;
      box.appendChild(stateLine('…', null, true));
      reviseCall('GET', null, id).then(showState, function () { showAsk(); });
    };
    return box;
  }
  /* 화면 글자(제목·빈 목록·오류)도 보는 언어로 (레인 12-14 '페이지끼리 언어 이어지게') — 공지 내용 번역은 웍스가 준다. 아랍어·히브리어·페르시아어는 오른쪽→왼쪽 */
  var UI_L10N = {"ja": {"title": "お知らせ", "empty": "まだお知らせはありません。", "error": "お知らせを読み込めませんでした。しばらくしてからもう一度お試しください。", "retry": "再読み込み"}, "zh-Hans": {"title": "公告", "empty": "暂无公告。", "error": "无法加载公告，请稍后再试。", "retry": "重新加载"}, "zh-Hant": {"title": "公告", "empty": "目前沒有公告。", "error": "無法載入公告，請稍後再試。", "retry": "重新載入"}, "es": {"title": "Avisos", "empty": "Aún no hay avisos.", "error": "No pudimos cargar los avisos. Inténtalo de nuevo en un momento.", "retry": "Reintentar"}, "fr": {"title": "Annonces", "empty": "Aucune annonce pour le moment.", "error": "Impossible de charger les annonces. Veuillez réessayer dans un instant.", "retry": "Réessayer"}, "de": {"title": "Mitteilungen", "empty": "Noch keine Mitteilungen.", "error": "Die Mitteilungen konnten nicht geladen werden. Versuch es gleich noch einmal.", "retry": "Erneut versuchen"}, "it": {"title": "Avvisi", "empty": "Ancora nessun avviso.", "error": "Impossibile caricare gli avvisi. Riprova tra un momento.", "retry": "Riprova"}, "pt-BR": {"title": "Avisos", "empty": "Ainda não há avisos.", "error": "Não foi possível carregar os avisos. Tente novamente em instantes.", "retry": "Tentar novamente"}, "ru": {"title": "Объявления", "empty": "Объявлений пока нет.", "error": "Не удалось загрузить объявления. Попробуйте ещё раз чуть позже.", "retry": "Повторить"}, "nl": {"title": "Mededelingen", "empty": "Nog geen mededelingen.", "error": "De mededelingen konden niet worden geladen. Probeer het zo opnieuw.", "retry": "Opnieuw proberen"}, "pl": {"title": "Ogłoszenia", "empty": "Brak ogłoszeń.", "error": "Nie udało się wczytać ogłoszeń. Spróbuj ponownie za chwilę.", "retry": "Spróbuj ponownie"}, "tr": {"title": "Duyurular", "empty": "Henüz duyuru yok.", "error": "Duyurular yüklenemedi. Birazdan tekrar dene.", "retry": "Tekrar dene"}, "vi": {"title": "Thông báo", "empty": "Chưa có thông báo nào.", "error": "Không tải được thông báo. Vui lòng thử lại sau.", "retry": "Thử lại"}, "th": {"title": "ประกาศ", "empty": "ยังไม่มีประกาศ", "error": "โหลดประกาศไม่ได้ โปรดลองอีกครั้งในอีกสักครู่", "retry": "ลองอีกครั้ง"}, "id": {"title": "Pengumuman", "empty": "Belum ada pengumuman.", "error": "Pengumuman tidak dapat dimuat. Coba lagi sebentar lagi.", "retry": "Coba lagi"}, "ms": {"title": "Notis", "empty": "Belum ada notis.", "error": "Notis tidak dapat dimuatkan. Cuba lagi sebentar nanti.", "retry": "Cuba lagi"}, "hi": {"title": "सूचनाएँ", "empty": "अभी कोई सूचना नहीं है।", "error": "सूचनाएँ लोड नहीं हो सकीं। थोड़ी देर बाद फिर कोशिश करें।", "retry": "फिर से कोशिश करें"}, "ar": {"title": "الإعلانات", "empty": "لا توجد إعلانات بعد.", "error": "تعذّر تحميل الإعلانات. حاول مرة أخرى بعد قليل.", "retry": "إعادة المحاولة"}, "he": {"title": "הודעות", "empty": "אין עדיין הודעות.", "error": "לא הצלחנו לטעון את ההודעות. נסו שוב בעוד רגע.", "retry": "נסו שוב"}, "fa": {"title": "اطلاعیه‌ها", "empty": "هنوز اطلاعیه‌ای نیست.", "error": "بارگیری اطلاعیه‌ها ممکن نشد. کمی بعد دوباره امتحان کنید.", "retry": "تلاش دوباره"}, "uk": {"title": "Оголошення", "empty": "Оголошень поки немає.", "error": "Не вдалося завантажити оголошення. Спробуйте ще раз трохи згодом.", "retry": "Повторити"}, "cs": {"title": "Oznámení", "empty": "Zatím žádná oznámení.", "error": "Oznámení se nepodařilo načíst. Zkuste to za chvíli znovu.", "retry": "Zkusit znovu"}, "sk": {"title": "Oznámenia", "empty": "Zatiaľ žiadne oznámenia.", "error": "Oznámenia sa nepodarilo načítať. Skúste to o chvíľu znova.", "retry": "Skúsiť znova"}, "hu": {"title": "Közlemények", "empty": "Még nincs közlemény.", "error": "Nem sikerült betölteni a közleményeket. Próbáld újra egy kis idő múlva.", "retry": "Újra"}, "ro": {"title": "Anunțuri", "empty": "Încă nu există anunțuri.", "error": "Nu am putut încărca anunțurile. Încearcă din nou peste câteva momente.", "retry": "Reîncearcă"}, "bg": {"title": "Съобщения", "empty": "Все още няма съобщения.", "error": "Съобщенията не можаха да се заредят. Опитайте отново след малко.", "retry": "Опитай пак"}, "hr": {"title": "Obavijesti", "empty": "Još nema obavijesti.", "error": "Obavijesti se nisu mogle učitati. Pokušajte ponovno za trenutak.", "retry": "Pokušaj ponovno"}, "el": {"title": "Ανακοινώσεις", "empty": "Δεν υπάρχουν ακόμη ανακοινώσεις.", "error": "Δεν ήταν δυνατή η φόρτωση των ανακοινώσεων. Δοκίμασε ξανά σε λίγο.", "retry": "Δοκίμασε ξανά"}, "sv": {"title": "Meddelanden", "empty": "Inga meddelanden än.", "error": "Det gick inte att läsa in meddelandena. Försök igen om en stund.", "retry": "Försök igen"}, "da": {"title": "Meddelelser", "empty": "Ingen meddelelser endnu.", "error": "Meddelelserne kunne ikke indlæses. Prøv igen om lidt.", "retry": "Prøv igen"}, "fi": {"title": "Tiedotteet", "empty": "Ei vielä tiedotteita.", "error": "Tiedotteita ei voitu ladata. Yritä hetken päästä uudelleen.", "retry": "Yritä uudelleen"}, "nn-NO": {"title": "Kunngjøringer", "empty": "Ingen kunngjøringer ennå.", "error": "Kunngjøringene kunne ikke lastes inn. Prøv igjen om litt.", "retry": "Prøv igjen"}, "ca": {"title": "Avisos", "empty": "Encara no hi ha avisos.", "error": "No hem pogut carregar els avisos. Torna-ho a provar d'aquí a una estona.", "retry": "Torna-ho a provar"}};
  (function localizeUi() {
    var u = lang === 'ko' ? null : UI_L10N[shownLang];
    if (!u) return;
    TEXT = { empty: u.empty, error: u.error, retry: u.retry };
    document.documentElement.lang = shownLang;
    if (shownLang === 'ar' || shownLang === 'he' || shownLang === 'fa') document.documentElement.dir = 'rtl';
    var h1 = document.querySelector('h1.top_title');
    if (h1) h1.textContent = u.title;
    document.title = 'Card Diary - ' + u.title;
  })();

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  /* 한 줄 안의 https:// 주소를 <a> 로, 나머지는 글자 그대로 */
  function appendLinked(parent, line) {
    var re = /https?:\/\/[^\s<>"']+/g;
    var last = 0;
    var m;
    while ((m = re.exec(line))) {
      if (m.index > last) parent.appendChild(document.createTextNode(line.slice(last, m.index)));
      var url = m[0].replace(/[.,)]+$/, '');
      var a = el('a', null, url);
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      parent.appendChild(a);
      last = m.index + url.length;
    }
    if (last < line.length) parent.appendChild(document.createTextNode(line.slice(last)));
  }

  function dateLabel(iso) {
    return iso ? iso.replace(/-/g, '.') : '';
  }

  /* **굵게** 와 https:// 링크를 함께 처리 */
  function appendRich(parent, text) {
    var parts = text.split(/\*\*(.+?)\*\*/g);
    parts.forEach(function (part, i) {
      if (!part) return;
      if (i % 2 === 1) {
        var b = el('strong');
        appendLinked(b, part);
        parent.appendChild(b);
      } else {
        appendLinked(parent, part);
      }
    });
  }

  var BULLET = /^\s*[·•\-‧∙]\s+/;

  /* 글머리 줄: '1개월: 900원 → 2,900원' 처럼 앞 이름은 굵게, 화살표 뒤 새 값은 강조 */
  function appendBullet(li, text) {
    if (text.indexOf('**') >= 0) { appendRich(li, text); return; }
    var label = text.match(/^([^:：]{1,14})[:：]\s+(.*)$/);
    if (label) {
      li.appendChild(el('strong', 'label', label[1]));
      li.appendChild(document.createTextNode(' '));
      text = label[2];
    }
    var arrow = text.match(/^(.*?)\s*(→|->)\s*([^()（]+)(.*)$/);
    if (arrow) {
      li.appendChild(el('span', 'old', arrow[1]));
      li.appendChild(el('span', 'arrow', ' → '));
      li.appendChild(el('strong', 'new', arrow[3].trim()));
      if (arrow[4]) li.appendChild(el('span', 'note', ' ' + arrow[4].trim()));
      return;
    }
    appendRich(li, text);
  }

  /*
   * 본문 글을 읽기 좋게: 빈 줄로 문단을 나누고,
   * 글머리(·, -, •) 줄 바로 위의 한 줄은 소제목으로 보고 소제목+글머리를 박스로 묶는다.
   * 글은 계속 textContent 로만 넣는다.
   */
  function renderBody(text) {
    var body = el('div', 'body');
    var lines = text.replace(/\r/g, '').split('\n');
    var i = 0;
    var para = null;
    function closePara() { para = null; }
    while (i < lines.length) {
      var line = lines[i];
      var trimmed = line.trim();
      if (!trimmed) { closePara(); i++; continue; }
      var next = lines[i + 1] || '';
      var isBullet = BULLET.test(line);
      var startsSection = !isBullet && BULLET.test(next) && trimmed.length <= 40;
      if (isBullet || startsSection) {
        closePara();
        var box = el('section', 'box');
        if (startsSection) {
          var h = el('h3', 'box-title');
          appendRich(h, trimmed.replace(/^\*\*(.*)\*\*$/, '$1'));
          box.appendChild(h);
          i++;
        }
        var ul = el('ul', 'bullets');
        while (i < lines.length && BULLET.test(lines[i])) {
          var li = el('li');
          appendBullet(li, lines[i].replace(BULLET, ''));
          ul.appendChild(li);
          i++;
        }
        box.appendChild(ul);
        body.appendChild(box);
        continue;
      }
      if (!para) {
        para = el('p');
        body.appendChild(para);
      } else {
        para.appendChild(document.createElement('br'));
      }
      appendRich(para, trimmed);
      i++;
    }
    return body;
  }

  /* 주소의 ?id= (글 하나 바로 열기) */
  var wantId = new URLSearchParams(location.search).get('id');

  /* 지금 주소에서 id 만 바꾼 주소 (theme·app 등은 그대로) */
  function urlWithId(id) {
    var q = new URLSearchParams(location.search);
    if (id) q.set('id', id); else q.delete('id');
    var s = q.toString();
    return location.pathname + (s ? '?' + s : '');
  }

  function render(notices) {
    root.innerHTML = '';
    if (!notices.length) {
      root.appendChild(el('p', 'state', TEXT.empty));
      return;
    }
    var target = null;
    notices.forEach(function (n, i) {
      var item = el('div', 'item');
      if (n.id) item.id = 'notice-' + n.id;
      var details = el('details');
      var summary = el('summary');
      var subject = el('div', 'subject');
      if (n.hidden) subject.appendChild(el('span', 'hidden-badge', HIDDEN_LABEL));
      subject.appendChild(document.createTextNode(n.title));
      summary.appendChild(subject);
      summary.appendChild(el('div', 'date', dateLabel(n.date)));
      details.appendChild(summary);
      if (n.body) {
        var body = renderBody(n.body);
        details.appendChild(body);
      }
      if (previewKey && n.id) {
        var revise = reviseBox(n.id);
        details.appendChild(revise);
        details.addEventListener('toggle', function () { if (details.open) revise.load(); });
      }
      if (n.id) {
        details.addEventListener('toggle', function () {
          var cur = new URLSearchParams(location.search).get('id');
          if (details.open) history.replaceState(null, '', urlWithId(n.id));
          else if (cur === n.id) history.replaceState(null, '', urlWithId(null));
        });
      }
      if (wantId && n.id === wantId) {
        details.open = true;
        item.classList.add('target');
        target = item;
      }
      item.appendChild(details);
      root.appendChild(item);
    });
    if (target) {
      /* 머리줄 아래로 맞춰 그 글이 맨 위에 오게 */
      requestAnimationFrame(function () {
        target.scrollIntoView({ block: 'start' });
        setTimeout(function () { target.classList.remove('target'); }, 2400);
      });
    }
  }

  function load() {
    root.setAttribute('aria-busy', 'true');
    root.innerHTML = '';
    root.appendChild(el('p', 'state loading', '…'));
    var query = '?lang=' + encodeURIComponent(contentLang) + (previewKey ? '&pv=' + encodeURIComponent(previewKey) : '');
    fetch(API + query, { credentials: 'omit', cache: previewKey ? 'no-store' : 'default' })
      .then(function (res) {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then(function (data) {
        render(Array.isArray(data.notices) ? data.notices : []);
      })
      .catch(function () {
        root.innerHTML = '';
        var p = el('p', 'state', TEXT.error + ' ');
        var again = el('button', 'retry', TEXT.retry);
        again.type = 'button';
        again.addEventListener('click', load);
        p.appendChild(again);
        root.appendChild(p);
      })
      .then(function () {
        root.removeAttribute('aria-busy');
      });
  }

  load();
})();

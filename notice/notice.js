/*
 * 카드 다이어리 공지사항 — 웍스 어드민(works.dreamkit.me/carddiary/admin)에서 게시한 공지를 읽어 보여 준다.
 * 앱 설정 '공지사항'이 이 페이지(/notice/ko/, /notice/en/)를 연다. 공지를 고치면 1분 안에 바뀐다.
 * 글은 textContent 로만 넣는다 (HTML 을 해석하지 않음). https:// 주소는 링크, **굵게**, 글머리(·)는 박스 목록으로 그린다.
 * 글마다 고유 주소 (2026-12-13): /notice/ko/?id=<공지 id> 로 열면 그 글이 펼쳐진 채 맨 위로 온다 (앱 PRO 화면 가격 안내 버튼 등).
 *   글을 펼치면 주소창도 ?id= 로 바뀌고, 펼친 글 아래 '링크 복사' 로 그 글 주소를 복사한다.
 */
(function () {
  var API = 'https://works.dreamkit.me/api/public/carddiary/notices';
  var root = document.getElementById('notice-items');
  var lang = (document.documentElement.lang || 'en').indexOf('ko') === 0 ? 'ko' : 'en';
  /*
   * 공지 글 언어 (2026-12-13 레인 '앱 지원 언어 전체로 번역'): 화면 글자(버튼 등)는 한국어·영어 두 가지 그대로,
   * 공지 내용은 기기 언어 번역으로 받는다 (웍스가 그 언어 → English 번역 순으로 준다).
   *   ?nl=ja 처럼 앱이 언어를 알려 주면 그것, 아니면 영어 페이지에서는 브라우저(앱 안 화면이면 기기) 언어.
   *   영어 페이지에서 [English] 를 직접 눌러 왔으면(site-lang=en) 영어 그대로.
   */
  var contentLang = (function () {
    if (lang === 'ko') return 'ko';
    var forced = new URLSearchParams(location.search).get('nl');
    if (forced && /^[A-Za-z]{2,3}([-_][A-Za-z0-9]{2,8})*$/.test(forced)) return forced;
    try { if (localStorage.getItem('site-lang') === 'en') return 'en'; } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    return /^ko/i.test(nav) ? 'en' : nav;
  })();
  /* 맨 위 머리줄: 홈은 같은 언어로, 언어 버튼은 반대 언어 공지 페이지로 (theme·app 등 주소 뒤 값은 그대로) */
  (function linkTop() {
    var q = new URLSearchParams(location.search);
    var home = document.querySelector('.page-top a.home');
    if (home) {
      var hq = new URLSearchParams(q);
      hq.set('lang', lang);
      home.href = '/?' + hq.toString();
    }
    var btn = document.querySelector('.page-top .lang-btn');
    if (btn) {
      var other = lang === 'ko' ? 'en' : 'ko';
      q.delete('lang');
      var s = q.toString();
      btn.href = '/notice/' + other + '/' + (s ? '?' + s : '');
      btn.addEventListener('click', function () {
        try { localStorage.setItem('site-lang', other); } catch (e) {}
      });
    }
  })();
  var TEXT = {
    ko: { empty: '아직 공지사항이 없어요.', error: '공지사항을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.', retry: '다시 불러오기', copy: '링크 복사', copied: '링크를 복사했어요' },
    en: { empty: 'No notices yet.', error: "We couldn't load the notices. Please try again in a moment.", retry: 'Try again', copy: 'Copy link', copied: 'Link copied' },
  }[lang];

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

  /* 공유용 주소: 앱 전용 값(theme·app)은 빼고 id 만 */
  function shareUrl(id) {
    return location.origin + location.pathname + '?id=' + encodeURIComponent(id);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var t = document.createElement('textarea');
      t.value = text;
      t.setAttribute('readonly', '');
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(t);
    });
  }

  function linkButton(id) {
    var btn = el('button', 'copy-link', TEXT.copy);
    btn.type = 'button';
    btn.addEventListener('click', function () {
      copyText(shareUrl(id)).then(function () {
        btn.textContent = TEXT.copied;
        btn.classList.add('done');
        setTimeout(function () { btn.textContent = TEXT.copy; btn.classList.remove('done'); }, 1800);
      }, function () {});
    });
    return btn;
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
      summary.appendChild(el('div', 'subject', n.title));
      summary.appendChild(el('div', 'date', dateLabel(n.date)));
      details.appendChild(summary);
      if (n.body) {
        var body = renderBody(n.body);
        if (n.id) body.appendChild(linkButton(n.id));
        details.appendChild(body);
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
    fetch(API + '?lang=' + encodeURIComponent(contentLang), { credentials: 'omit' })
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

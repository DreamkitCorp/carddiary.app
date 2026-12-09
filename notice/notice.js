/*
 * 카드 다이어리 공지사항 — 웍스 어드민(works.dreamkit.me/carddiary/admin)에서 게시한 공지를 읽어 보여 준다.
 * 앱 설정 '공지사항'이 이 페이지(/notice/ko/, /notice/en/)를 연다. 공지를 고치면 1분 안에 바뀐다.
 * 글은 textContent 로만 넣는다 (HTML 을 해석하지 않음). https:// 주소만 링크로 바꾼다.
 */
(function () {
  var API = 'https://works.dreamkit.me/api/public/carddiary/notices';
  var root = document.getElementById('notice-items');
  var lang = (document.documentElement.lang || 'en').indexOf('ko') === 0 ? 'ko' : 'en';
  var TEXT = {
    ko: { empty: '아직 공지사항이 없어요.', error: '공지사항을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.', retry: '다시 불러오기' },
    en: { empty: 'No notices yet.', error: "We couldn't load the notices. Please try again in a moment.", retry: 'Try again' },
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

  /*
   * 본문 꾸미기 (2026-12-09, 레인 요청 '볼드·박스·불릿이 예쁘게'). 글은 여전히 textContent 로만 넣는다.
   * - 빈 줄 = 문단 나눔
   * - '· ', '• ', '- ' 로 시작하는 줄 = 불릿
   * - 불릿 바로 위의 짧은 줄(제목) = 박스 제목, 그 아래 불릿까지 한 박스로
   * - **굵게** = 굵은 글씨, '900원 → 2,900원' 처럼 화살표 뒤는 굵게
   */
  var BULLET = /^\s*(?:·|•|-|\*)\s+/;

  function appendRich(parent, line) {
    var parts = line.split(/\*\*(.+?)\*\*/);
    parts.forEach(function (part, i) {
      if (!part) return;
      if (i % 2 === 1) {
        var b = el('strong');
        appendLinked(b, part);
        parent.appendChild(b);
        return;
      }
      var arrow = part.indexOf('→');
      if (arrow >= 0) {
        appendLinked(parent, part.slice(0, arrow));
        parent.appendChild(el('span', 'arrow', '→'));
        var tail = part.slice(arrow + 1);
        var m = tail.match(/^(\s*[^(（]+?)(\s*[(（].*)?$/);
        var strong = el('strong', 'after');
        appendLinked(strong, m ? m[1] : tail);
        parent.appendChild(strong);
        if (m && m[2]) appendLinked(parent, m[2]);
        return;
      }
      appendLinked(parent, part);
    });
  }

  function isHeading(line, next) {
    var t = line.trim();
    return !!next && BULLET.test(next) && !BULLET.test(t) && t.length <= 60 && !/[.!?。！？다요]$/.test(t);
  }

  function formatBody(text) {
    var body = el('div', 'body rich');
    var blocks = text.replace(/\r/g, '').split(/\n\s*\n/);
    blocks.forEach(function (block) {
      var lines = block.split('\n').filter(function (l) { return l.trim() !== ''; });
      var i = 0;
      var para = null;
      while (i < lines.length) {
        var line = lines[i];
        if (isHeading(line, lines[i + 1]) || BULLET.test(line)) {
          para = null;
          var box = el('div', 'box');
          if (!BULLET.test(line)) {
            var h = el('div', 'box-title');
            appendRich(h, line.trim());
            box.appendChild(h);
            i++;
          }
          var ul = el('ul');
          while (i < lines.length && BULLET.test(lines[i])) {
            var li = el('li');
            appendRich(li, lines[i].replace(BULLET, ''));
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
        appendRich(para, line);
        i++;
      }
    });
    return body;
  }

  (function addStyle() {
    var css = [
      '.body.rich { color: var(--text); font-size: 15px; line-height: 1.75; margin: -4px 0 26px 20px; word-break: keep-all; }',
      '.body.rich p { margin: 0 0 14px; }',
      '.body.rich strong { font-weight: 700; color: var(--text); }',
      '.body.rich .box { background: var(--box, #f6f6f8); border-radius: 14px; padding: 14px 16px 12px; margin: 0 0 14px; }',
      '.body.rich .box-title { font-weight: 700; font-size: 15px; margin-bottom: 6px; color: var(--text); }',
      '.body.rich ul { list-style: none; margin: 0; padding: 0; }',
      '.body.rich li { position: relative; padding-left: 14px; margin: 3px 0; }',
      '.body.rich li::before { content: ""; position: absolute; left: 2px; top: .72em; width: 5px; height: 5px; border-radius: 50%; background: var(--link); }',
      '.body.rich .arrow { color: var(--sub); margin: 0 4px; }',
      '.body.rich .after { color: var(--link); }',
      ':root[data-theme="dark"] .body.rich { --box: #161618; }',
      '@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) .body.rich { --box: #161618; } }'
    ].join('\n');
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
  })();

  function dateLabel(iso) {
    return iso ? iso.replace(/-/g, '.') : '';
  }

  function render(notices) {
    root.innerHTML = '';
    if (!notices.length) {
      root.appendChild(el('p', 'state', TEXT.empty));
      return;
    }
    notices.forEach(function (n, i) {
      var item = el('div', 'item');
      var details = el('details');
      var summary = el('summary');
      summary.appendChild(el('div', 'subject', n.title));
      summary.appendChild(el('div', 'date', dateLabel(n.date)));
      details.appendChild(summary);
      if (n.body) details.appendChild(formatBody(n.body));
      item.appendChild(details);
      root.appendChild(item);
    });
  }

  function load() {
    root.setAttribute('aria-busy', 'true');
    root.innerHTML = '';
    root.appendChild(el('p', 'state loading', '…'));
    fetch(API + '?lang=' + lang, { credentials: 'omit' })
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

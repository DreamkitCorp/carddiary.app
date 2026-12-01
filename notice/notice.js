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
      if (i < 3) details.open = true; // 최근 3개는 펼쳐서
      var summary = el('summary');
      summary.appendChild(el('div', 'subject', n.title));
      summary.appendChild(el('div', 'date', dateLabel(n.date)));
      details.appendChild(summary);
      if (n.body) {
        var body = el('div', 'body');
        n.body.split('\n').forEach(function (line, idx) {
          if (idx > 0) body.appendChild(document.createElement('br'));
          appendLinked(body, line);
        });
        details.appendChild(body);
      }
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

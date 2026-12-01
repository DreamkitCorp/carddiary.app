import { createStore, toJpeg } from './store.js';
import { CONFIG } from './config.js';

// ---------- 문구 ----------
const KO = navigator.language?.toLowerCase().startsWith('ko') ?? true;
const T = KO ? {
  tagline: '아이폰 카드 다이어리에 쓴 일기를\n웹에서 그대로 보고, 새로 쓸 수 있어요.',
  signinHint: '카드 다이어리 앱과 같은 Apple 계정으로 로그인해 주세요.',
  privacy: '일기는 내 iCloud 에서 바로 열려요. 카드 다이어리 서버에는 저장되지 않아요. 웹에서 넣은 사진은 우리 중계 서버를 잠깐 지나 iCloud 로 가고, 남지 않아요.',
  needSync: '아이폰 앱의 설정 → iCloud 동기화가 켜져 있어야 보여요.',
  loading: '일기를 불러오는 중이에요', loaded: (n) => `${n}개 불러옴`,
  write: '일기 쓰기', search: '검색', signOut: '로그아웃', back: '뒤로',
  emptyYear: '이 해에는 아직 일기가 없어요.', emptyMonth: '이 달에는 아직 일기가 없어요.',
  writeFirst: '첫 일기 쓰기',
  untitled: '제목 없음',
  searchPh: '제목, 내용, 태그로 찾기', noResult: '찾는 일기가 없어요.',
  cancel: '취소', save: '저장', saving: '저장하는 중…', uploading: (a, b) => `사진 준비 중 ${a}/${b}`,
  titlePh: '제목', bodyPh: '오늘 하루는 어땠나요?', addPhoto: '사진 추가', cover: '대표',
  feeling: '오늘의 기분', favorite: '즐겨찾기', date: '날짜', removePhoto: '사진 빼기',
  webNote: '웹에서 쓴 일기는 아이폰 앱에서 기본 글꼴로 보여요. 웹에서는 새 일기만 쓸 수 있어요.',
  webNoteNoPhoto: '웹에서는 글과 기분만 쓸 수 있어요. 사진은 아이폰 앱에서 일기를 열어 넣어 주세요. 웹에서 쓴 일기는 앱에서 기본 글꼴로 보여요.',
  saved: '저장했어요. 아이폰 앱에도 곧 나타나요.', saveFail: '저장하지 못했어요. 잠시 뒤 다시 시도해 주세요.',
  emptyDraft: '제목이나 내용을 써 주세요.', tooMany: (n) => `사진은 ${n}장까지 넣을 수 있어요.`,
  photoFail: '이 사진은 열 수 없었어요. JPG·PNG 로 바꿔 다시 넣어 주세요.',
  leave: '쓰던 일기가 사라져요. 나갈까요?',
  noZoneTitle: 'iCloud 에 일기가 아직 없어요',
  noZoneBody: '아이폰 카드 다이어리에서 설정 → iCloud 동기화를 켜고, 동기화가 끝난 뒤 다시 열어 주세요.',
  errTitle: '일기를 불러오지 못했어요', errBody: '인터넷 연결을 확인하고 다시 시도해 주세요.', retry: '다시 시도',
  noTokenTitle: '준비 중이에요', noTokenBody: '웹 연결 설정이 아직 끝나지 않았어요. 미리보기는 아래에서 볼 수 있어요.', demo: '미리보기 보기',
  demoBadge: '미리보기 — 예시 일기예요', testBadge: '시험용 iCloud 공간',
  videoOnly: '동영상은 아이폰 앱에서 볼 수 있어요.', photoOf: (a, b) => `${b}장 중 ${a}번째 사진`,
  prev: '이전 일기', next: '다음 일기', close: '닫기',
  count: (n) => `일기 ${n}개`,
} : {
  tagline: 'Read the diaries you wrote in Card Diary on iPhone,\nand write new ones, right on the web.',
  signinHint: 'Sign in with the same Apple Account you use in the app.',
  privacy: 'Your diaries open straight from your iCloud. Nothing is stored on Card Diary servers. Photos you add on the web pass through our relay on their way to iCloud and are not kept.',
  needSync: 'iCloud sync must be on in the iPhone app (Settings → iCloud).',
  loading: 'Loading your diaries', loaded: (n) => `${n} loaded`,
  write: 'Write', search: 'Search', signOut: 'Sign out', back: 'Back',
  emptyYear: 'No diaries in this year yet.', emptyMonth: 'No diaries in this month yet.', writeFirst: 'Write your first diary',
  untitled: 'Untitled', searchPh: 'Search titles, text and tags', noResult: 'No diaries found.',
  cancel: 'Cancel', save: 'Save', saving: 'Saving…', uploading: (a, b) => `Preparing photos ${a}/${b}`,
  titlePh: 'Title', bodyPh: 'How was your day?', addPhoto: 'Add photos', cover: 'Cover',
  feeling: 'Mood', favorite: 'Favorite', date: 'Date', removePhoto: 'Remove photo',
  webNote: 'Diaries written on the web use the default font in the app. You can only add new diaries on the web.',
  webNoteNoPhoto: 'On the web you can write text and pick a mood. Add photos from the iPhone app. Web diaries use the default font in the app.',
  saved: 'Saved. It will appear in the iPhone app shortly.', saveFail: 'Couldn’t save. Please try again in a moment.',
  emptyDraft: 'Write a title or some text.', tooMany: (n) => `You can add up to ${n} photos.`,
  photoFail: 'Couldn’t open this photo. Try a JPG or PNG.', leave: 'Your draft will be lost. Leave?',
  noZoneTitle: 'No diaries in iCloud yet', noZoneBody: 'Turn on iCloud sync in Card Diary on your iPhone (Settings → iCloud), then come back.',
  errTitle: 'Couldn’t load your diaries', errBody: 'Check your connection and try again.', retry: 'Try again',
  noTokenTitle: 'Coming soon', noTokenBody: 'The web connection isn’t set up yet. You can try the preview below.', demo: 'Open preview',
  demoBadge: 'Preview — sample diaries', testBadge: 'iCloud test space',
  videoOnly: 'Videos can be played in the iPhone app.', photoOf: (a, b) => `Photo ${a} of ${b}`,
  prev: 'Previous diary', next: 'Next diary', close: 'Close', count: (n) => `${n} diaries`,
};

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const MONTHS_LONG = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
// 앱 EmojiIcon.swift 의 아이콘 글꼴(icomoon) 코드
const EMOJI = {
  emoji_smile: '', emoji_smile_closed_eyes: '', emoji_love: '', emoji_winking: '',
  emoji_opps: '', emoji_sleep: '', emoji_sad: '', emoji_angry: '',
  emoji_cry: '', emoji_surprise: '', emoji_annul: '',
};
const HEART = '';

// ---------- 작은 도우미 ----------
const $ = (sel, el = document) => el.querySelector(sel);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICON = {
  back: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M20 12H4m0 0 6-6m-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m15.5 15.5 5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  pencil: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M14.5 6.5l3 3" stroke="currentColor" stroke-width="1.6"/></svg>',
  chevL: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m14.5 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chevR: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m9.5 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  plus: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  pin: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11Z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.2" fill="currentColor"/></svg>',
  quote: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M10 7H6.5A2.5 2.5 0 0 0 4 9.5V13h4.5v4H5M20 7h-3.5A2.5 2.5 0 0 0 14 9.5V13h4.5v4H15" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
};

// 일기를 쓴 곳의 시간대로 날짜를 계산한다(앱과 같게).
function parts(d, tz) {
  try {
    const p = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short' }).formatToParts(d);
    const g = (t) => p.find((x) => x.type === t)?.value;
    return { y: +g('year'), m: +g('month'), d: +g('day'), w: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday')) };
  } catch {
    return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate(), w: d.getDay() };
  }
}
const daysIn = (y, m) => new Date(y, m, 0).getDate();
const dayClass = (w) => (w === 0 ? 'sun' : w === 6 ? 'sat' : '');

// ---------- 상태 ----------
const store = createStore();
const state = {
  diaries: [], months: new Map(), byMonth: new Map(), loaded: false,
  year: new Date().getFullYear(), draft: null, toastTimer: 0,
};
const app = $('#app');

function index() {
  state.diaries.sort((a, b) => b.createDate - a.createDate);
  state.byMonth = new Map();
  for (const d of state.diaries) {
    d._p = parts(d.createDate, d.timeZone);
    const key = `${d._p.y}-${d._p.m}`;
    if (!state.byMonth.has(key)) state.byMonth.set(key, []);
    state.byMonth.get(key).push(d);
  }
}

function toast(msg) {
  let el = $('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

function badge() {
  if (store.kind === 'demo') return `<div class="env-badge">${T.demoBadge}</div>`;
  if (CONFIG.environment === 'development') return `<div class="env-badge">${T.testBadge}</div>`;
  return '';
}

// ---------- 화면: 로그인·안내 ----------
function viewWelcome({ title, body, actions = '', signIn = false }) {
  app.innerHTML = `
    <main class="welcome">
      <div class="welcome-card">
        <img class="logo" src="../img/favicons/favicon-180.png" alt="" onerror="this.remove()">
        <p class="brand">Card Diary</p>
        <h1>${esc(title)}</h1>
        <p class="lead">${esc(body).replace(/\n/g, '<br>')}</p>
        ${signIn ? `<div id="apple-sign-in-button" class="apple-btn"></div><p class="hint">${T.signinHint}</p>` : ''}
        ${actions}
        <ul class="facts">
          <li>${T.privacy}</li>
          <li>${T.needSync}</li>
        </ul>
      </div>
    </main>`;
}

// ---------- 화면: 홈(월 카드) ----------
function topBar({ title = '', back = false, right = '' } = {}) {
  return `
    <header class="topbar">
      <div class="tb-left">${back ? `<a class="icon-btn" href="${back}" aria-label="${T.back}">${ICON.back}</a>` : '<span class="wordmark">Card Diary</span>'}</div>
      <div class="tb-title">${title}</div>
      <div class="tb-right">${right}</div>
    </header>`;
}

function homeRight() {
  return `<a class="icon-btn" href="#/search" aria-label="${T.search}">${ICON.search}</a>
    <button class="text-btn" data-act="signout">${T.signOut}</button>`;
}

function fab() {
  if (!CONFIG.writeEnabled) return '';
  return `<a class="fab" href="#/new" aria-label="${T.write}">${ICON.pencil}<span>${T.write}</span></a>`;
}

function viewHome() {
  const now = new Date();
  const years = new Set(state.diaries.map((d) => d._p.y));
  years.add(now.getFullYear());
  const ys = [...years].sort((a, b) => a - b);
  if (!years.has(state.year)) state.year = ys[ys.length - 1];
  const y = state.year;
  const lastMonth = y === now.getFullYear() ? now.getMonth() + 1 : 12;
  const cards = [];
  for (let m = lastMonth; m >= 1; m--) {
    const list = state.byMonth.get(`${y}-${m}`) || [];
    if (y !== now.getFullYear() && !list.length) continue;
    const month = state.months.get(`${y}-${m}`);
    const written = new Set(list.map((d) => d._p.d)).size;
    const total = daysIn(y, m);
    const coverPhoto = month?.coverURL || list.find((d) => d.cover)?.cover?.url;
    const bg = coverPhoto ? `background-image:url('${coverPhoto}')` : `background-color:${esc(month?.coverColor || '#D3D2D3')}`;
    cards.push(`
      <a class="month-card ${coverPhoto ? 'has-photo' : ''}" href="#/m/${y}-${m}" style="${bg}" aria-label="${y}. ${m}. ${T.count(list.length)}">
        <span class="mc-num">${m}</span><span class="mc-mon">${MONTHS[m - 1]}</span>
        <span class="mc-count"><b>${written}</b> / ${total}</span>
        <span class="mc-bar"><i style="width:${Math.round((written / total) * 100)}%"></i></span>
      </a>`);
  }
  const i = ys.indexOf(y);
  const yearNav = `
    <div class="year-nav">
      <button class="icon-btn" data-year="${ys[i - 1] ?? ''}" ${i > 0 ? '' : 'disabled'} aria-label="${y - 1}">${ICON.chevL}</button>
      <span class="year">${y}</span>
      <button class="icon-btn" data-year="${ys[i + 1] ?? ''}" ${i < ys.length - 1 ? '' : 'disabled'} aria-label="${y + 1}">${ICON.chevR}</button>
    </div>`;
  app.innerHTML = `
    ${topBar({ title: yearNav, right: homeRight() })}
    ${badge()}
    <main class="page">
      ${cards.length ? `<section class="month-grid">${cards.join('')}</section>` : `<div class="empty"><p>${T.emptyYear}</p>${CONFIG.writeEnabled ? `<a class="btn" href="#/new">${T.writeFirst}</a>` : ''}</div>`}
    </main>
    ${fab()}`;
}

// ---------- 화면: 한 달 목록 ----------
function rowHTML(d) {
  const p = d._p;
  const emoji = EMOJI[d.emoji] ? `<span class="emo" aria-hidden="true">${EMOJI[d.emoji]}</span>` : '';
  const weather = d.weather?.icon ? `<span class="wi" aria-hidden="true">${esc(d.weather.icon)}</span>` : '';
  const card = d.cover
    ? `<span class="row-photo" style="background-image:url('${d.cover.url}')">${d.title ? `<span class="row-photo-title">${esc(d.title)}</span>` : ''}</span>`
    : `<span class="row-text">${ICON.quote}<b>${esc(d.title || T.untitled)}</b><span>${esc(d.body.slice(0, 140))}</span></span>`;
  return `
    <li><a class="row" href="#/d/${encodeURIComponent(d.id)}">
      <span class="row-date ${dayClass(p.w)}"><span class="rd-num">${p.d}</span><span class="rd-day">${DAYS[p.w]}</span>${emoji}${weather}${d.isFavorite ? `<span class="fav" aria-hidden="true">${HEART}</span>` : ''}</span>
      ${card}
    </a></li>`;
}

function viewMonth(key) {
  const [y, m] = key.split('-').map(Number);
  const list = state.byMonth.get(key) || [];
  app.innerHTML = `
    ${topBar({ back: '#/', title: `<span class="month-title">${MONTHS_LONG[m - 1]} / ${y}</span>` })}
    ${badge()}
    <main class="page narrow">
      ${list.length ? `<ul class="rows">${list.map(rowHTML).join('')}</ul>` : `<div class="empty"><p>${T.emptyMonth}</p>${CONFIG.writeEnabled ? `<a class="btn" href="#/new?d=${y}-${String(m).padStart(2, '0')}-01">${T.writeFirst}</a>` : ''}</div>`}
    </main>
    ${fab()}`;
}

// ---------- 화면: 일기 보기 ----------
function viewDiary(id) {
  const d = state.diaries.find((x) => x.id === id);
  if (!d) { location.hash = '#/'; return; }
  const key = `${d._p.y}-${d._p.m}`;
  const list = state.byMonth.get(key) || [];
  const i = list.indexOf(d);
  const newer = list[i - 1]; const older = list[i + 1];
  const p = d._p;
  const media = d.photos.length ? `
    <div class="gallery" tabindex="0" aria-label="${esc(T.photoOf(1, d.photos.length))}">
      <div class="g-track">
        ${d.photos.map((ph, k) => ph.isVideo
          ? `<figure class="g-item video"><video src="${ph.url}" controls playsinline preload="metadata"></video></figure>`
          : `<figure class="g-item"><img src="${ph.url}" alt="${esc(T.photoOf(k + 1, d.photos.length))}" loading="${k ? 'lazy' : 'eager'}"></figure>`).join('')}
      </div>
      ${d.photos.length > 1 ? `<div class="g-dots">${d.photos.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>` : ''}
    </div>` : '';
  const meta = [
    EMOJI[d.emoji] ? `<span class="emo big" title="${esc(d.emoji)}">${EMOJI[d.emoji]}</span>` : '',
    d.weather?.icon ? `<span class="wi big" title="${esc(d.weather.desc || '')}">${esc(d.weather.icon)}</span>` : '',
    d.isFavorite ? `<span class="fav big" title="${T.favorite}">${HEART}</span>` : '',
  ].join('');
  app.innerHTML = `
    ${topBar({ back: `#/m/${key}`, right: `
      <a class="icon-btn" ${older ? `href="#/d/${encodeURIComponent(older.id)}"` : 'aria-disabled="true"'} aria-label="${T.prev}">${ICON.chevL}</a>
      <a class="icon-btn" ${newer ? `href="#/d/${encodeURIComponent(newer.id)}"` : 'aria-disabled="true"'} aria-label="${T.next}">${ICON.chevR}</a>` })}
    ${badge()}
    <main class="page narrow diary ${d.photos.length ? '' : 'no-media'}">
      ${media}
      <article class="paper">
        <p class="d-date ${dayClass(p.w)}">${DAYS[p.w]}, ${MONTHS_LONG[p.m - 1]} ${p.d} / ${p.y}</p>
        ${d.title ? `<h1 class="d-title">${esc(d.title)}</h1>` : ''}
        ${meta ? `<div class="d-meta">${meta}</div>` : ''}
        <div class="d-body">${esc(d.body)}</div>
        ${d.place || d.tags.length ? `<div class="d-foot">${d.place ? `<span class="chip">${ICON.pin}${esc(d.place)}</span>` : ''}${d.tags.map((t) => `<span class="chip">#${esc(t)}</span>`).join('')}</div>` : ''}
      </article>
    </main>`;
  const g = $('.gallery');
  if (g) {
    const track = $('.g-track', g);
    const dots = [...g.querySelectorAll('.g-dots i')];
    track.addEventListener('scroll', () => {
      const k = Math.round(track.scrollLeft / track.clientWidth);
      dots.forEach((el, j) => el.classList.toggle('on', j === k));
      g.setAttribute('aria-label', T.photoOf(k + 1, d.photos.length));
    }, { passive: true });
    g.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
      if (e.key === 'ArrowLeft') track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
    });
  }
  window.scrollTo(0, 0);
}

// ---------- 화면: 검색 ----------
function viewSearch(q = '') {
  app.innerHTML = `
    ${topBar({ back: '#/', title: `<label class="search-box">${ICON.search}<input type="search" id="q" placeholder="${T.searchPh}" value="${esc(q)}" autocomplete="off"></label>` })}
    <main class="page narrow"><ul class="rows" id="results"></ul><p class="empty small" id="noresult" hidden>${T.noResult}</p></main>`;
  const input = $('#q');
  const run = () => {
    const s = input.value.trim().toLowerCase();
    const res = s ? state.diaries.filter((d) => (d.title + '\n' + d.body + '\n' + d.tags.join(' ') + '\n' + d.place).toLowerCase().includes(s)).slice(0, 200) : [];
    $('#results').innerHTML = res.map((d) => rowHTML(d).replace('<li>', `<li><span class="res-month">${d._p.y}. ${d._p.m}.</span>`)).join('');
    $('#noresult').hidden = !s || res.length > 0;
    history.replaceState(null, '', `#/search${s ? `?q=${encodeURIComponent(input.value)}` : ''}`);
  };
  input.addEventListener('input', run);
  input.focus(); run();
}

// ---------- 화면: 새 일기 쓰기 ----------
function localDateValue(d) {
  const z = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}

function viewNew(params) {
  if (!state.draft) {
    state.draft = { date: params.get('d') || localDateValue(new Date()), title: '', body: '', emoji: '', isFavorite: false, photos: [] };
  }
  const dr = state.draft;
  app.innerHTML = `
    <header class="topbar compose-bar">
      <div class="tb-left"><button class="text-btn" data-act="cancel">${T.cancel}</button></div>
      <div class="tb-title"><span class="month-title">${T.write}</span></div>
      <div class="tb-right"><button class="btn small" data-act="save" id="saveBtn">${T.save}</button></div>
    </header>
    ${badge()}
    <main class="page narrow compose">
      <div class="c-row">
        <label class="c-date"><span class="sr">${T.date}</span><input type="date" id="cDate" value="${esc(dr.date)}" max="${localDateValue(new Date())}"></label>
        <button class="fav-toggle ${dr.isFavorite ? 'on' : ''}" data-act="fav" aria-pressed="${dr.isFavorite}" aria-label="${T.favorite}"><span aria-hidden="true">${HEART}</span></button>
      </div>
      <fieldset class="emoji-pick"><legend>${T.feeling}</legend>
        ${Object.entries(EMOJI).map(([k, v]) => `<button type="button" class="emo-btn ${dr.emoji === k ? 'on' : ''}" data-emoji="${k}" aria-pressed="${dr.emoji === k}" aria-label="${k.replace('emoji_', '').replace(/_/g, ' ')}"><span aria-hidden="true">${v}</span></button>`).join('')}
      </fieldset>
      ${CONFIG.webPhotos ? '<div class="photos" id="photos"></div>' : ''}
      <input class="c-title" id="cTitle" placeholder="${T.titlePh}" value="${esc(dr.title)}" maxlength="200">
      <textarea class="c-body" id="cBody" placeholder="${T.bodyPh}" rows="10">${esc(dr.body)}</textarea>
      <p class="note">${CONFIG.webPhotos ? T.webNote : T.webNoteNoPhoto}</p>
      ${CONFIG.webPhotos ? '<input type="file" id="cFile" accept="image/*" multiple hidden>' : ''}
    </main>`;
  renderPhotos();
  const body = $('#cBody');
  const grow = () => { body.style.height = 'auto'; body.style.height = Math.max(240, body.scrollHeight) + 'px'; };
  body.addEventListener('input', () => { dr.body = body.value; grow(); }); grow();
  $('#cTitle').addEventListener('input', (e) => { dr.title = e.target.value; });
  $('#cDate').addEventListener('change', (e) => { dr.date = e.target.value; });
  if (CONFIG.webPhotos) {
  $('#cFile').addEventListener('change', (e) => { addPhotos([...e.target.files]); e.target.value = ''; });
  const main = $('.compose');
  main.addEventListener('dragover', (e) => { e.preventDefault(); main.classList.add('drop'); });
  main.addEventListener('dragleave', () => main.classList.remove('drop'));
  main.addEventListener('drop', (e) => { e.preventDefault(); main.classList.remove('drop'); addPhotos([...e.dataTransfer.files].filter((f) => f.type.startsWith('image/'))); });
  }
  $('#cTitle').focus();
}

function renderPhotos() {
  const dr = state.draft; const el = $('#photos'); if (!el) return;
  el.innerHTML = dr.photos.map((p, i) => `
    <div class="ph">
      <img src="${p.url}" alt="">
      ${i === 0 ? `<span class="ph-cover">${T.cover}</span>` : ''}
      <button class="ph-x" data-rm="${i}" aria-label="${T.removePhoto}">${ICON.x}</button>
    </div>`).join('') + (dr.photos.length < CONFIG.maxPhotos
    ? `<button class="ph-add" data-act="addphoto">${ICON.plus}<span>${T.addPhoto}</span><small>${dr.photos.length}/${CONFIG.maxPhotos}</small></button>` : '');
}

async function addPhotos(files) {
  const dr = state.draft;
  const room = CONFIG.maxPhotos - dr.photos.length;
  if (files.length > room) toast(T.tooMany(CONFIG.maxPhotos));
  for (const f of files.slice(0, room)) {
    try {
      const blob = await toJpeg(f);
      dr.photos.push({ blob, url: URL.createObjectURL(blob) });
      renderPhotos();
    } catch { toast(T.photoFail); }
  }
}

function draftDirty() {
  const d = state.draft; return d && (d.title.trim() || d.body.trim() || d.photos.length);
}

async function saveDraft() {
  const dr = state.draft;
  if (!dr.title.trim() && !dr.body.trim()) { toast(T.emptyDraft); $('#cTitle')?.focus(); return; }
  const btn = $('#saveBtn'); btn.disabled = true; btn.textContent = T.saving;
  try {
    // 고른 날짜 + 지금 시각 (오늘이 아니면 저녁 9시) — 앱도 날짜만 고르면 그날의 시각을 쓴다
    const [Y, M, D] = dr.date.split('-').map(Number);
    const now = new Date();
    const isToday = Y === now.getFullYear() && M === now.getMonth() + 1 && D === now.getDate();
    const date = isToday ? now : new Date(Y, M - 1, D, 21, 0, 0);
    const diary = await store.createDiary(
      { date, title: dr.title.trim(), body: dr.body.trim(), emoji: dr.emoji, isFavorite: dr.isFavorite },
      dr.photos.map((p) => p.blob),
    );
    state.diaries.push(diary); index(); refresh();
    dr.photos.forEach((p) => URL.revokeObjectURL(p.url));
    state.draft = null;
    toast(T.saved);
    location.hash = `#/d/${encodeURIComponent(diary.id)}`;
  } catch (e) {
    console.error(e);
    toast(T.saveFail);
    btn.disabled = false; btn.textContent = T.save;
  }
}

// ---------- 공통 이벤트 ----------
app.addEventListener('click', async (e) => {
  const t = e.target.closest('[data-act],[data-year],[data-emoji],[data-rm]');
  if (!t) return;
  if (t.dataset.year !== undefined) { if (t.dataset.year) { state.year = +t.dataset.year; viewHome(); } return; }
  if (t.dataset.emoji) {
    const dr = state.draft; dr.emoji = dr.emoji === t.dataset.emoji ? '' : t.dataset.emoji;
    document.querySelectorAll('.emo-btn').forEach((b) => { const on = b.dataset.emoji === dr.emoji; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    return;
  }
  if (t.dataset.rm !== undefined) { const [p] = state.draft.photos.splice(+t.dataset.rm, 1); URL.revokeObjectURL(p.url); renderPhotos(); return; }
  switch (t.dataset.act) {
    case 'signout': await store.signOut(); break;
    case 'addphoto': $('#cFile').click(); break;
    case 'fav': { const dr = state.draft; dr.isFavorite = !dr.isFavorite; t.classList.toggle('on', dr.isFavorite); t.setAttribute('aria-pressed', dr.isFavorite); break; }
    case 'cancel': if (!draftDirty() || confirm(T.leave)) { state.draft = null; history.length > 1 ? history.back() : (location.hash = '#/'); } break;
    case 'save': saveDraft(); break;
    case 'retry': start(); break;
    default: break;
  }
});

window.addEventListener('beforeunload', (e) => { if (location.hash.startsWith('#/new') && draftDirty()) { e.preventDefault(); e.returnValue = ''; } });

function route() {
  if (!state.loaded) return;
  const [path, qs] = (location.hash.slice(1) || '/').split('?');
  const params = new URLSearchParams(qs || '');
  const seg = path.split('/').filter(Boolean);
  if (seg[0] !== 'new' && state.draft && !draftDirty()) state.draft = null;
  if (seg[0] === 'm' && seg[1]) return viewMonth(seg[1]);
  if (seg[0] === 'd' && seg[1]) return viewDiary(decodeURIComponent(seg[1]));
  if (seg[0] === 'search') return viewSearch(params.get('q') || '');
  if (seg[0] === 'new') { if (CONFIG.writeEnabled) return viewNew(params); location.hash = '#/'; return; }
  if (seg[0] !== undefined) { location.hash = '#/'; return; }
  return viewHome();
}
window.addEventListener('hashchange', route);

// ---------- 시작 ----------
function applyData({ diaries, months }) {
  state.diaries = diaries;
  state.months = new Map(months.map((m) => [m.id, m]));
  index(); state.loaded = true;
}

function loadFailed(e) {
  console.error(e);
  if (e.code === 'NO_ZONE') viewWelcome({ title: T.noZoneTitle, body: T.noZoneBody, actions: `<button class="btn" data-act="retry">${T.retry}</button>` });
  else viewWelcome({ title: T.errTitle, body: T.errBody, actions: `<button class="btn" data-act="retry">${T.retry}</button>` });
}

// 백그라운드로 iCloud 와 맞춘 뒤, 바뀐 게 있으면 지금 화면을 다시 그린다 (쓰는 중인 화면은 건드리지 않는다).
let syncing = null;
function refresh(full = false) {
  if (syncing) return syncing;
  syncing = store.sync({ full }).then((data) => {
    if (data.changed || full) { applyData(data); if (!location.hash.startsWith('#/new')) route(); }
  }).catch((e) => console.warn('sync', e)).finally(() => { syncing = null; });
  return syncing;
}

// 사진 주소는 시간이 지나면 만료된다. 사본의 사진이 안 열리면 한 번 전부 새로 받는다.
let photoRefreshed = false;
window.addEventListener('error', (e) => {
  const t = e.target;
  if (photoRefreshed || !(t instanceof HTMLImageElement) || !/icloud-content\.com/.test(t.src)) return;
  photoRefreshed = true;
  refresh(true);
}, true);

async function load() {
  // 1) 이 브라우저에 둔 사본이 있으면 바로 보여 주고, 2) 뒤에서 바뀐 것만 받아 맞춘다.
  if (store.loadCached) {
    const cached = await store.loadCached().catch(() => null);
    if (cached) { applyData(cached); route(); refresh(); return; }
  }
  app.innerHTML = `<main class="loading"><div class="spinner" aria-hidden="true"></div><p>${T.loading}</p><p class="small" id="loadCount"></p></main>`;
  try {
    const onProgress = (n) => { const el = $('#loadCount'); if (el) el.textContent = T.loaded(n); };
    const data = store.sync ? await store.sync({ onProgress }) : await store.loadAll(onProgress);
    applyData(data); route();
  } catch (e) { loadFailed(e); }
}

async function start() {
  try {
    const { signedIn } = await store.init();
    store.whenSignedOut().then(() => location.reload());
    if (signedIn) return load();
    viewWelcome({ title: 'Card Diary Web', body: T.tagline, signIn: true });
    await store.showSignIn();
    await store.whenSignedIn();
    load();
  } catch (e) {
    if (e.code === 'NO_TOKEN') {
      viewWelcome({ title: T.noTokenTitle, body: T.noTokenBody, actions: `<a class="btn" href="?demo">${T.demo}</a>` });
      return;
    }
    console.error(e);
    viewWelcome({ title: T.errTitle, body: T.errBody, actions: `<button class="btn" data-act="retry">${T.retry}</button>` });
  }
}
start();

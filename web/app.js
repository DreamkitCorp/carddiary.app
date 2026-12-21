// 카드 다이어리 웹 — 화면
// 디자인: 피그마 '카드 다이어리 - 개선 시안 모음' › [웹] 카드 다이어리 웹 버전 시안 (2026-12-17)
// 주소(#/…)마다 화면 하나: home · list/연-월 · cal/연-월 · fav · media · places · trash · search?q= · d/일기id · write · edit/일기id
import { CONFIG } from './config.js';
import { createStore, toJpeg, monthCardId } from './store.js';

// ---------- 작은 도우미 ----------
const $ = (sel, el = document) => el.querySelector(sel);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const WD = ['일', '월', '화', '수', '목', '금', '토'];
const WD_LONG = WD.map((w) => `${w}요일`);
// 앱 EmojiIcon.swift 의 아이콘 글꼴(icomoon) 코드와 이름
const EMOJI = {
  emoji_smile: ['', '기분 좋음'], emoji_smile_closed_eyes: ['', '행복해'], emoji_love: ['', '사랑'],
  emoji_winking: ['', '신나'], emoji_opps: ['', '당황'], emoji_sleep: ['', '졸려'],
  emoji_sad: ['', '슬퍼'], emoji_angry: ['', '화나'], emoji_cry: ['', '눈물'],
  emoji_surprise: ['', '놀람'], emoji_annul: ['', '그저 그래'],
};

const I = {
  plus: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  home: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="4" y="4" width="7" height="9" rx="2"/><rect x="13" y="4" width="7" height="5" rx="2"/><rect x="13" y="11" width="7" height="9" rx="2"/><rect x="4" y="15" width="7" height="5" rx="2"/></svg>',
  list: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 9h8M8 13h5"/></svg>',
  cal: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/></svg>',
  heart: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  heartFill: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  media: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="4" y="5" width="16" height="14" rx="3"/><circle cx="9" cy="10" r="1.5"/><path d="M5 17l5-5 4 4 2-2 3 3"/></svg>',
  place: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2"/></svg>',
  trash: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/></svg>',
  stats: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="9" width="4.2" height="11" rx="2.1"/><rect x="9.9" y="4" width="4.2" height="16" rx="2.1"/><rect x="16.3" y="7" width="4.2" height="13" rx="2.1"/></svg>',
  diary: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" fill="currentColor"/><path d="M8 10h8M8 14h5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
  chevD: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  chevL: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  chevR: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  pen: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16v4z"/></svg>',
  more: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="#5BD37A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="#2D9FFA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 18z"/><path d="M9.5 14l2 2 3.5-3.5"/></svg>',
  lock: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  pro: '<svg viewBox="0 0 24 24" width="18" height="18" role="img" aria-label="PRO 기능" fill="none" stroke="#F29A1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10 16.5V7.5h3a2.5 2.5 0 0 1 0 5h-3"/></svg>',
  expand: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  tag: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 12.5V4h8.5L21 13.5 13.5 21 3 12.5z"/><circle cx="7.5" cy="7.5" r="1.3"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  apple: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M16.37 12.64c-.02-2.33 1.9-3.45 1.99-3.5-1.08-1.58-2.77-1.8-3.37-1.82-1.43-.15-2.8.85-3.52.85-.73 0-1.85-.83-3.04-.81-1.56.02-3 .91-3.81 2.31-1.62 2.82-.41 6.99 1.17 9.28.77 1.12 1.69 2.38 2.9 2.33 1.16-.05 1.6-.75 3.01-.75 1.4 0 1.8.75 3.03.73 1.25-.02 2.04-1.14 2.81-2.27.88-1.3 1.25-2.56 1.27-2.62-.03-.01-2.43-.93-2.44-3.73zM14.06 5.8c.64-.78 1.08-1.86.96-2.94-.93.04-2.05.62-2.71 1.39-.6.69-1.12 1.79-.98 2.85 1.03.08 2.09-.53 2.73-1.3z"/></svg>',
  mood: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.5c1.8 2 5.2 2 7 0"/><circle cx="9" cy="10" r=".6" fill="currentColor"/><circle cx="15" cy="10" r=".6" fill="currentColor"/></svg>',
  weather: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="9" r="3.2"/><path d="M9 2.5v1.3M2.5 9h1.3M4.4 4.4l.9.9M13.6 4.4l-.9.9"/><path d="M9 20h8.5a3.5 3.5 0 0 0 .3-7A5 5 0 0 0 9.4 14 3 3 0 0 0 9 20z"/></svg>',
  help: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.6"/><circle cx="12" cy="17" r=".7" fill="currentColor"/></svg>',
  logout: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h3.5A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5H14"/><path d="M10 16l-4-4 4-4M6 12h10"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
};

// ---------- 상태 ----------
const store = createStore();
const state = {
  data: null,          // { diaries, trash, months, journals, mine }
  // '' (기본 일기장) | 일기장 id — 일기장마다 따로 본다 ('모든 일기장' 묶어 보기는 없음, 레인 2026-12-18)
  journal: (() => { const v = localStorage.getItem('cdw-journal'); return v === null || v === 'all' ? '' : v; })(),
  syncedAt: null,
  syncing: false,
  // PRO 여부: 아이폰 앱이 iCloud 에 적어 둔 기록(WebProStatus)으로 정한다. 기록이 없으면 무료 기준.
  pro: false,
  proInfo: null,      // { isPro, plan, expiresAt, updatedAt } — 구독이 끝나 보이면 안내에 씀
  sortOld: false,
  editor: null,
};
const isDemo = store.kind === 'demo';

// ---------- 날짜 (일기를 쓴 곳의 시간대로 보여 준다 — 앱 displayDate 와 같음) ----------
const partsCache = new WeakMap();
function parts(d) {
  if (partsCache.has(d)) return partsCache.get(d);
  let p;
  try {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: d.timeZone || undefined, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23', weekday: 'short' });
    const o = Object.fromEntries(f.formatToParts(d.createDate).map((x) => [x.type, x.value]));
    p = { y: +o.year, m: +o.month, d: +o.day, h: +o.hour, min: +o.minute, w: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday) };
  } catch {
    const t = d.createDate;
    p = { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate(), h: t.getHours(), min: t.getMinutes(), w: t.getDay() };
  }
  partsCache.set(d, p);
  return p;
}
const dayClass = (w) => (w === 0 ? 'sun' : w === 6 ? 'sat' : '');
const timeText = (p) => `${p.h < 12 ? '오전' : '오후'} ${((p.h + 11) % 12) + 1}:${String(p.min).padStart(2, '0')}`;
const fullDate = (p) => `${p.y}년 ${p.m}월 ${p.d}일 ${WD_LONG[p.w]}`;
function agoText(t) {
  if (!t) return '';
  const s = (Date.now() - t.getTime()) / 1000;
  if (s < 60) return '방금';
  if (s < 3600) return `${Math.floor(s / 60)}분 전`;
  return `${Math.floor(s / 3600)}시간 전`;
}

// ---------- 일기장 ----------
function journalList() { return state.data?.journals || []; }
function defaultJournalName() { return state.data?.mine?.name || '내 일기장'; }
function journalOf(d) {
  // 없어졌거나 지운 일기장을 가리키는 일기는 기본 일기장 (앱과 같음)
  return journalList().some((j) => j.id === d.journalId) ? d.journalId : '';
}
function inCurrentJournal(d) { return journalOf(d) === state.journal; }
function journalName(id) {
  if (!id) return defaultJournalName();
  return journalList().find((j) => j.id === id)?.name || defaultJournalName();
}
function diaries() { return (state.data?.diaries || []).filter(inCurrentJournal).sort((a, b) => b.createDate - a.createDate); }
const byId = (id) => (state.data?.diaries || []).find((d) => d.id === id) || (state.data?.trash || []).find((d) => d.id === id);

// ---------- 화면 틀 ----------
// 과거의 오늘 목록 창
function openOtd() {
  const list = state.otd || []; if (!list.length) return;
  const today = new Date();
  const dlg = document.createElement('dialog');
  dlg.className = 'sheet otd-sheet';
  dlg.setAttribute('aria-label', '과거의 오늘');
  dlg.innerHTML = `<div class="sheet-in">
    <div class="sheet-head"><h2>과거의 오늘 <span class="sub">${today.getMonth() + 1}월 ${today.getDate()}일 · ${list.length}개</span></h2><button type="button" class="icon-btn" data-close aria-label="닫기">${I.close}</button></div>
    <ul class="otd-list">${list.map((d) => { const p = parts(d); return `<li><a href="#/d/${encodeURIComponent(d.id)}">
      <span class="ol-txt"><span class="ol-ago">${today.getFullYear() - p.y}년 전 · ${p.y}년 ${p.m}월 ${p.d}일 (${WD[p.w]})</span><b>${esc(d.title || '제목 없음')}</b>${d.body ? `<span class="ol-body">${esc(d.body.replace(/\s+/g, ' ').slice(0, 120))}</span>` : ''}</span>
      ${d.cover ? `<span class="ol-img"><img src="${esc(d.cover.url)}" alt="" loading="lazy"></span>` : ''}</a></li>`; }).join('')}</ul></div>`;
  document.body.appendChild(dlg);
  const close = () => dlg.close();
  dlg.addEventListener('close', () => { dlg.remove(); window.removeEventListener('hashchange', close); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) close(); });
  window.addEventListener('hashchange', close);
  dlg.showModal();
}

// 일기장 고르기 (사진 + 이름 목록)
function pickJournal(id) {
  state.journal = id; localStorage.setItem('cdw-journal', id); render();
  document.querySelector('[data-act="jp-toggle"]')?.focus();
}
// 목록: ↑↓ 로 옮기고 Enter·Space 로 고르기, Esc 로 닫기, 바깥 누르면 닫기
document.addEventListener('keydown', (e) => {
  const opt = e.target.closest?.('.jp-opt'); if (!opt) return;
  const list = opt.parentElement;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); (e.key === 'ArrowDown' ? opt.nextElementSibling : opt.previousElementSibling)?.focus(); }
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickJournal(opt.dataset.id); }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); list.hidden = true; list.previousElementSibling.setAttribute('aria-expanded', 'false'); list.previousElementSibling.focus(); }
}, true);
document.addEventListener('click', (e) => {
  if (e.target.closest('.jp')) return;
  document.querySelectorAll('.jp-list:not([hidden])').forEach((l) => { l.hidden = true; l.previousElementSibling.setAttribute('aria-expanded', 'false'); });
});

// ---------- 사진 / 비디오 전체 화면 보기 (앞뒤 넘기기: 화살표 · 키보드 ← → · 옆으로 밀기, 닫기: × · Esc) ----------
function openViewer(start) {
  const items = state.mediaItems || [];
  if (!items[start]) return;
  let i = start;
  const back = document.activeElement;
  const box = document.createElement('div');
  box.className = 'viewer'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', '사진 / 비디오 크게 보기');
  box.tabIndex = -1;
  const draw = () => {
    const m = items[i]; const p = parts(m.d);
    box.innerHTML = `<div class="vw-top"><span class="vw-count">${i + 1} / ${items.length}</span>
        <a class="vw-diary" href="#/d/${encodeURIComponent(m.d.id)}">${p.y}년 ${p.m}월 ${p.d}일 · ${esc(m.d.title || '제목 없음')} ›</a>
        <button type="button" class="vw-btn" data-vw="close" aria-label="닫기">${I.close}</button></div>
      <div class="vw-stage">${m.isVideo ? `<video src="${esc(m.url)}" controls autoplay playsinline></video>` : `<img src="${esc(m.url)}" alt="${esc(m.d.title || '')} 사진">`}</div>
      ${i > 0 ? `<button type="button" class="vw-btn vw-prev" data-vw="prev" aria-label="이전">${I.chevL}</button>` : ''}
      ${i < items.length - 1 ? `<button type="button" class="vw-btn vw-next" data-vw="next" aria-label="다음">${I.chevR}</button>` : ''}`;
  };
  const go = (d) => { const n = i + d; if (n < 0 || n >= items.length) return; i = n; draw(); };
  const close = () => { box.remove(); document.removeEventListener('keydown', onKey, true); window.removeEventListener('hashchange', close); document.body.classList.remove('no-scroll'); back?.focus?.(); };
  const onKey = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  };
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-vw]');
    if (b) { e.stopPropagation(); const a = b.dataset.vw; if (a === 'close') close(); else go(a === 'prev' ? -1 : 1); return; }
    if (e.target.classList.contains('vw-stage')) close(); // 사진 바깥 빈 곳을 누르면 닫기
  });
  let x0 = null;
  box.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  box.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); x0 = null; });
  document.addEventListener('keydown', onKey, true);
  window.addEventListener('hashchange', close);
  document.body.classList.add('no-scroll');
  draw();
  document.body.appendChild(box);
  box.focus();
}

// ---------- 달 카드 꾸미기 (앱 CardOptionVC: 사진 · 색 18가지) ----------
const MONTH_COLORS = ['65DCFF', '65BCFF', '658EFF', '6D65FF', 'A065FF', 'FF65CE', 'FF659E', 'FF6565', 'FF8965', 'FFB565', 'FFDF00', 'B8E986',
  '86E99E', '86E9D0', '86DDE9', 'D3D2D3', '999999', '373737'];
function openMonthSheet(year, month) {
  const mc = (state.data?.months || []).find((x) => x.id === monthCardId(year, month, state.journal)); // 지금 보는 일기장의 달 카드
  const cur = mc?.coverURL ? '' : (cssHex(mc?.coverColor) || CONFIG.monthDefaultColor).slice(1).toUpperCase();
  const dlg = document.createElement('dialog');
  dlg.className = 'sheet';
  dlg.setAttribute('aria-label', `${month}월 카드 꾸미기`);
  dlg.innerHTML = `<form method="dialog" class="sheet-in">
    <div class="sheet-head"><h2>${year}년 ${month}월 카드</h2><button class="icon-btn" value="close" aria-label="닫기">${I.close}</button></div>
    <label class="sheet-row"><span>${I.media}<b>사진</b></span><span class="sub">${mc?.coverURL ? '바꾸기' : '고르기'} ›</span>
      <input type="file" accept="image/*" class="sr" data-month-photo></label>
    <p class="sheet-label">색</p>
    <div class="swatches" role="radiogroup" aria-label="카드 색">${MONTH_COLORS.map((c) => `<button type="button" role="radio" aria-checked="${c === cur}" class="sw ${c === cur ? 'on' : ''}" style="--c:#${c}" data-color="${c}" aria-label="색 #${c}"></button>`).join('')}</div>
    <p class="sheet-note" hidden></p>
  </form>`;
  document.body.appendChild(dlg);
  dlg.addEventListener('close', () => dlg.remove());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // 바깥 누르면 닫기
  const busy = (msg) => { const n = dlg.querySelector('.sheet-note'); n.hidden = !msg; n.textContent = msg || ''; dlg.querySelector('form').classList.toggle('busy', !!msg); };
  const save = async (opts) => {
    busy(opts.blob ? '사진을 올리는 중…' : '색을 바꾸는 중…');
    try {
      const data = await store.saveMonth(year, month, opts, state.journal);
      if (data) state.data = { ...state.data, ...data };
      dlg.close(); render({ keepScroll: true });
      toast(opts.blob ? `${month}월 카드에 사진을 넣었어요` : `${month}월 카드 색을 바꿨어요`);
    } catch (err) { console.error(err); busy(''); toast('저장하지 못했어요. 잠시 뒤 다시 해 주세요.'); }
  };
  dlg.querySelectorAll('.sw').forEach((b) => b.addEventListener('click', () => save({ color: b.dataset.color })));
  dlg.querySelector('[data-month-photo]').addEventListener('change', async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    try { save({ blob: await toJpeg(f, 1600) }); } catch { toast('이 사진은 열 수 없어요.'); }
  });
  dlg.showModal();
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('on'), 3200);
}

function sidebar(active) {
  const item = (key, href, icon, label, extra = '') => `<li><a href="${href}" class="nav-item ${active === key ? 'on' : ''}" ${active === key ? 'aria-current="page"' : ''}>${icon}<span>${label}</span>${extra}</a></li>`;
  const cnt = (n) => `<span class="nav-n">${n}</span>`;
  const all = state.data ? diaries() : [];
  const now = new Date();
  const thisMonth = all.filter((d) => { const p = parts(d); return p.y === now.getFullYear() && p.m === now.getMonth() + 1; }).length;
  const kinds = (k) => (state.data ? groupsOf(k).size : 0);
  const mine = state.data?.mine || {};
  const multi = journalList().length > 0;
  return `
  <nav class="side" id="side" aria-label="메뉴">
    <a href="#/home" class="brand"><img class="app-icon" src="app-icon.png" alt="" width="32" height="32"><span>카드 다이어리</span>${isDemo ? '<span class="badge-web">예시</span>' : ''}</a>
    <a href="#/write" class="btn-new"><span class="plus">${I.plus}</span>새 일기 쓰기</a>
    ${sideJournalInfo()}
    <ul class="nav">
      ${item('home', '#/home', I.list, '일기', cnt(all.length))}
      ${item('cal', '#/cal', I.cal, '캘린더', cnt(thisMonth))}
    </ul>
    <ul class="nav nav-sub">
      ${item('media', '#/media', I.media, '사진 / 비디오', cnt(all.reduce((n, d) => n + d.media.length, 0)))}
      ${item('mood', '#/mood', I.mood, '감정', cnt(kinds('mood')))}
      ${item('weather', '#/weather', I.weather, '날씨', cnt(kinds('weather')))}
      ${item('tags', '#/tags', I.tag, '태그', cnt(kinds('tags')))}
      ${item('places', '#/places', I.place, '장소', cnt(kinds('places')))}
    </ul>
    <ul class="nav nav-sub">
      ${item('all', '#/all', I.list, '모든 일기', cnt(all.length))}
      ${item('fav', '#/fav', I.heart, '즐겨보는 일기', state.pro ? cnt(all.filter((d) => d.isFavorite).length) : `<span class="pro-ic">${I.pro}</span>`)}
      ${item('trash', '#/trash', I.trash, '휴지통', cnt((state.data?.trash || []).filter(inCurrentJournal).length))}
    </ul>
    <ul class="nav side-foot">
      <li><button type="button" class="nav-item" data-act="pro-info">${I.pro}<span>PRO</span><span class="${state.pro ? 'chip-pro' : 'chip-free'}">${state.pro ? '사용 중' : '무료'}</span></button></li>
      <li><button type="button" class="nav-item" data-act="sync">${I.cloud}<span class="sync-txt"><span>iCloud 동기화</span><small id="sync-text">${syncText()}</small></span></button></li>
      <li><a class="nav-item" href="https://carddiary.dreamkit.me/faq/ko/" target="_blank" rel="noopener">${I.help || I.list}<span>도움말</span></a></li>
      <li><button type="button" class="nav-item" data-act="signout">${I.logout || I.close}<span>로그아웃</span></button></li>
    </ul>
  </nav>`;
}
// 왼쪽 메뉴: 지금 고른 일기장 정보 (홈 오른쪽 칸에서 옮김, 레인 2026-12-18)
// 아이폰 앱 '마이' 탭 위쪽과 같은 모양: 사진(카드 위로 걸침) · 일기장 이름 ⌄(누르면 일기장 고르기) · 소개 / 모든 일기 · 즐겨보는 일기 · 연속 기록
function sideJournalInfo() {
  if (!state.data) return '';
  const all = diaries();
  const j = journalList().find((x) => x.id === state.journal);
  const mine = state.data.mine || {};
  const name = j ? j.name : (mine.name || defaultJournalName());
  const bio = j ? j.memo : mine.bio;
  const img = j ? j.coverURL : mine.avatarURL;
  const multi = journalList().length > 0;
  return `<section class="my-top" aria-label="일기장 정보">
    <div class="my-avatar">${img ? `<img src="${esc(img)}" alt="">` : '<span class="avatar-empty" aria-hidden="true"></span>'}</div>
    <div class="my-card">
      ${multi ? `<div class="jp">
        <button type="button" class="my-name pick" data-act="jp-toggle" aria-haspopup="listbox" aria-expanded="false" aria-label="일기장 고르기, 지금 ${esc(name)}"><b>${esc(name)}</b>${I.chevD}</button>
        <ul class="jp-list" role="listbox" aria-label="일기장" hidden>
          ${[{ id: '', name: defaultJournalName(), img: mine.avatarURL }, ...journalList().map((jj) => ({ id: jj.id, name: jj.name, img: jj.coverURL }))].map((o) => {
            const on = state.journal === o.id; const n = state.data.diaries.filter((d) => journalOf(d) === o.id).length;
            return `<li role="option" aria-selected="${on}" tabindex="-1" class="jp-opt ${on ? 'on' : ''}" data-act="jp-pick" data-id="${esc(o.id)}">
              ${o.img ? `<img src="${esc(o.img)}" alt="">` : '<span class="avatar-empty" aria-hidden="true"></span>'}
              <span class="jp-txt"><b>${esc(o.name)}</b><small>일기 ${n}개</small></span>${on ? I.check : ''}</li>`;
          }).join('')}
        </ul></div>` : `<div class="my-name"><b>${esc(name)}</b></div>`}
      ${bio ? `<p class="my-bio">${esc(bio)}</p>` : ''}
    </div>
    <div class="my-stats">
      <a href="#/all"><strong>${all.length}</strong><span>모든 일기</span></a>
      <a href="#/fav"><strong>${all.filter((d) => d.isFavorite).length}</strong><span>즐겨보는 일기</span></a>
      <div><strong>${streak(all)}일</strong><span>연속 기록</span></div>
    </div></section>`;
}
function syncText() {
  if (state.syncing) return 'iCloud에서 받는 중…';
  if (isDemo) return '예시 일기 (저장 안 됨)';
  return state.syncedAt ? `iCloud와 동기화됨 · ${agoText(state.syncedAt)}` : 'iCloud와 연결 중';
}

function shell(active, main, { wide = false } = {}) {
  return `<div class="layout">
    <header class="topbar"><button type="button" class="icon-btn" data-act="menu" aria-label="메뉴 열기" aria-controls="side">${I.menu}</button>
      <a href="#/home" class="brand sm"><img class="app-icon" src="app-icon.png" alt="" width="28" height="28"><span>카드 다이어리</span></a>
      <a href="#/write" class="icon-btn dark" aria-label="새 일기 쓰기">${I.plus}</a></header>
    ${sidebar(active)}
    <div class="scrim" data-act="menu"></div>
    <main class="main ${wide ? 'wide' : ''}" id="main" tabindex="-1">${main}</main>
    <nav class="tabbar" aria-label="아래 메뉴">
      <a href="#/home" class="tb-item ${active === 'home' ? 'on' : ''}" aria-label="일기">${I.diary}</a>
      <a href="#/write" class="tb-plus" aria-label="새 일기 쓰기">${I.plus}</a>
      <button type="button" class="tb-item" data-act="menu" aria-label="메뉴 열기">${I.stats}</button>
    </nav>
  </div>`;
}

function searchBox(q = '') {
  return `<form role="search" class="searchbox" data-form="search">${I.search}
    <label for="q" class="sr">일기 검색</label>
    <input id="q" name="q" type="search" placeholder="글, 태그, 장소로 찾기" value="${esc(q)}" autocomplete="off"></form>`;
}

// ---------- 카드 · 줄 ----------
function emojiIcon(d, cls = '') { const e = EMOJI[d.emoji]; return e ? `<span class="emo ${cls}" title="${e[1]}" aria-hidden="true">${e[0]}</span>` : ''; }
// 요즘 앱(날씨 자동)은 날씨를 iOS 기호 이름(sun.max 등)으로 저장한다 → 웹 날씨 글꼴 모양과 이름으로 바꿔 보여 줌
const SF_WEATHER = {
  'sun.max': ['\uf00d', '맑음'], 'cloud.sun': ['\uf002', '구름 조금'], 'cloud': ['\uf013', '흐림'],
  'cloud.heavyrain': ['\uf019', '비'], 'cloud.snow': ['\uf01b', '눈'], 'cloud.bolt.rain': ['\uf01e', '천둥번개'],
  'wind': ['\uf050', '바람'], 'sun.haze': ['\uf0b6', '안개'], 'aqi.medium': ['\uf063', '미세먼지'],
  'tornado': ['\uf056', '돌풍'], 'humidity': ['\uf07a', '습함'],
};
function weatherGlyph(w) {
  if (!w?.icon || w.icon === 'weatherIcon_none') return null;
  const sf = SF_WEATHER[w.icon];
  if (sf) return { glyph: sf[0], desc: w.desc || sf[1] };
  if (/^[a-z.]+$/i.test(w.icon)) return null; // 모르는 기호 이름은 글자로 새지 않게 숨김
  return { glyph: w.icon, desc: w.desc || '' };
}
function weatherDesc(d) { return weatherGlyph(d.weather)?.desc || d.weather?.desc || ''; }
function weatherIcon(d, cls = '') { const g = weatherGlyph(d.weather); return g ? `<span class="wi ${cls}" title="${esc(g.desc)}" aria-hidden="true">${esc(g.glyph)}</span>` : ''; }

function dayCard(d) {
  const p = parts(d);
  const photo = d.cover;
  const n = d.media.length;
  const hasVideo = d.media.some((m) => m.isVideo);
  const label = `${p.m}월 ${p.d}일 ${WD_LONG[p.w]}, ${d.title || '제목 없음'}`;
  const right = photo
    ? `<div class="dc-photo"><img src="${esc(photo.url)}" alt="" loading="lazy">
        ${n > 1 || hasVideo ? `<span class="dc-badge">${hasVideo ? '▶ ' : ''}1/${n}</span>` : ''}
        ${d.title ? `<span class="dc-tag">${esc(d.title)}</span>` : ''}</div>`
    : `<div class="dc-text"><span class="quote" aria-hidden="true">“</span><strong>${esc(d.title || '제목 없음')}</strong><span class="dc-body">${esc(d.body)}</span></div>`;
  return `<a href="#/d/${encodeURIComponent(d.id)}" class="daycard" aria-label="${esc(label)}">
    <div class="dc-date ${dayClass(p.w)}"><span class="num">${p.d}</span><span class="wd">${WD[p.w]}</span>
      <span class="dc-icons">${emojiIcon(d)}${weatherIcon(d)}${d.isFavorite ? `<span class="fav-ic">${I.heartFill}</span>` : ''}</span></div>
    ${right}</a>`;
}

function rowItem(d, q = '') {
  const p = parts(d);
  const hi = (s) => (q ? esc(s).replace(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').split(/\s+/).map(esc).join('|')})`, 'gi'), '<mark>$1</mark>') : esc(s));
  let snippet = d.body.replace(/\s+/g, ' ');
  if (q) { const at = snippet.toLowerCase().indexOf(q.toLowerCase()); if (at > 40) snippet = '…' + snippet.slice(at - 30); }
  return `<a href="#/d/${encodeURIComponent(d.id)}" class="row">
    ${d.cover ? `<span class="row-img"><img src="${esc(d.cover.url)}" alt="" loading="lazy"></span>` : `<span class="row-noimg" aria-hidden="true">“</span>`}
    <div class="row-txt"><span class="row-meta">${p.y}년 ${p.m}월 ${p.d}일 (${WD[p.w]})${d.places[0] ? ` · ${hi(d.places[0])}` : ''}</span>
      <strong>${hi(d.title || '제목 없음')}</strong>
      <span class="row-body">${hi(snippet.slice(0, 160))}</span>
      ${d.tags.length ? `<span class="row-tags">${d.tags.map((t) => `#${hi(t)}`).join(' ')}</span>` : ''}</div>
  </a>`;
}

function empty(title, desc, action = '') {
  return `<div class="empty"><strong>${title}</strong><p>${desc}</p>${action}</div>`;
}

// ---------- 화면: 홈 ----------
// 앱은 색을 '65DCFF' 처럼 # 없이 저장하기도 한다 → 웹 색 값(#65DCFF)으로 맞춘다
function cssHex(s) { const v = String(s || '').trim().replace(/^#/, ''); return /^[0-9a-f]{6}$/i.test(v) ? `#${v}` : ''; }
function viewHome(params) {
  const all = diaries();
  const years = [...new Set(all.map((d) => parts(d).y))].sort((a, b) => b - a);
  const nowY = new Date().getFullYear();
  const year = Number(params.get('y')) || years[0] || nowY;
  const byMonth = new Map();
  for (const d of all) { const p = parts(d); if (p.y === year) { const k = p.m; if (!byMonth.has(k)) byMonth.set(k, []); byMonth.get(k).push(d); } }
  const monthCovers = new Map((state.data?.months || []).map((m) => [m.id, m]));
  const minY = Math.min(nowY, ...years), maxY = Math.max(nowY, ...years);
  // 달 카드: 아이폰 앱 MonthCardCell 모양 — 왼쪽 위 'N월', 왼쪽 아래 진행 막대 + '일기 쓴 날 / 그달 날 수', 글자는 흰색.
  // 바탕은 앱과 같은 순서 — 고른 사진 › 고른 색 › 기본 하늘색 (일기가 없는 달도 같은 색)
  const cards = Array.from({ length: 12 }, (_, i) => {
    const m = i + 1;
    const list = byMonth.get(m) || [];
    const mc = monthCovers.get(monthCardId(year, m, state.journal)); // 달 카드는 일기장마다 따로 (2026-12-21)
    const img = mc?.coverURL || '';
    const color = (!img && cssHex(mc?.coverColor)) || CONFIG.monthDefaultColor;
    const days = new Set(list.map((d) => parts(d).d)).size;
    const total = new Date(year, m, 0).getDate();
    const label = `${year}년 ${m}월, 일기 쓴 날 ${days}일`;
    const isNow = year === new Date().getFullYear() && m === new Date().getMonth() + 1;
    return `<div class="month ${img ? 'has-img' : ''} ${isNow ? 'now' : ''}" style="--mc:${color}">
      ${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ''}
      <a href="#/list/${year}-${m}" class="m-link" aria-label="${label}"></a>
      <span class="m-name" aria-hidden="true"><b>${m}</b>월</span>
      <span class="m-prog" aria-hidden="true"><span class="m-bar"><i style="width:${Math.round((days / total) * 100)}%"></i></span><span class="m-days"><b>${days}</b> / ${total}</span></span>
      <button type="button" class="m-more" data-act="month-opt" data-y="${year}" data-m="${m}" aria-label="${m}월 카드 꾸미기 (사진·색)"><i></i><i></i><i></i></button></div>`;
  }).join('');

  // 과거의 오늘 — 달 카드 판 위에 가로 띠로
  const today = new Date();
  const otd = all.filter((d) => { const p = parts(d); return p.m === today.getMonth() + 1 && p.d === today.getDate() && p.y < today.getFullYear(); });
  // 과거의 오늘: 연도 오른쪽에 작게, 누르면 목록 창 (레인 2026-12-19)
  state.otd = otd;
  const otdPill = otd.length ? `<button type="button" class="otd-pill" data-act="otd" aria-haspopup="dialog">
      ${otd[0].cover ? `<img src="${esc(otd[0].cover.url)}" alt="">` : ''}<span>과거의 오늘</span><b>${otd.length}</b></button>` : '';

  const p0 = { y: today.getFullYear(), m: today.getMonth() + 1, d: today.getDate(), w: today.getDay() };
  return shell('home', `
    <header class="page-head">
      <div class="today">${weatherTodayIcon()}<div><b>${p0.y}년 ${p0.m}월 ${p0.d}일</b><span>${WD_LONG[p0.w]}</span></div></div>
      ${searchBox()}
      <a href="#/search" class="icon-btn phone-only" aria-label="일기 검색">${I.search}</a>
    </header>
    <div class="home-grid">
      <section class="year-card" aria-labelledby="year">
        <div class="year-head">
          <div class="year-nav">
            <a class="round-btn ${year <= minY ? 'off' : ''}" href="#/home?y=${year - 1}" aria-label="${year - 1}년">${I.chevL}</a>
            <h1 id="year" class="year">${year}</h1>
            <a class="round-btn ${year >= maxY ? 'off' : ''}" href="#/home?y=${year + 1}" aria-label="${year + 1}년">${I.chevR}</a>
          </div>
          <span class="sub">${esc(journalName(state.journal))} · 일기 ${all.length}개</span>
          ${otdPill}
        </div>
        <div class="months">${cards}</div>
        <a href="#/cal" class="cal-fab phone-only" aria-label="캘린더">${I.cal}</a>
      </section>
    </div>`);
}
function weatherTodayIcon() {
  return '<svg role="img" aria-label="오늘" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#191919" stroke-width="1.4" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>';
}
function streak(all) {
  const days = new Set(all.map((d) => { const p = parts(d); return `${p.y}-${p.m}-${p.d}`; }));
  let n = 0;
  const t = new Date();
  const key = (x) => `${x.getFullYear()}-${x.getMonth() + 1}-${x.getDate()}`;
  if (!days.has(key(t))) t.setDate(t.getDate() - 1); // 오늘 아직 안 썼으면 어제부터 센다
  while (days.has(key(t))) { n++; t.setDate(t.getDate() - 1); }
  return n;
}

// ---------- 화면: 달 일기 목록 ----------
function latestMonth() {
  const d = diaries()[0];
  if (!d) { const t = new Date(); return [t.getFullYear(), t.getMonth() + 1]; }
  const p = parts(d); return [p.y, p.m];
}
function parseYM(s) {
  const m = /^(\d{4})-(\d{1,2})$/.exec(s || '');
  return m ? [Number(m[1]), Number(m[2])] : latestMonth();
}
function shiftYM(y, m, k) { const t = new Date(y, m - 1 + k, 1); return [t.getFullYear(), t.getMonth() + 1]; }
function monthDiaries(y, m) { return diaries().filter((d) => { const p = parts(d); return p.y === y && p.m === m; }); }

function viewToggle(active, y, m) {
  const b = (k, href, label) => `<a href="${href}" class="${active === k ? 'on' : ''}" ${active === k ? 'aria-current="page"' : ''}>${label}</a>`;
  return `<div class="seg" role="group" aria-label="보기 방식">${b('card', `#/list/${y}-${m}`, '카드')}${b('row', `#/list/${y}-${m}?v=row`, '목록')}${b('cal', `#/cal/${y}-${m}`, '달력')}</div>`;
}

function viewList(arg, params) {
  const [y, m] = parseYM(arg);
  const asRows = params.get('v') === 'row';
  let list = monthDiaries(y, m);
  if (state.sortOld) list = list.slice().reverse();
  const [py, pm] = shiftYM(y, m, -1), [ny, nm] = shiftYM(y, m, 1);
  const body = list.length
    ? (asRows ? `<div class="rows">${list.map((d) => rowItem(d)).join('')}</div>` : `<div class="cards">${list.map(dayCard).join('')}</div>`)
    : empty(`${y}년 ${m}월에는 일기가 없어요`, '새 일기를 써 보거나 다른 달로 넘겨 보세요.', `<a class="btn dark" href="#/write">새 일기 쓰기</a>`);
  return shell('home', `
    <header class="page-head">
      <div class="month-nav">
        <a href="#/home?y=${y}" class="icon-btn" aria-label="홈으로">${I.back}</a>
        <a href="#/list/${py}-${pm}${asRows ? '?v=row' : ''}" class="icon-btn wide-only" aria-label="이전 달">${I.chevL}</a>
        <h1>${y}년 ${m}월</h1>
        <a href="#/list/${ny}-${nm}${asRows ? '?v=row' : ''}" class="icon-btn wide-only" aria-label="다음 달">${I.chevR}</a>
        <span class="sub">일기 ${list.length}개</span>
      </div>
      <div class="head-tools">${viewToggle(asRows ? 'row' : 'card', y, m)}
        <button type="button" class="btn light" data-act="sort">${state.sortOld ? '오래된순' : '최신순'}</button></div>
    </header>
    ${body}`);
}

// ---------- 화면: 달력 ----------
function viewCal(arg, params) {
  // 달력은 주소에 달이 없으면 이번 달
  const [y, m] = arg ? parseYM(arg) : [new Date().getFullYear(), new Date().getMonth() + 1];
  const list = monthDiaries(y, m);
  const byDay = new Map();
  for (const d of list) { const k = parts(d).d; if (!byDay.has(k)) byDay.set(k, []); byDay.get(k).push(d); }
  const first = new Date(y, m - 1, 1).getDay();
  const days = new Date(y, m, 0).getDate();
  const t = new Date();
  const isThisMonth = t.getFullYear() === y && t.getMonth() + 1 === m;
  const sel = Number(params.get('day')) || (isThisMonth ? t.getDate() : (list[0] ? parts(list[0]).d : 1));
  const cells = [];
  for (let i = 0; i < first; i++) cells.push('<div class="cal-cell blank" aria-hidden="true"></div>');
  for (let d = 1; d <= days; d++) {
    const ds = byDay.get(d) || [];
    const w = (first + d - 1) % 7;
    const img = ds.find((x) => x.cover)?.cover?.url;
    const today = isThisMonth && d === t.getDate();
    cells.push(`<a href="#/cal/${y}-${m}?day=${d}" class="cal-cell ${dayClass(w)} ${d === sel ? 'sel' : ''} ${today ? 'today' : ''} ${img ? 'img' : ''}" aria-label="${m}월 ${d}일${ds.length ? `, 일기 ${ds.length}개` : ''}" ${d === sel ? 'aria-current="date"' : ''}>
      ${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ''}<span class="cal-d">${d}</span>${ds.length && !img ? '<span class="dot" aria-hidden="true"></span>' : ''}${ds.length > 1 ? `<span class="cal-n">${ds.length}</span>` : ''}</a>`);
  }
  const selList = byDay.get(sel) || [];
  const [py, pm] = shiftYM(y, m, -1), [ny, nm] = shiftYM(y, m, 1);
  const selW = new Date(y, m - 1, sel).getDay();
  return shell('cal', `
    <header class="page-head">
      <div class="month-nav">
        <a href="#/cal/${py}-${pm}" class="icon-btn" aria-label="이전 달">${I.chevL}</a>
        <h1>${y}년 ${m}월</h1>
        <a href="#/cal/${ny}-${nm}" class="icon-btn" aria-label="다음 달">${I.chevR}</a>
        <span class="sub">일기 ${list.length}개</span>
      </div>
      <div class="head-tools">${viewToggle('cal', y, m)}</div>
    </header>
    <div class="cal-wrap">
      <section class="card cal">
        <div class="cal-wd" aria-hidden="true">${WD.map((w, i) => `<span class="${dayClass(i)}">${w}</span>`).join('')}</div>
        <div class="cal-grid">${cells.join('')}</div>
      </section>
      <section class="card cal-day" aria-labelledby="sel-day">
        <h2 id="sel-day">${m}월 ${sel}일 <span class="${dayClass(selW)}">${WD_LONG[selW]}</span></h2>
        ${selList.length ? `<div class="rows">${selList.map((d) => rowItem(d)).join('')}</div>`
          : `<p class="muted">이날은 일기가 없어요.</p><a class="btn dark" href="#/write?d=${y}-${String(m).padStart(2, '0')}-${String(sel).padStart(2, '0')}">이날 일기 쓰기</a>`}
      </section>
    </div>`);
}

// ---------- 화면: 즐겨보는 일기 · 사진 · 장소 · 휴지통 ----------
function proGate(title) {
  return empty(`${title}는 PRO 기능이에요`, proHint());
}
// 무료로 보일 때 안내: PRO 인데 웹이 아직 모르는 경우를 같이 풀어 준다
function proHint() {
  if (state.proInfo?.isPro) return '구독 기간이 지난 것으로 보여요. 아이폰 앱을 한 번 열면 새 기간이 맞춰져요. 그 뒤 웹을 새로 고쳐 주세요.';
  return '아이폰 앱 › 설정에서 PRO를 시작할 수 있어요. 이미 PRO라면 아이폰 앱을 최신으로 바꾸고 한 번 연 뒤, 웹을 새로 고쳐 주세요.';
}
// 앱이 적어 둔 PRO 기록 → 웹에서 PRO 로 볼지
function isProNow(info, now = Date.now()) {
  if (!info?.isPro) return false;
  if (!info.expiresAt) return true; // 평생권·후원 상품
  return info.expiresAt.getTime() + CONFIG.proGraceDays * 86400000 > now;
}
async function loadPro() {
  state.proInfo = await store.proStatus().catch(() => null);
  state.pro = isProNow(state.proInfo);
}
function viewAll() {
  const list = diaries();
  const body = list.length ? `<div class="cards">${list.map(dayCard).join('')}</div>` : empty('아직 일기가 없어요', '첫 일기를 써 보세요.', '<a class="btn dark" href="#/write">새 일기 쓰기</a>');
  return shell('all', `<header class="page-head"><div class="month-nav"><h1>모든 일기</h1><span class="sub">${list.length}개</span></div>${searchBox()}</header>${body}`);
}
function viewFav() {
  const list = diaries().filter((d) => d.isFavorite);
  const body = !state.pro ? proGate('즐겨보는 일기')
    : list.length ? `<div class="cards">${list.map(dayCard).join('')}</div>` : empty('즐겨보는 일기가 없어요', '일기를 보다가 하트를 누르면 여기에 모여요.');
  return shell('fav', `<header class="page-head"><div class="month-nav"><h1>즐겨보는 일기</h1><span class="sub">${state.pro ? `${list.length}개` : ''}</span></div>${searchBox()}</header>${body}`);
}
function viewMedia() {
  const items = diaries().flatMap((d) => d.media.map((m) => ({ ...m, d })));
  state.mediaItems = items; // 전체 화면 보기에서 앞뒤로 넘길 목록
  const body = items.length ? `<div class="media-grid">${items.map((m, i) => `<button type="button" class="media-cell" data-act="viewer" data-i="${i}" aria-label="${esc(m.d.title || '제목 없음')}${m.isVideo ? ' 동영상' : ' 사진'} 크게 보기">
      ${m.isVideo ? `<video src="${esc(m.url)}#t=0.1" muted playsinline preload="metadata"></video><span class="vid">${I.play}</span>` : `<img src="${esc(m.url)}" alt="" loading="lazy">`}</button>`).join('')}</div>`
    : empty('사진이 있는 일기가 없어요', '일기에 사진을 붙이면 여기에 모여요.');
  return shell('media', `<header class="page-head"><div class="month-nav"><h1>사진 / 비디오</h1><span class="sub">${items.length}개</span></div></header>${body}`);
}
// 감정 · 날씨 · 태그 · 장소: 같은 값끼리 묶어 개수와 함께 보여 주고, 누르면 그 일기들
const GROUPS = {
  mood: { title: '감정', unit: '가지', param: 'k', emptyT: '감정을 고른 일기가 없어요', emptyD: '일기를 쓸 때 기분을 고르면 여기에 모여요.',
    of: (d) => (EMOJI[d.emoji] ? [{ name: EMOJI[d.emoji][1], icon: `<span class="emo" aria-hidden="true">${EMOJI[d.emoji][0]}</span>` }] : []) },
  weather: { title: '날씨', unit: '가지', param: 'k', emptyT: '날씨가 있는 일기가 없어요', emptyD: '아이폰 앱에서 일기에 날씨를 넣으면 여기에 모여요.',
    of: (d) => { const g = weatherGlyph(d.weather); const name = g?.desc || d.weather?.desc; return name ? [{ name, icon: g ? `<span class="wi" aria-hidden="true">${esc(g.glyph)}</span>` : I.weather }] : []; } },
  tags: { title: '태그', unit: '개', param: 'k', emptyT: '태그가 있는 일기가 없어요', emptyD: '아이폰 앱에서 일기에 태그를 넣으면 여기에 모여요.',
    of: (d) => d.tags.map((t) => ({ name: `#${t}`, icon: I.tag })) },
  places: { title: '장소', unit: '곳', param: 'p', emptyT: '장소가 있는 일기가 없어요', emptyD: '아이폰 앱에서 일기에 장소를 넣으면 여기에 모여요.',
    of: (d) => d.places.map((p) => ({ name: p, icon: I.place })) },
};
function groupsOf(kind) {
  const map = new Map();
  for (const d of diaries()) for (const g of GROUPS[kind].of(d)) { if (!map.has(g.name)) map.set(g.name, { icon: g.icon, list: [] }); map.get(g.name).list.push(d); }
  return map;
}
function viewGroup(kind, params) {
  const cfg = GROUPS[kind];
  const sel = params.get(cfg.param);
  const map = groupsOf(kind);
  if (sel && map.has(sel)) {
    const { list } = map.get(sel);
    return shell(kind, `<header class="page-head"><div class="month-nav"><a href="#/${kind}" class="icon-btn" aria-label="${cfg.title} 목록으로">${I.back}</a><h1>${esc(sel)}</h1><span class="sub">일기 ${list.length}개</span></div></header>
      <div class="rows card-rows">${list.map((d) => rowItem(d)).join('')}</div>`);
  }
  const groups = [...map.entries()].sort((a, b) => b[1].list.length - a[1].list.length);
  const body = groups.length ? `<ul class="place-list">${groups.map(([name, g]) => `<li><a href="#/${kind}?${cfg.param}=${encodeURIComponent(name)}">${g.icon}<span class="pl-name">${esc(name)}</span><b>${g.list.length}</b></a></li>`).join('')}</ul>`
    : empty(cfg.emptyT, cfg.emptyD);
  return shell(kind, `<header class="page-head"><div class="month-nav"><h1>${cfg.title}</h1><span class="sub">${groups.length}${cfg.unit}</span></div></header>${body}`);
}
function viewTrash() {
  const list = (state.data?.trash || []).filter(inCurrentJournal).sort((a, b) => b.createDate - a.createDate);
  const body = list.length ? `<p class="muted">휴지통의 일기는 되살릴 수 있어요. 완전히 지우기는 아이폰 앱에서 해 주세요.</p>
    <div class="rows card-rows">${list.map((d) => `<div class="trash-row">${rowItem(d).replace('<a href', '<div data-href').replace('</a>', '</div>')}<button type="button" class="btn light" data-act="restore" data-id="${esc(d.id)}">되살리기</button></div>`).join('')}</div>`
    : empty('휴지통이 비어 있어요', '지운 일기는 여기에 모여요.');
  return shell('trash', `<header class="page-head"><div class="month-nav"><h1>휴지통</h1><span class="sub">${list.length}개</span></div></header>${body}`);
}

// ---------- 화면: 검색 ----------
function matches(d, q) {
  const s = q.toLowerCase();
  return [d.title, d.body, ...d.tags, ...d.places].some((x) => x && x.toLowerCase().includes(s));
}
function viewSearch(params) {
  const q = (params.get('q') || '').trim();
  const mine = q ? diaries().filter((d) => matches(d, q)) : [];
  const recentTags = [...new Set(diaries().flatMap((d) => d.tags))].slice(0, 8);
  const body = !q
    ? `<div class="chips">${recentTags.map((t) => `<a class="chip" href="#/search?q=${encodeURIComponent(t)}">#${esc(t)}</a>`).join('')}</div>${empty('무엇을 찾을까요?', '제목, 본문, 태그, 장소에서 찾아요.')}`
    : mine.length ? `<div class="rows card-rows">${mine.map((d) => rowItem(d, q)).join('')}</div>`
      : empty(`‘${esc(q)}’ 일기가 없어요`, journalList().length ? `${esc(journalName(state.journal))}에는 없어요. 다른 낱말로 찾아보세요.` : '다른 낱말로 찾아보세요.');
  return shell('search', `
    <header class="page-head"><div class="month-nav"><h1>검색</h1>${q ? `<span class="sub">‘${esc(q)}’ ${mine.length}개</span>` : ''}</div>${searchBox(q)}</header>
    ${body}`);
}

// ---------- 화면: 일기 보기 ----------
function viewDetail(id, params) {
  const d = byId(id);
  if (!d) return shell('home', empty('일기를 찾을 수 없어요', '지워졌거나 아직 받는 중일 수 있어요.', '<a class="btn dark" href="#/list">모든 일기로</a>'));
  const p = parts(d);
  const list = diaries();
  const at = list.findIndex((x) => x.id === d.id);
  const newer = at > 0 ? list[at - 1] : null, older = at >= 0 && at < list.length - 1 ? list[at + 1] : null;
  const k = Math.min(Number(params.get('m')) || 0, Math.max(0, d.media.length - 1));
  const cur = d.media[k];
  const mediaMain = cur ? (cur.isVideo
    ? `<video src="${esc(cur.url)}" controls playsinline preload="metadata"></video>`
    : `<img src="${esc(cur.url)}" alt="" role="presentation">`) : '';
  const chips = [
    EMOJI[d.emoji] ? `<span class="info-chip"><span class="emo" aria-hidden="true">${EMOJI[d.emoji][0]}</span>${EMOJI[d.emoji][1]}</span>` : '',
    d.weather && (weatherIcon(d) || weatherDesc(d)) ? `<span class="info-chip">${weatherIcon(d)}${esc(weatherDesc(d))}${d.weather.temperature ? ` ${esc(d.weather.temperature)}°` : ''}</span>` : '',
  ].join('');
  const paras = d.body.split(/\n{2,}/).map((x) => `<p>${esc(x).replace(/\n/g, '<br>')}</p>`).join('');
  return shell('home', `
    <header class="page-head">
      <div class="month-nav">
        <a href="#/list/${p.y}-${p.m}" class="back-link">${I.back}${p.m}월 일기</a>
        <span class="vbar" aria-hidden="true"></span>
        ${older ? `<a class="text-link" href="#/d/${encodeURIComponent(older.id)}">‹ 이전 일기</a>` : ''}
        ${newer ? `<a class="text-link" href="#/d/${encodeURIComponent(newer.id)}">다음 일기 ›</a>` : ''}
      </div>
      <div class="head-tools">
        ${d.isDeleted ? `<button type="button" class="btn light" data-act="restore" data-id="${esc(d.id)}">되살리기</button>` : `
        <button type="button" class="sq-btn ${d.isFavorite ? 'on' : ''}" data-act="fav" data-id="${esc(d.id)}" aria-pressed="${d.isFavorite}" aria-label="${d.isFavorite ? '즐겨보는 일기에서 빼기' : '즐겨보는 일기에 넣기'}">${d.isFavorite ? I.heartFill : I.heart}</button>
        <div class="menu-wrap"><button type="button" class="sq-btn" data-act="more" aria-haspopup="menu" aria-expanded="false" aria-label="더 보기">${I.more}</button>
          <div class="menu" role="menu" hidden><button type="button" role="menuitem" data-act="trash" data-id="${esc(d.id)}">${I.trash}휴지통으로</button></div></div>
        <a class="btn dark" href="#/edit/${encodeURIComponent(d.id)}">${I.pen}고치기</a>`}
      </div>
    </header>
    <article class="card detail ${cur ? '' : 'no-media'}">
      ${cur ? `<div class="det-media">
        <div class="det-main" role="img" aria-label="${esc(d.title || '제목 없음')} ${cur.isVideo ? '동영상' : '사진'} ${k + 1}">${mediaMain}
          ${d.media.length > 1 ? `<span class="det-count">${k + 1}/${d.media.length}</span>` : ''}
          ${!cur.isVideo ? `<button type="button" class="det-zoom" data-act="zoom" data-src="${esc(cur.url)}" aria-label="크게 보기">${I.expand}</button>` : ''}
        </div>
        ${d.media.length > 1 ? `<div class="thumbs">${d.media.map((mm, i) => `<a href="#/d/${encodeURIComponent(d.id)}?m=${i}" class="thumb ${i === k ? 'on' : ''}" aria-label="${mm.isVideo ? '동영상' : '사진'} ${i + 1}" ${i === k ? 'aria-current="true"' : ''}>
          ${mm.isVideo ? `<video src="${esc(mm.url)}#t=0.1" muted playsinline preload="metadata"></video><span class="vid">${I.play}</span>` : `<img src="${esc(mm.url)}" alt="" loading="lazy">`}</a>`).join('')}</div>` : ''}
      </div>` : ''}
      <div class="det-text">
        <div class="det-head">
          ${journalList().length ? `<span class="j-chip">${esc(journalName(journalOf(d)))}</span>` : ''}
          <h1>${esc(d.title || '제목 없음')}</h1>
          <span class="det-date">${fullDate(p)} · ${timeText(p)}</span>
        </div>
        ${chips ? `<div class="info-chips">${chips}</div>` : ''}
        <div class="det-body">${paras || '<p class="muted">본문이 없어요.</p>'}</div>
        ${d.tags.length || d.places.length ? `<div class="det-foot">
          ${d.tags.length ? `<div class="foot-line">${I.tag}${d.tags.map((t) => `<a href="#/tags?k=${encodeURIComponent('#' + t)}">#${esc(t)}</a>`).join(' ')}</div>` : ''}
          ${d.places.length ? `<div class="foot-line">${I.place}${d.places.map((pl) => `<a href="#/places?p=${encodeURIComponent(pl)}">${esc(pl)}</a>`).join(', ')}</div>` : ''}
        </div>` : ''}
      </div>
    </article>`);
}

// ---------- 화면: 쓰기 · 고치기 ----------
function dateValue(p) { return `${p.y}-${String(p.m).padStart(2, '0')}-${String(p.d).padStart(2, '0')}`; }
function startEditor(id, params) {
  const d = id ? byId(id) : null;
  if (id && !d) return null;
  if (state.editor && state.editor.id === (id || null) && state.editor.key === location.hash) return state.editor;
  const t = new Date();
  const p = d ? parts(d) : { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate() };
  const pre = params.get('d');
  state.editor = {
    id: id || null, key: location.hash,
    date: pre && !d ? pre : dateValue(p),
    title: d?.title || '', body: d?.body || '', emoji: d?.emoji || '', isFavorite: d?.isFavorite || false,
    journalId: d ? journalOf(d) : state.journal,
    media: d ? d.media.map((m) => ({ keep: m.index, url: m.url, isVideo: m.isVideo })) : [],
    rich: null, saving: false, dirty: false,
  };
  if (d && !isDemo) store.hasRichText(d.id).then((r) => { if (state.editor?.id === d.id) { state.editor.rich = r; const n = $('#rich-note'); if (n) n.hidden = !r; } }).catch(() => {});
  return state.editor;
}
function mediaLimit() { return state.pro ? CONFIG.proMediaLimit : CONFIG.freeMediaLimit; }
function editorMedia(ed) {
  const limit = mediaLimit();
  const canAdd = ed.media.length < limit;
  const tiles = ed.media.map((m, i) => `<div class="ed-tile">
      ${m.isVideo ? `<video src="${esc(m.url)}#t=0.1" muted playsinline preload="metadata"></video><span class="vid">${I.play}</span>` : `<img src="${esc(m.url)}" alt="${i === 0 ? '표지 사진' : `사진 ${i + 1}`}">`}
      ${i === 0 ? '<span class="cover-tag">표지</span>' : `<button type="button" class="to-cover" data-act="cover" data-i="${i}">표지로</button>`}
      <button type="button" class="rm" data-act="rm" data-i="${i}" aria-label="${m.isVideo ? '동영상' : '사진'} ${i + 1} 빼기">${I.close}</button></div>`).join('');
  const addTile = canAdd
    ? `<label class="ed-add"><input type="file" accept="image/*" multiple data-act="pick" class="sr">${I.plus}<span>사진 추가</span></label>`
    : `<div class="ed-locked" aria-disabled="true">${I.lock}<span>${state.pro ? `${limit}개까지` : '무료는<br>3장까지'}</span></div>`;
  return `<div class="ed-media" id="ed-media">${tiles}${addTile}</div>
    ${state.pro ? '<p class="small">동영상은 아이폰 앱에서 올릴 수 있어요. 웹에서는 보기만 돼요.</p>'
      : `<p class="small pro-line"><span class="chip-pro">PRO</span>일기 하나에 사진·동영상을 ${CONFIG.proMediaLimit}개까지 붙일 수 있어요. PRO는 아이폰 앱 › 설정에서 시작할 수 있어요.</p>`}`;
}
function viewEditor(id, params) {
  const ed = startEditor(id, params);
  if (!ed) return viewDetail(id, params);
  const [yy, mm, dd] = ed.date.split('-').map(Number);
  const w = new Date(yy, mm - 1, dd).getDay();
  const closeHref = ed.id ? `#/d/${encodeURIComponent(ed.id)}` : '#/home';
  return shell('none', `
    <form class="editor" data-form="editor" novalidate>
      <header class="ed-head">
        <a href="${closeHref}" class="back-link" data-act="close-editor">${I.close}닫기</a>
        <label class="date-pick"><span class="sr">날짜</span><span id="date-text">${yy}년 ${mm}월 ${dd}일 ${WD[w]}</span>${I.chevD}
          <input type="date" name="date" value="${esc(ed.date)}" max="${dateValue({ y: new Date().getFullYear() + 1, m: 12, d: 31 })}"></label>
        <div class="ed-save"><span class="small">저장하면 아이폰에도 보여요</span>
          <button type="submit" class="btn dark" ${ed.saving ? 'disabled' : ''}>${ed.saving ? '저장하는 중…' : `${I.check}저장`}</button></div>
      </header>
      <div role="note" class="rich-note" id="rich-note" ${ed.rich ? '' : 'hidden'}>
        <span aria-hidden="true">!</span><p>아이폰에서 꾸민 글자 모양(<b>굵게</b>·<i>기울임</i>·색)이 있으면, 웹에서 글을 고쳐 저장할 때 모양은 사라지고 글자만 남아요. 모양을 지키려면 아이폰 앱에서 고쳐 주세요.</p>
      </div>
      <section class="card ed-card">
        <div class="ed-block">
          <div class="ed-row"><h2>사진 / 비디오 <span class="cnt">${ed.media.length}/${mediaLimit()}</span></h2><span class="small">사진을 끌어다 놓아도 돼요 · 첫 사진이 표지</span></div>
          <div id="ed-media-wrap">${editorMedia(ed)}</div>
        </div>
        <hr>
        <div class="field"><label for="title">제목</label><input id="title" name="title" type="text" value="${esc(ed.title)}" placeholder="제목" maxlength="200"></div>
        <div class="ed-chips" role="group" aria-label="일기 정보">
          <div class="menu-wrap"><button type="button" class="chip-btn" data-act="emoji-menu" aria-haspopup="true" aria-expanded="false">${EMOJI[ed.emoji] ? `<span class="emo">${EMOJI[ed.emoji][0]}</span>${EMOJI[ed.emoji][1]}` : '기분'}</button>
            <div class="menu emoji-menu" hidden>${Object.entries(EMOJI).map(([k, [g, n]]) => `<button type="button" data-act="emoji" data-k="${k}" aria-pressed="${ed.emoji === k}" title="${n}"><span class="emo">${g}</span><span>${n}</span></button>`).join('')}
              ${ed.emoji ? '<button type="button" data-act="emoji" data-k="" class="clear">기분 빼기</button>' : ''}</div></div>
          <button type="button" class="chip-btn ${ed.isFavorite ? 'on' : ''} ${state.pro ? '' : 'locked'}" data-act="ed-fav" aria-pressed="${ed.isFavorite}">${ed.isFavorite ? I.heartFill : I.heart}즐겨보는 일기${state.pro ? '' : I.pro}</button>
          ${journalList().length ? `<div class="select chip-sel"><label for="ed-journal" class="sr">일기장</label><select id="ed-journal" name="journal">
            <option value="" ${ed.journalId === '' ? 'selected' : ''}>일기장: ${esc(defaultJournalName())}</option>
            ${journalList().map((j) => `<option value="${esc(j.id)}" ${ed.journalId === j.id ? 'selected' : ''}>일기장: ${esc(j.name)}</option>`).join('')}</select>${I.chevD}</div>` : ''}
        </div>
        <div class="field"><label for="body">본문</label><textarea id="body" name="body" rows="10" placeholder="오늘은 어떤 하루였나요?">${esc(ed.body)}</textarea>
          <span class="small count" id="body-count">${ed.body.length}자</span></div>
        ${ed.id ? '<p class="small muted">날씨·태그·장소는 아이폰 앱에서 바꿀 수 있어요. 웹에서 저장해도 그대로 남아요.</p>' : ''}
      </section>
    </form>`);
}

async function addFiles(files) {
  const ed = state.editor;
  if (!ed) return;
  const imgs = [...files].filter((f) => f.type.startsWith('image/'));
  if (files.length && !imgs.length) { toast('동영상은 아이폰 앱에서 올릴 수 있어요.'); return; }
  const room = mediaLimit() - ed.media.length;
  if (room <= 0) { toast(state.pro ? '더 붙일 수 없어요.' : '무료는 사진 3장까지 붙일 수 있어요.'); return; }
  if (imgs.length > room) toast(state.pro ? `${room}장만 더 붙일 수 있어요.` : `무료는 3장까지라 ${room}장만 붙였어요.`);
  for (const f of imgs.slice(0, room)) {
    try {
      const blob = await toJpeg(f);
      ed.media.push({ blob, url: URL.createObjectURL(blob), isVideo: false });
    } catch { toast('이 사진은 열 수 없어요.'); }
  }
  ed.dirty = true;
  $('#ed-media-wrap').innerHTML = editorMedia(ed);
  $('.ed-row .cnt').textContent = `${ed.media.length}/${mediaLimit()}`;
}

async function saveEditor(form) {
  const ed = state.editor;
  if (!ed || ed.saving) return;
  ed.title = form.title.value.trim();
  ed.body = form.body.value.replace(/\s+$/, '');
  if (!ed.title && !ed.body && !ed.media.length) { toast('제목이나 본문을 써 주세요.'); return; }
  const [y, m, d] = ed.date.split('-').map(Number);
  const prev = ed.id ? byId(ed.id) : null;
  let date;
  if (prev && dateValue(parts(prev)) === ed.date) date = prev.createDate;
  else { const pp = prev ? parts(prev) : null; const n = new Date(); date = new Date(y, m - 1, d, pp ? pp.h : n.getHours(), pp ? pp.min : n.getMinutes()); }
  const input = { date, title: ed.title, body: ed.body, emoji: ed.emoji, isFavorite: ed.isFavorite, journalId: ed.journalId };
  const media = { keep: ed.media.filter((x) => x.keep !== undefined).map((x) => x.keep), add: ed.media.filter((x) => x.blob).map((x) => x.blob) };
  if (ed.media[0]) media.first = ed.media[0].keep !== undefined ? { keep: ed.media[0].keep } : { add: ed.media.filter((x) => x.blob).indexOf(ed.media[0]) };
  ed.saving = true;
  const btn = form.querySelector('[type=submit]');
  btn.disabled = true; btn.textContent = media.add.length ? '사진 올리는 중…' : '저장하는 중…';
  try {
    const saved = ed.id ? await store.updateDiary(ed.id, input, media) : await store.createDiary(input, media);
    state.editor = null;
    await refresh({ quiet: true });
    toast(ed.id ? '고쳤어요. 아이폰 앱에도 곧 보여요.' : '저장했어요. 아이폰 앱에도 곧 보여요.');
    location.hash = `#/d/${encodeURIComponent(saved.id)}`;
  } catch (e) {
    console.error(e);
    ed.saving = false;
    btn.disabled = false; btn.innerHTML = `${I.check}저장`;
    const code = String(e?.ckErrorCode || e?.serverErrorCode || e?.code || '');
    toast(/CONFLICT|ATOMIC/i.test(code) ? '다른 기기에서 먼저 고쳤어요. 새로 고친 뒤 다시 해 주세요.'
      : /QUOTA/i.test(code) ? 'iCloud 저장 공간이 모자라요.' : '저장하지 못했어요. 인터넷 연결을 확인하고 다시 해 주세요.');
  }
}

// ---------- 로그인 · 준비 화면 ----------
function viewLogin({ noToken = false, error = '' } = {}) {
  return `<div class="login">
    <header class="login-head"><div class="brand"><span class="logo" aria-hidden="true"><i></i><i></i></span><span>카드 다이어리</span><span class="badge-web">웹</span></div>
      <a href="https://carddiary.dreamkit.me/" class="text-link">아이폰 앱 보기</a></header>
    <main class="login-main">
      <section class="login-hero">
        <h1>아이폰에 쓴 일기,<br>컴퓨터에서도 이어서.</h1>
        <p>카드 다이어리 앱의 iCloud 일기를 그대로 불러와요.<br>큰 화면에서 편하게 읽고, 키보드로 길게 써 보세요.</p>
      </section>
      <section class="card login-card" aria-labelledby="login-title">
        <div><h2 id="login-title">로그인</h2><p class="muted">아이폰에서 쓰는 Apple 계정으로 로그인해요.</p></div>
        ${noToken ? `<div class="notice">웹 버전 연결을 준비하고 있어요. 지금은 예시 일기로 둘러볼 수 있어요.</div>
          <a class="btn dark big" href="?demo#/home">예시 일기로 둘러보기</a>`
          : `<div id="apple-sign-in-button" class="apple-btn"></div>`}
        ${error ? `<div class="notice err">${esc(error)}</div>` : ''}
        <ul class="login-points">
          <li>${I.cloud}<span>아이폰 앱과 같은 iCloud 일기를 보여 줘요. 여기서 쓴 일기도 앱에 바로 보여요.</span></li>
          <li>${I.lock}<span>일기는 내 iCloud에만 저장돼요. 카드 다이어리 서버에는 남지 않아요.</span></li>
        </ul>
        <div class="help-box"><strong>로그인이 안 되거나 일기가 비어 있나요?</strong>
          <p>아이폰 설정 › 내 이름 › iCloud에서 ‘웹에서 iCloud 데이터 접근’을 켜고, 카드 다이어리 앱을 한 번 열어 동기화해 주세요.</p></div>
      </section>
    </main>
    <footer class="login-foot"><a href="https://carddiary.dreamkit.me/privacy/">개인정보 처리방침</a><span>© Dreamkit</span></footer>
  </div>`;
}
async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function viewBlocked(code) {
  return `<div class="login"><main class="login-main">
    <section class="card login-card" aria-labelledby="blocked-title">
      <div><h2 id="blocked-title">아직 준비 중이에요</h2><p class="muted">카드 다이어리 웹은 지금 정해진 계정으로만 시험하고 있어요. 곧 모두 쓸 수 있게 열게요.</p></div>
      <div class="help-box"><strong>계정 번호</strong><p>${esc(code)}</p></div>
      <button type="button" class="btn dark big" data-act="signout">로그아웃</button>
    </section></main></div>`;
}
function viewLoading(text = 'iCloud에서 일기를 받는 중…') {
  return `<div class="loading" role="status"><span class="spinner" aria-hidden="true"></span><p id="load-text">${text}</p></div>`;
}

// ---------- 주소 → 화면 ----------
function route() {
  const raw = location.hash.replace(/^#\/?/, '') || 'home';
  const [path, qs = ''] = raw.split('?');
  const [name, arg] = [path.split('/')[0], decodeURIComponent(path.split('/').slice(1).join('/'))];
  const params = new URLSearchParams(qs);
  if (name !== 'write' && name !== 'edit') state.editor = null;
  switch (name) {
    case 'list': return viewList(arg, params);
    case 'cal': return viewCal(arg, params);
    case 'fav': return viewFav();
    case 'all': return viewAll();
    case 'media': return viewMedia();
    case 'places': case 'mood': case 'weather': case 'tags': return viewGroup(name, params);
    case 'trash': return viewTrash();
    case 'search': return viewSearch(params);
    case 'd': return viewDetail(arg, params);
    case 'write': return viewEditor(null, params);
    case 'edit': return viewEditor(arg, params);
    default: return viewHome(params);
  }
}
function render({ keepScroll = false } = {}) {
  if (!state.data) return;
  const y = window.scrollY;
  const prevStrip = keepScroll ? document.querySelector('.months')?.scrollLeft : undefined;
  $('#app').innerHTML = route();
  const h = state.editor ? (state.editor.id ? '일기 고치기' : '새 일기') : (document.querySelector('.main h1')?.textContent || '').trim();
  document.title = `${h || '홈'} · 카드 다이어리 웹`;
  if (keepScroll) window.scrollTo(0, y);
  // 이미 받아 둔(캐시) 사진은 바로 보이게
  document.querySelectorAll('#app img').forEach((i) => { if (i.complete && i.naturalWidth && i.src !== BLANK) i.classList.add('ok'); });
  // 폰 화면 홈: 앱처럼 달 카드를 옆으로 넘기고, 처음엔 이번 달(없으면 마지막 달)이 가운데
  const strip = document.querySelector('.months');
  if (strip && prevStrip) strip.scrollLeft = prevStrip;
  else if (strip && matchMedia('(max-width: 600px)').matches) {
    const cur = strip.querySelector('.month.now') || strip.lastElementChild;
    const a = cur.getBoundingClientRect(), b = strip.getBoundingClientRect();
    strip.scrollLeft += a.left - b.left - (b.width - a.width) / 2;
  }
}

// ---------- 동기화 ----------
async function refresh({ quiet = false, full = false } = {}) {
  if (state.syncing) return;
  state.syncing = true;
  const st = $('#sync-text'); if (st) st.textContent = syncText();
  try {
    const data = await store.sync({ full, onProgress: (n) => { const t = $('#load-text'); if (t) t.textContent = `iCloud에서 일기를 받는 중… ${n}개`; } });
    state.syncing = false;
    state.syncedAt = data.syncedAt;
    const changed = data.changed || !state.data;
    state.data = data;
    if (state.journal !== '' && !data.journals.some((j) => j.id === state.journal)) state.journal = '';
    if (changed && !state.editor) render({ keepScroll: true });
  } catch (e) {
    state.syncing = false;
    console.error(e);
    if (e?.code === 'NO_ZONE') {
      state.data = state.data || { diaries: [], trash: [], months: [], journals: [], mine: {} };
      render();
      toast('이 iCloud에는 아직 카드 다이어리 일기가 없어요. 아이폰 앱에서 iCloud 동기화를 켜 주세요.');
    } else if (!quiet) toast('iCloud와 연결하지 못했어요. 잠시 뒤 다시 해 볼게요.');
  }
  const st2 = $('#sync-text'); if (st2) st2.textContent = syncText();
}

// ---------- 이벤트 ----------
// 사진·동영상이 안 열릴 때:
// 1) 애플 사진 서버(icloud-content)가 처음 요청을 가끔 421 로 거절한다 → 한 번 다시 불러온다.
// 2) 그래도 안 되면 브라우저 사본에 남은 사진 주소가 만료된 것 → 그 일기(또는 달 카드) 레코드만 iCloud 에서 새로 받아 다시 그린다.
const stale = { diary: new Set(), month: new Set(), tried: new Set(), timer: 0 };
// 주소 끝의 '#t=0.1'(동영상 첫 장면)·'&_r=…'(다시 불러오기 표시)를 뗀 원래 주소
const bareURL = (u) => String(u || '').replace(/#.*$/, '').replace(/&_r=\d+$/, '');
function ownerOf(url) {
  const u = bareURL(url);
  for (const d of [...(state.data?.diaries || []), ...(state.data?.trash || [])]) {
    if (d.media.some((m) => m.url === u) || d.cover?.url === u) return ['diary', d.id];
  }
  const m = [...(state.data?.months || []), ...(state.data?.journals || [])].find((x) => x.coverURL === u);
  return m ? ['month', m.id] : null;
}
function queueRefresh(kind, id) {
  if (stale.tried.has(id)) return; // 한 번 새로 받아도 안 되면 더 하지 않는다
  stale.tried.add(id); stale[kind].add(id);
  clearTimeout(stale.timer);
  stale.timer = setTimeout(async () => {
    const d = [...stale.diary], m = [...stale.month];
    stale.diary.clear(); stale.month.clear();
    try {
      let data = null;
      if (d.length) data = await store.refreshRecords(d, 'diary');
      if (m.length) data = (await store.refreshRecords(m, 'month')) || data;
      if (data) { state.data = { ...state.data, ...data }; if (!state.editor) render({ keepScroll: true }); }
    } catch (err) { console.error(err); }
  }, 300);
}
document.addEventListener('error', (e) => {
  const el = e.target;
  if (!(el instanceof HTMLImageElement || el instanceof HTMLVideoElement)) return;
  const src = el.currentSrc || el.src;
  if (!src || !src.includes('icloud-content.com')) return;
  const n = Number(el.dataset.retry || 0);
  if (el instanceof HTMLImageElement) el.src = BLANK; // 다시 불러오는 동안 깨진 그림 대신 뼈대만 보이게
  if (n === 0) {
    el.dataset.retry = '1';
    setTimeout(() => { el.src = bareURL(src) + '&_r=' + Date.now() + (el instanceof HTMLVideoElement ? '#t=0.1' : ''); }, 400);
    return;
  }
  const owner = ownerOf(src);
  if (owner && !stale.tried.has(owner[1])) queueRefresh(owner[0], owner[1]);
  else el.classList.add('bad'); // 새로 받아도 안 되면 빈 회색 칸으로
}, true);
// 사진·동영상 첫 장면이 다 불러와지면 뼈대(반짝이는 회색) 걷기
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const markLoaded = (e) => { const el = e.target; if ((el instanceof HTMLImageElement && el.src !== BLANK) || el instanceof HTMLVideoElement) el.classList.add('ok'); };
document.addEventListener('load', markLoaded, true);
document.addEventListener('loadeddata', markLoaded, true);
document.addEventListener('loadedmetadata', markLoaded, true); // 사파리는 첫 장면(loadeddata)을 늦게 알릴 때가 있다
document.addEventListener('click', async (e) => {
  const t = e.target.closest('[data-act]');
  // 메뉴 바깥을 누르면 닫는다
  if (!t || !t.closest('.menu-wrap')) document.querySelectorAll('.menu:not([hidden])').forEach((m) => { m.hidden = true; m.previousElementSibling?.setAttribute('aria-expanded', 'false'); });
  if (!t) return;
  const act = t.dataset.act;
  const ed = state.editor;
  switch (act) {
    case 'menu': document.body.classList.toggle('nav-open'); break;
    case 'sync': refresh(); break;
    case 'signout':
      if (confirm('로그아웃할까요? 이 브라우저에 둔 일기 사본도 지워요.')) { await store.signOut(); location.href = location.pathname; }
      break;
    case 'sort': state.sortOld = !state.sortOld; render(); break;
    case 'more': case 'emoji-menu': {
      const m = t.nextElementSibling; m.hidden = !m.hidden; t.setAttribute('aria-expanded', String(!m.hidden));
      if (!m.hidden) m.querySelector('button')?.focus();
      break;
    }
    case 'fav': {
      const d = byId(t.dataset.id);
      if (!state.pro && !d.isFavorite) { toast('즐겨보는 일기는 PRO 기능이에요. 아이폰 앱 › 설정에서 시작할 수 있어요.'); break; }
      t.disabled = true;
      try { await store.setFavorite(d.id, !d.isFavorite); await refresh({ quiet: true }); render({ keepScroll: true }); toast(d.isFavorite ? '즐겨보는 일기에서 뺐어요.' : '즐겨보는 일기에 넣었어요.'); }
      catch (err) { console.error(err); toast('바꾸지 못했어요. 다시 해 주세요.'); t.disabled = false; }
      break;
    }
    case 'trash': {
      const d = byId(t.dataset.id);
      if (!confirm('이 일기를 휴지통으로 옮길까요? 휴지통에서 되살릴 수 있어요.')) break;
      try { await store.moveToTrash(d.id); await refresh({ quiet: true }); const p = parts(d); location.hash = `#/list/${p.y}-${p.m}`; toast('휴지통으로 옮겼어요.'); }
      catch (err) { console.error(err); toast('옮기지 못했어요. 다시 해 주세요.'); }
      break;
    }
    case 'restore': {
      t.disabled = true;
      try { await store.restore(t.dataset.id); await refresh({ quiet: true }); render({ keepScroll: true }); toast('되살렸어요.'); }
      catch (err) { console.error(err); toast('되살리지 못했어요. 다시 해 주세요.'); t.disabled = false; }
      break;
    }
    case 'viewer': openViewer(Number(t.dataset.i)); break;
    case 'otd': openOtd(); break;
    case 'jp-toggle': {
      const list = t.nextElementSibling; const open = list.hidden;
      list.hidden = !open; t.setAttribute('aria-expanded', String(open));
      if (open) (list.querySelector('.on') || list.firstElementChild).focus();
      break;
    }
    case 'jp-pick': pickJournal(t.dataset.id); break;
    case 'pro-info': toast(state.pro ? 'PRO 사용 중이에요. 사진 20장·동영상까지 쓸 수 있어요.' : 'PRO는 아이폰 앱 › 설정에서 시작할 수 있어요. 시작하면 웹에도 바로 적용돼요.'); break;
    case 'month-opt': openMonthSheet(Number(t.dataset.y), Number(t.dataset.m)); break;
    case 'zoom': {
      const box = document.createElement('div');
      box.className = 'lightbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', '사진 크게 보기');
      box.innerHTML = `<img src="${esc(t.dataset.src)}" alt=""><button type="button" class="lb-close" aria-label="닫기">${I.close}</button>`;
      box.addEventListener('click', () => box.remove());
      document.body.appendChild(box); box.querySelector('button').focus();
      break;
    }
    // 쓰기 화면
    case 'emoji': ed.emoji = t.dataset.k; ed.dirty = true; syncEditorFields(); render(); break;
    case 'ed-fav':
      if (!state.pro && !ed.isFavorite) { toast('즐겨보는 일기는 PRO 기능이에요. 아이폰 앱 › 설정에서 시작할 수 있어요.'); break; }
      ed.isFavorite = !ed.isFavorite; ed.dirty = true; syncEditorFields(); render(); break;
    case 'rm': ed.media.splice(Number(t.dataset.i), 1); ed.dirty = true; $('#ed-media-wrap').innerHTML = editorMedia(ed); $('.ed-row .cnt').textContent = `${ed.media.length}/${mediaLimit()}`; break;
    case 'cover': { const [x] = ed.media.splice(Number(t.dataset.i), 1); ed.media.unshift(x); ed.dirty = true; $('#ed-media-wrap').innerHTML = editorMedia(ed); break; }
    case 'close-editor':
      syncEditorFields();
      if (ed?.dirty && !confirm('저장하지 않고 닫을까요? 쓴 내용은 사라져요.')) { e.preventDefault(); break; }
      state.editor = null;
      break;
    default: break;
  }
});

// 쓰기 화면의 글자를 상태에 옮겨 둔다 (다시 그려도 남게)
function syncEditorFields() {
  const ed = state.editor; const f = $('[data-form=editor]');
  if (!ed || !f) return;
  if (f.title.value !== ed.title || f.body.value !== ed.body) ed.dirty = true;
  ed.title = f.title.value; ed.body = f.body.value;
  if (f.journal) ed.journalId = f.journal.value;
}

document.addEventListener('input', (e) => {
  if (e.target.id === 'body') { $('#body-count').textContent = `${e.target.value.length}자`; state.editor && (state.editor.dirty = true); }
  if (e.target.id === 'title') state.editor && (state.editor.dirty = true);
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 'journal') { state.journal = t.value; localStorage.setItem('cdw-journal', t.value); render(); }
  if (t.dataset.act === 'pick') { addFiles(t.files); t.value = ''; }
  if (t.name === 'date' && state.editor) {
    state.editor.date = t.value; state.editor.dirty = true;
    const [y, m, d] = t.value.split('-').map(Number);
    $('#date-text').textContent = `${y}년 ${m}월 ${d}일 ${WD[new Date(y, m - 1, d).getDay()]}`;
  }
  if (t.id === 'ed-journal' && state.editor) { state.editor.journalId = t.value; state.editor.dirty = true; }
});
document.addEventListener('submit', (e) => {
  const f = e.target;
  if (f.dataset.form === 'search') { e.preventDefault(); const q = f.q.value.trim(); location.hash = q ? `#/search?q=${encodeURIComponent(q)}` : '#/search'; }
  if (f.dataset.form === 'editor') { e.preventDefault(); saveEditor(f); }
});
// 사진 끌어다 놓기
document.addEventListener('dragover', (e) => { if (state.editor && e.target.closest?.('.ed-card')) { e.preventDefault(); $('.ed-card')?.classList.add('drop'); } });
document.addEventListener('dragleave', (e) => { if (!e.relatedTarget || !e.relatedTarget.closest?.('.ed-card')) $('.ed-card')?.classList.remove('drop'); });
document.addEventListener('drop', (e) => { if (state.editor && e.target.closest?.('.ed-card')) { e.preventDefault(); $('.ed-card')?.classList.remove('drop'); addFiles(e.dataTransfer.files); } });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { document.querySelector('.lightbox')?.remove(); document.body.classList.remove('nav-open'); }
  if ((e.metaKey || e.ctrlKey) && e.key === 's' && state.editor) { e.preventDefault(); $('[data-form=editor]')?.requestSubmit(); }
});
window.addEventListener('beforeunload', (e) => { if (state.editor?.dirty) { e.preventDefault(); e.returnValue = ''; } });

window.addEventListener('hashchange', () => {
  if (state.editor && !location.hash.startsWith('#/write') && !location.hash.startsWith('#/edit')) state.editor = null;
  document.body.classList.remove('nav-open');
  render();
  window.scrollTo(0, 0);
  $('#main')?.focus({ preventScroll: true });
});
// 다른 창에 다녀오면 바뀐 것만 받는다
window.addEventListener('focus', () => { if (state.data && !state.editor && Date.now() - (state.syncedAt?.getTime() || 0) > 60_000) refresh({ quiet: true }); });
setInterval(() => { const st = $('#sync-text'); if (st) st.textContent = syncText(); }, 30_000);

// ---------- 시작 ----------
async function boot() {
  const app = $('#app');
  app.innerHTML = viewLoading('여는 중…');
  let signedIn = false;
  try {
    ({ signedIn } = await store.init());
  } catch (e) {
    console.error(e);
    app.innerHTML = viewLogin(e?.code === 'NO_TOKEN' ? { noToken: true } : { error: 'iCloud에 연결하지 못했어요. 잠시 뒤 다시 열어 주세요.' });
    return;
  }
  if (!signedIn) {
    app.innerHTML = viewLogin();
    await store.showSignIn();
    await store.whenSignedIn();
    app.innerHTML = viewLoading();
  }
  store.whenSignedOut().then(() => { location.href = location.pathname; });
  // 시험 기간: 정한 계정만 들어온다 (config.js allowedUserHashes)
  if (store.kind === 'cloudkit' && CONFIG.allowedUserHashes?.length) {
    const hash = await sha256(await store.userRecordName());
    if (!CONFIG.allowedUserHashes.includes(hash)) { app.innerHTML = viewBlocked(hash.slice(0, 12)); return; }
  }
  await loadPro();
  const cached = await store.loadCached().catch(() => null);
  if (cached) {
    state.data = cached; render();
    // 사본의 사진 주소가 1시간 넘게 묵었으면 먼저 사진 주소만 새로 받아 다시 그린다 (만료된 주소로 사진이 깨지지 않게)
    if (store.urlsStale()) {
      try { const fresh = await store.refreshAssetURLs(); if (fresh) { state.data = { ...state.data, ...fresh }; if (!state.editor) render({ keepScroll: true }); } } catch (err) { console.error(err); }
    }
    refresh({ quiet: true });
  }
  else { app.innerHTML = viewLoading(); await refresh(); if (!state.data) app.innerHTML = viewLogin({ error: 'iCloud 일기를 받지 못했어요. 새로 고쳐 다시 해 주세요.' }); }
}
boot();

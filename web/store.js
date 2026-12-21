// 데이터 층: 사용자의 iCloud(CloudKit 개인 저장소)를 직접 읽고 쓴다. 우리 서버는 거치지 않는다 (사진 중계만 예외).
// 앱(iOS)의 구조를 그대로 따른다 — App-CardDiary CardDiary/Realm/SyncHelper.swift, CloudKitEngine.swift, DiaryCream.swift 참고.
//   DiaryCreamsZone : DiaryCream (일기)
//   MonthCreamsZone : MonthCream (기본 일기장 달 카드 표지, 이름 "연-월"), JournalMonthCream (다른 일기장 달 카드 표지,
//     이름 "<일기장 번호>_연-월", 2026-12-21 앱 12.1.3~), JournalCream (일기장), MineStruct (내 프로필 = 기본 일기장 이름·사진)
//   DiaryCream 칸: content(JSON {title, content}), contentData(아이폰 꾸민 글자), createDate, timeZone, modifyDate,
//     emoji, isFavorite, weather(JSON), location(JSON, 첫 장소), extraLocations(JSON 배열), tags("a,b"), coverIndex,
//     isDeleted(휴지통), journalId(빈칸 = 기본 일기장), assetFlags(JSON {flags:{photoN: 2001년 기준 초}}),
//     photo0~29 (사진·동영상 파일) + photoN_CreamAsset (파일 이름, 동영상은 .mp4 로 끝남)
// 웹에서 글을 고치면 contentData 를 비운다 → 앱은 content 의 글자를 보여 준다 (굵게·기울임은 사라짐).
import { CONFIG } from './config.js';
import { cacheGet, cacheSet, cacheClear } from './cache.js';

const SWIFT_REF_DATE = 978307200; // 2001-01-01 (Swift JSONEncoder 기본 날짜 기준)
const swiftNow = () => Date.now() / 1000 - SWIFT_REF_DATE;

const SLOTS = Array.from({ length: CONFIG.mediaSlots }, (_, i) => i);
const DIARY_KEYS = [
  'id', 'isDeleted', 'createDate', 'timeZone', 'modifyDate', 'content', 'weather', 'location', 'extraLocations',
  'isFavorite', 'emoji', 'coverIndex', 'tags', 'journalId', 'assetFlags',
  ...SLOTS.flatMap((i) => [`photo${i}`, `photo${i}_CreamAsset`]),
];
const MONTH_KEYS = ['isDeleted', 'coverColor', 'coverImg', 'name', 'memo', 'sortOrder', 'showInAll', 'content', 'avatar', 'journalId'];

// 달 카드는 일기장마다 따로 (2026-12-21, 앱 MonthCenter.cardId 와 같은 규칙).
// 기본 일기장 = "2026-12" (MonthCream, 예전 그대로), 다른 일기장 = "<일기장 번호>_2026-12" (JournalMonthCream).
export function monthCardId(year, month, journalId = '') {
  return journalId ? `${journalId}_${year}-${month}` : `${year}-${month}`;
}
const MONTH_TYPES = ['MonthCream', 'JournalMonthCream'];

function parseJSON(s, fallback) {
  if (!s || typeof s !== 'string') return fallback;
  try { return JSON.parse(s); } catch { return fallback; }
}
const num = (v) => Number(v || 0);
function assetURL(v) {
  if (!v || !v.downloadURL) return null;
  return v.downloadURL.replace('${f}', 'photo');
}
function placeName(p) { return p ? (p.nickName || p.shortLocation || p.city || '') : ''; }

// 사본에 넣을 만큼만 남긴다 (브라우저 저장소에 그대로 들어가는 모양).
function slim(r) { return { recordName: r.recordName, recordType: r.recordType, recordChangeTag: r.recordChangeTag, fields: r.fields }; }

// CloudKit 레코드 → 화면에서 쓰는 일기 객체
export function diaryFromRecord(rec) {
  const f = rec.fields || {};
  const val = (k) => (f[k] ? f[k].value : undefined);
  const content = parseJSON(val('content'), null) || { title: '', content: '' };
  const weather = parseJSON(val('weather'), null);
  let first = parseJSON(val('location'), null);
  if (Array.isArray(first)) first = first[0] || null; // 아주 옛 형식(배열)
  const extra = parseJSON(val('extraLocations'), []);
  const places = [first, ...(Array.isArray(extra) ? extra : [])].map(placeName).filter(Boolean)
    .filter((n, i, a) => a.indexOf(n) === i);
  const media = [];
  for (const i of SLOTS) {
    const url = assetURL(val(`photo${i}`));
    if (!url) continue;
    const path = val(`photo${i}_CreamAsset`) || '';
    media.push({ index: i, url, isVideo: /\.mp4$/i.test(path) });
  }
  const coverIndex = num(val('coverIndex'));
  // 앱과 같이 표지 사진이 맨 앞
  media.sort((a, b) => (a.index === coverIndex ? -1 : b.index === coverIndex ? 1 : a.index - b.index));
  const cover = media.find((p) => !p.isVideo) || null;
  return {
    id: rec.recordName,
    isDeleted: !!num(val('isDeleted')),
    createDate: new Date(num(val('createDate')) || rec.created?.timestamp || Date.now()),
    timeZone: val('timeZone') || undefined,
    modifyDate: new Date(num(val('modifyDate')) || 0),
    title: (content.title || '').trim(),
    body: content.content || '',
    emoji: val('emoji') || '',
    isFavorite: !!num(val('isFavorite')),
    weather: weather && (weather.icon || weather.desc) ? weather : null,
    places,
    tags: (val('tags') || '').split(',').map((t) => t.trim()).filter(Boolean),
    journalId: val('journalId') || '',
    coverIndex,
    media,
    cover,
  };
}

function monthFromRecord(rec) {
  const f = rec.fields || {};
  const val = (k) => (f[k] ? f[k].value : undefined);
  // 일기장 칸이 없으면 기록 이름 앞부분에서 꺼낸다. 기본 일기장 기록(MonthCream)은 늘 기본 일기장
  const name = rec.recordName || '';
  const journalId = rec.recordType === 'JournalMonthCream' ? (val('journalId') || (name.includes('_') ? name.slice(0, name.lastIndexOf('_')) : '')) : '';
  return { id: name, journalId, isDeleted: !!num(val('isDeleted')), coverColor: val('coverColor') || '', coverURL: assetURL(val('coverImg')) };
}
function journalFromRecord(rec) {
  const f = rec.fields || {};
  const val = (k) => (f[k] ? f[k].value : undefined);
  return {
    id: rec.recordName, isDeleted: !!num(val('isDeleted')), name: val('name') || '', memo: val('memo') || '',
    sortOrder: num(val('sortOrder')), showInAll: val('showInAll') === undefined ? true : !!num(val('showInAll')),
    coverURL: assetURL(val('coverImg')),
  };
}
function mineFromRecord(rec) {
  const f = rec.fields || {};
  const c = parseJSON(f.content?.value, null) || {};
  const avatar = f.avatar?.value; // BYTES = base64
  return { name: (c.title || '').trim(), bio: (c.content || '').trim(), avatarURL: avatar ? `data:image/jpeg;base64,${avatar}` : '' };
}

function toData(c) {
  const all = c.diary.recs.filter((r) => r.recordType === 'DiaryCream').map(diaryFromRecord);
  const monthRecs = c.month?.recs || [];
  const months = monthRecs.filter((r) => MONTH_TYPES.includes(r.recordType)).map(monthFromRecord).filter((m) => !m.isDeleted);
  const journals = monthRecs.filter((r) => r.recordType === 'JournalCream').map(journalFromRecord).filter((j) => !j.isDeleted)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  const mineRec = monthRecs.find((r) => r.recordType === 'MineStruct');
  return {
    diaries: all.filter((d) => !d.isDeleted),
    trash: all.filter((d) => d.isDeleted),
    months, journals,
    mine: mineRec ? mineFromRecord(mineRec) : { name: '', bio: '', avatarURL: '' },
  };
}

// 사진을 앱과 비슷한 크기의 JPEG 로 줄인다 (긴 변 2048px).
export async function toJpeg(file, maxSide = 2048, quality = 0.88) {
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * scale);
  const h = Math.round(bmp.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  canvas.getContext('2d').drawImage(bmp, 0, 0, w, h);
  bmp.close?.();
  return new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('jpeg'))), 'image/jpeg', quality));
}

function uuid() {
  return (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0; return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  })).toUpperCase();
}

// 화면 입력 → 바꿀 칸. 새 일기면 앱이 만드는 레코드와 같은 칸·형식 전부.
//   input: { date, title, body, emoji, isFavorite, journalId }
//   media: { keep: [slot index…], add: [Blob…] }  (keep 순서 = 화면 순서, 첫 번째가 표지)
//   prev : 고치는 일기의 지금 레코드 (새 일기면 없음)
function buildFields(id, input, media, prev) {
  const now = Date.now();
  const f = {
    content: { value: JSON.stringify({ title: input.title, content: input.body }) },
    createDate: { value: input.date.getTime(), type: 'TIMESTAMP' },
    modifyDate: { value: now, type: 'TIMESTAMP' },
    emoji: { value: input.emoji || '' },
    isFavorite: { value: input.isFavorite ? 1 : 0 },
  };
  if (!prev) {
    Object.assign(f, {
      id: { value: id },
      isDeleted: { value: 0 },
      timeZone: { value: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Seoul' },
    });
  } else {
    // 웹에서 고치면 아이폰 꾸민 글자(contentData)는 비운다 → 앱이 content 를 보여 준다
    const pv = prev.fields || {};
    const before = parseJSON(pv.content?.value, null) || {};
    if (pv.contentData && (before.title !== input.title || before.content !== input.body)) f.contentData = { value: null };
  }
  // 일기장: 기본 일기장(빈칸)은 칸을 보내지 않는다 (예전 앱과 같은 칸만 올라가게). 다른 일기장 → 기본으로 옮길 땐 빈칸으로.
  if (input.journalId) f.journalId = { value: input.journalId };
  else if (prev?.fields?.journalId?.value) f.journalId = { value: '' };

  // 사진·동영상
  const flags = parseJSON(prev?.fields?.assetFlags?.value, null)?.flags || {};
  const used = new Set(SLOTS.filter((i) => prev?.fields?.[`photo${i}`]?.value));
  const keep = new Set(media.keep);
  const stamp = swiftNow();
  let changed = false;
  for (const i of used) {
    if (keep.has(i)) continue;
    f[`photo${i}`] = { value: null };
    f[`photo${i}_CreamAsset`] = { value: null };
    flags[`photo${i}`] = stamp; // 칸을 바꾼 시각 → 앱이 iCloud 쪽을 새것으로 본다
    changed = true;
  }
  const free = SLOTS.filter((i) => i < CONFIG.webWritableSlots && !keep.has(i));
  const newSlots = [];
  media.add.forEach((blob) => {
    const i = free.shift();
    if (i === undefined) throw Object.assign(new Error('no-slot'), { code: 'NO_SLOT' });
    // 타입 없는 Blob 으로 올려야 사전 확인(CORS preflight)을 피한다
    f[`photo${i}`] = { value: new Blob([blob]) };
    f[`photo${i}_CreamAsset`] = { value: `${id}_${uuid()}` }; // 앱 CreamAsset 파일 이름 규칙 "<일기 id>_<UUID>"
    flags[`photo${i}`] = stamp;
    newSlots.push(i);
    changed = true;
  });
  if (changed) f.assetFlags = { value: JSON.stringify({ flags }) };
  // 표지 = 화면에서 첫 번째. media.first = { keep: 칸 번호 } 또는 { add: 새 사진 순서 }
  const first = media.first || (media.keep.length ? { keep: media.keep[0] } : { add: 0 });
  const coverIndex = first.keep !== undefined ? first.keep : (newSlots[first.add] ?? 0);
  if (!prev || num(prev.fields?.coverIndex?.value) !== coverIndex) f.coverIndex = { value: coverIndex };
  return f;
}

// ---------- CloudKit ----------
class CloudKitStore {
  constructor() { this.kind = 'cloudkit'; }

  async init() {
    if (!CONFIG.apiToken) throw Object.assign(new Error('no-token'), { code: 'NO_TOKEN' });
    await loadScript('https://cdn.apple-cloudkit.com/ck/2/cloudkit.js');
    routePhotoUploadsThroughRelay();
    window.CloudKit.configure({
      locale: navigator.language?.startsWith('ko') ? 'ko-kr' : 'en-us',
      containers: [{
        containerIdentifier: CONFIG.containerIdentifier,
        environment: CONFIG.environment,
        apiTokenAuth: {
          apiToken: CONFIG.apiToken,
          persist: true,
          signInButton: { id: 'apple-sign-in-button', theme: 'black' },
          signOutButton: { id: 'apple-sign-out-button', theme: 'white' },
        },
      }],
    });
    this.container = window.CloudKit.getDefaultContainer();
    this.db = this.container.privateCloudDatabase;
    const user = await this.container.setUpAuth();
    return { signedIn: !!user };
  }

  // 로그인한 애플 계정의 고유 번호 (이 앱 iCloud 안에서만 쓰이는 값)
  async userRecordName() { return (await this.container.setUpAuth())?.userRecordName || ''; }

  // 로그인 버튼이 화면에 붙은 뒤 다시 불러야 애플 버튼이 그려진다.
  async showSignIn() { await this.container.setUpAuth(); }
  // 애플 로그인 창이 닫힌 뒤 신호가 안 올 때가 있어서, 창으로 돌아오면 로그인 상태를 다시 확인한다.
  whenSignedIn() {
    return new Promise((resolve) => {
      let done = false;
      const finish = () => { if (!done) { done = true; window.removeEventListener('focus', check); clearInterval(timer); resolve(); } };
      const check = async () => { try { if (await this.container.setUpAuth()) finish(); } catch { /* 다음에 다시 */ } };
      this.container.whenUserSignsIn().then(finish, () => {});
      window.addEventListener('focus', check);
      const timer = setInterval(() => { if (document.visibilityState === 'visible') check(); }, 4000);
    });
  }
  // 로그아웃하면 이 브라우저에 둔 일기 사본도 지운다.
  whenSignedOut() { return this.container.whenUserSignsOut().then(() => cacheClear()); }
  async signOut() {
    // 애플이 그려 주는 로그아웃 버튼을 눌러야 세션이 정리된다.
    const btn = document.querySelector('#apple-sign-out-button a, #apple-sign-out-button div, #apple-sign-out-button');
    btn?.click();
    await cacheClear();
  }

  // 한 존의 기록을 받는다. syncToken 을 주면 그 뒤로 바뀐 것만 온다 (지워진 것은 deleted 표시로).
  async fetchZone(zoneName, desiredKeys, onPage, fromToken) {
    let syncToken = fromToken;
    const records = [];
    for (let guard = 0; guard < 500; guard++) {
      const opts = { zoneID: { zoneName }, desiredKeys };
      if (syncToken) opts.syncToken = syncToken;
      const res = await this.db.fetchRecordZoneChanges(opts);
      if (res.hasErrors) throw res.errors[0];
      const zone = res.zones[0];
      records.push(...zone.records);
      onPage?.(records.length);
      syncToken = zone.syncToken;
      if (!zone.moreComing) break;
    }
    return { records, syncToken };
  }

  async cacheKey() {
    if (!this.userName) this.userName = (await this.container.setUpAuth())?.userRecordName || 'me';
    return `v2:${CONFIG.environment}:${this.userName}`;
  }

  // 지난번에 받아 둔 일기 사본 (없으면 null). 화면을 바로 그리는 데 쓴다.
  async loadCached() {
    const c = await cacheGet(await this.cacheKey());
    if (!c?.diary?.recs) return null;
    this.cache = c;
    return toData(c);
  }

  // iCloud 와 맞춘다. 사본이 있으면 바뀐 것만 받고, 없거나 full 이면 전부 받는다.
  async sync({ full = false, onProgress } = {}) {
    const prev = !full && this.cache;
    let diary, month;
    try {
      [diary, month] = await Promise.all([
        this.syncZone(CONFIG.diaryZone, DIARY_KEYS, prev?.diary, onProgress),
        this.syncZone(CONFIG.monthZone, MONTH_KEYS, prev?.month).catch(() => prev?.month || { token: null, recs: [] }),
      ]);
    } catch (e) {
      const code = String(e?.ckErrorCode || e?.serverErrorCode || e);
      if (code.includes('ZONE_NOT_FOUND')) throw Object.assign(new Error('no-zone'), { code: 'NO_ZONE' });
      if (prev && /CHANGE_TOKEN_EXPIRED|BAD_REQUEST|TOKEN/i.test(code)) return this.sync({ full: true, onProgress });
      throw e;
    }
    const changed = !prev || diary.changed || month.changed;
    this.cache = { diary: { token: diary.token, recs: diary.recs }, month: { token: month.token, recs: month.recs }, savedAt: Date.now(),
      urlsAt: prev ? prev.urlsAt || 0 : Date.now() };
    cacheSet(await this.cacheKey(), this.cache);
    return { ...toData(this.cache), changed, syncedAt: new Date() };
  }

  async syncZone(zoneName, keys, prev, onProgress) {
    const { records, syncToken } = await this.fetchZone(zoneName, keys, onProgress, prev?.token);
    const map = new Map((prev?.recs || []).map((r) => [r.recordName, r]));
    for (const r of records) {
      if (r.deleted) map.delete(r.recordName);
      else map.set(r.recordName, slim(r));
    }
    return { token: syncToken, recs: [...map.values()], changed: records.length > 0 };
  }

  // 사본의 사진 주소가 오래됐는지 (바뀐 일기만 받는 동기화로는 안 바뀐 일기의 주소가 새로 오지 않는다)
  urlsStale(maxAgeMs = 60 * 60 * 1000) { return !!this.cache && Date.now() - (this.cache.urlsAt || 0) > maxAgeMs; }

  // 사진이 있는 모든 일기·달·일기장의 사진 주소만 새로 받아 사본을 바꾼다 (글 등 다른 칸은 그대로).
  async refreshAssetURLs() {
    if (!this.cache) return null;
    const isAsset = (k) => /^photo\d+$/.test(k) || k === 'coverImg';
    for (const [kind, zoneName, keys] of [['diary', CONFIG.diaryZone, SLOTS.map((i) => `photo${i}`)], ['month', CONFIG.monthZone, ['coverImg']]]) {
      const recs = this.cache[kind].recs;
      const ids = recs.filter((r) => Object.keys(r.fields || {}).some(isAsset)).map((r) => r.recordName);
      const byId = new Map(recs.map((r) => [r.recordName, r]));
      for (let i = 0; i < ids.length; i += 200) {
        const res = await this.db.fetchRecords(ids.slice(i, i + 200).map((recordName) => ({ recordName })), { zoneID: { zoneName }, desiredKeys: keys });
        for (const r of res.records || []) {
          const old = byId.get(r.recordName);
          if (!old || !r.fields || r.serverErrorCode) continue;
          const fields = { ...old.fields };
          for (const k of keys) if (r.fields[k]) fields[k] = r.fields[k];
          byId.set(r.recordName, { ...old, fields });
        }
      }
      this.cache[kind].recs = [...byId.values()];
    }
    this.cache.urlsAt = Date.now();
    cacheSet(await this.cacheKey(), this.cache);
    return toData(this.cache);
  }

  // 사진 주소(downloadURL)는 시간이 지나면 만료된다. 사본에 남은 옛 주소로 사진이 안 열리면
  // 그 레코드만 iCloud 에서 다시 받아 새 주소로 바꾼다 (레인 2026-12-19: 사진이 안 뜨는 날이 있음).
  async refreshRecords(ids, kind = 'diary') {
    if (!this.cache || !ids.length) return null;
    const zoneName = kind === 'diary' ? CONFIG.diaryZone : CONFIG.monthZone;
    const part = this.cache[kind];
    const map = new Map(part.recs.map((r) => [r.recordName, r]));
    for (let i = 0; i < ids.length; i += 100) {
      const res = await this.db.fetchRecords(ids.slice(i, i + 100).map((recordName) => ({ recordName })), { zoneID: { zoneName } });
      for (const r of res.records || []) if (r.fields && !r.serverErrorCode) map.set(r.recordName, slim(r));
    }
    part.recs = [...map.values()];
    cacheSet(await this.cacheKey(), this.cache);
    return toData(this.cache);
  }

  // 고치기 전에 그 일기의 지금 레코드를 통째로 받는다 (꾸민 글자 여부·최신 변경 표시까지).
  async fetchDiaryRecord(id) {
    const res = await this.db.fetchRecords([{ recordName: id }], { zoneID: { zoneName: CONFIG.diaryZone } });
    if (res.hasErrors) throw res.errors[0];
    return res.records[0];
  }
  // PRO 상태: 아이폰 앱이 iCloud 개인 저장소 기본 영역에 적어 둔 'WebProStatus' 기록 하나 (앱 WebProStatus.swift, 2026-12-17).
  // 기록이 없거나(옛 앱·아직 안 연 사람) 못 읽으면 null → 무료로 본다.
  async proStatus() {
    try {
      const res = await this.db.fetchRecords([{ recordName: CONFIG.proStatusRecord }]);
      const f = !res.hasErrors && res.records?.[0]?.fields;
      if (!f) return null;
      const date = (v) => (v ? new Date(v) : null);
      return { isPro: num(f.isPro?.value) === 1, plan: f.plan?.value || '', expiresAt: date(f.expiresAt?.value), updatedAt: date(f.updatedAt?.value) };
    } catch (e) {
      console.warn('PRO 상태를 못 읽음', e);
      return null;
    }
  }
  async hasRichText(id) {
    const rec = await this.fetchDiaryRecord(id);
    return !!rec.fields?.contentData?.value;
  }

  async saveFields(id, fields, prev) {
    const rec = { recordType: 'DiaryCream', recordName: id, fields };
    if (prev) rec.recordChangeTag = prev.recordChangeTag;
    const res = await this.db.saveRecords([rec], { zoneID: { zoneName: CONFIG.diaryZone } });
    if (res.hasErrors) throw res.errors[0];
    const saved = res.records[0];
    const merged = { ...(prev?.fields || {}), ...saved.fields };
    for (const [k, v] of Object.entries(fields)) if (v.value === null) delete merged[k];
    delete merged.contentData; // 사본에는 큰 꾸민 글자 칸을 두지 않는다
    saved.fields = merged;
    // 사본에도 바로 넣는다 (다음 동기화 전에 화면에 보이게)
    if (this.cache) {
      const recs = this.cache.diary.recs.filter((r) => r.recordName !== id);
      recs.push(slim(saved));
      this.cache.diary.recs = recs;
      cacheSet(await this.cacheKey(), this.cache);
    }
    return diaryFromRecord(saved);
  }

  // 달 카드 꾸미기 — 아이폰 앱 MonthCenter.updateOrCreateMonthCard_Color / _Img 와 같은 모양으로 달 카드 기록을 적는다.
  // 색을 고르면 사진은 지우고, 사진을 넣으면 색은 빈칸 (앱과 같음).
  // 일기장마다 따로 (2026-12-21): 기본 일기장 = MonthCream "연-월", 다른 일기장 = JournalMonthCream "<일기장 번호>_연-월".
  // { color: '65DCFF' } 또는 { blob: JPEG }
  async saveMonth(year, month, { color, blob }, journalId = '') {
    const id = monthCardId(year, month, journalId);
    const recordType = journalId ? 'JournalMonthCream' : 'MonthCream';
    const zoneID = { zoneName: CONFIG.monthZone };
    let prev = null;
    try {
      const got = await this.db.fetchRecords([{ recordName: id }], { zoneID });
      const r = got.records?.[0];
      if (r && r.fields && !r.serverErrorCode) prev = r;
    } catch { /* 없으면 새로 만든다 */ }
    const now = Date.now();
    const f = { latestDate: { value: now, type: 'TIMESTAMP' } };
    if (!prev) {
      // 앱이 새 달 카드를 만들 때 넣는 칸들 (날짜는 그달 15일)
      f.id = { value: id };
      f.isDeleted = { value: 0 };
      f.date = { value: new Date(year, month - 1, 15).getTime(), type: 'TIMESTAMP' };
      f.timeZone = { value: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Seoul' };
      // 기본 일기장 기록(MonthCream)엔 이 칸이 없다 (운영 iCloud 에 없는 칸을 보내면 저장이 실패한다)
      if (journalId) f.journalId = { value: journalId };
    }
    if (blob) {
      f.coverImg = { value: new Blob([blob]) }; // 타입 없는 Blob → 사전 확인(CORS preflight) 피함
      f.coverImg_CreamAsset = { value: id }; // 앱 CreamAsset(monthId:) 파일 이름 = 달 카드 번호
      f.coverColor = { value: '' };
    } else {
      f.coverColor = { value: color };
      if (prev?.fields?.coverImg) { f.coverImg = { value: null }; f.coverImg_CreamAsset = { value: null }; }
    }
    const rec = { recordType, recordName: id, fields: f };
    if (prev) rec.recordChangeTag = prev.recordChangeTag;
    const res = await this.db.saveRecords([rec], { zoneID });
    if (res.hasErrors) throw res.errors[0];
    const saved = res.records[0];
    const merged = { ...(prev?.fields || {}), ...saved.fields };
    for (const [k, v] of Object.entries(f)) if (v.value === null) delete merged[k];
    saved.fields = merged;
    if (this.cache) {
      this.cache.month.recs = [...this.cache.month.recs.filter((r) => r.recordName !== id), slim(saved)];
      cacheSet(await this.cacheKey(), this.cache);
      return toData(this.cache);
    }
    return null;
  }

  async createDiary(input, media, onProgress) {
    const id = uuid();
    onProgress?.('upload');
    return this.saveFields(id, buildFields(id, input, media, null), null);
  }

  async updateDiary(id, input, media, onProgress) {
    const prev = await this.fetchDiaryRecord(id);
    onProgress?.('upload');
    return this.saveFields(id, buildFields(id, input, media, prev), prev);
  }

  async setFields(id, plain) {
    const prev = await this.fetchDiaryRecord(id);
    const fields = { modifyDate: { value: Date.now(), type: 'TIMESTAMP' } };
    for (const [k, v] of Object.entries(plain)) fields[k] = { value: v };
    return this.saveFields(id, fields, prev);
  }
  setFavorite(id, on) { return this.setFields(id, { isFavorite: on ? 1 : 0 }); }
  // 휴지통 = 앱과 같이 isDeleted 표시만 (기록은 남는다)
  moveToTrash(id) { return this.setFields(id, { isDeleted: 1 }); }
  restore(id) { return this.setFields(id, { isDeleted: 0 }); }
}

// 애플 사진 보관 서버(*.icloud-content.com)는 다른 웹사이트의 요청에 답을 주지 않는다.
// 그래서 CloudKit JS 가 사진을 올리는 요청만 우리 중계 서버(relay/)로 돌린다. 중계 서버는 사진을 그대로 넘기고 저장하지 않는다.
function routePhotoUploadsThroughRelay() {
  if (!CONFIG.relayURL || XMLHttpRequest.prototype.__cdRelay) return;
  const open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    try {
      const u = new URL(String(url), location.href);
      if (/\.icloud-content\.com$/i.test(u.hostname) && /\/singleFileUpload$/.test(u.pathname)) {
        url = `${CONFIG.relayURL}/upload?u=${encodeURIComponent(u.href)}`;
      }
    } catch { /* 주소가 아니면 그대로 */ }
    return open.call(this, method, url, ...rest);
  };
  XMLHttpRequest.prototype.__cdRelay = true;
}

function loadScript(src) {
  return new Promise((res, rej) => {
    if (document.querySelector(`script[src="${src}"]`)) return res();
    const s = document.createElement('script');
    s.src = src; s.async = true; s.onload = res; s.onerror = () => rej(new Error('script'));
    document.head.appendChild(s);
  });
}

// ---------- 미리보기용 가짜 데이터 (?demo) ----------
// 로그인 없이 화면을 둘러볼 수 있다. 저장은 이 창 안에서만 (새로 고치면 처음으로).
const DEMO_COLORS = [['#f6d5c3', '#b9c9e8'], ['#cfe3d4', '#f3e6b6'], ['#e9c9d9', '#c7d3f2'], ['#d9e4ec', '#9fb7c9'], ['#f2dfc8', '#d1b8a0'], ['#c8d8c0', '#8aa88a']];
function demoPhoto(i) {
  const [a, b] = DEMO_COLORS[i % DEMO_COLORS.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="900" height="1200" fill="url(#g)"/><circle cx="${620 - (i % 3) * 120}" cy="${380 + (i % 4) * 60}" r="${120 + (i % 3) * 30}" fill="#fff" opacity=".35"/><path d="M0 980 Q 300 ${860 - (i % 5) * 20} 520 940 T 900 900 V1200 H0Z" fill="#fff" opacity=".28"/></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

class DemoStore {
  constructor() { this.kind = 'demo'; }
  async init() { return { signedIn: true }; }
  async showSignIn() {}
  async userRecordName() { return 'demo'; }
  whenSignedIn() { return new Promise(() => {}); }
  whenSignedOut() { return new Promise(() => {}); }
  async signOut() { location.href = location.pathname; }
  async loadCached() { return null; }
  async refreshRecords() { return null; }
  urlsStale() { return false; }
  async refreshAssetURLs() { return null; }
  async sync() {
    if (!this.data) this.data = this.makeData();
    return { ...this.data, diaries: this.data.diaries.filter((d) => !d.isDeleted), trash: this.data.diaries.filter((d) => d.isDeleted), changed: true, syncedAt: new Date() };
  }
  makeData() {
    const samples = [
      ['바다가 보이는 창가', '오랜만에 혼자 기차를 탔다. 창밖으로 바다가 길게 이어지는 동안 아무 생각도 하지 않았다.\n\n돌아오는 길엔 따뜻한 커피를 샀다.', 'emoji_smile', 2, '강릉 안목해변'],
      ['노을', '퇴근길에 본 노을이 너무 예뻐서 한참을 서 있었다.', 'emoji_love', 1, ''],
      ['비 오는 일요일', '하루 종일 이불 속에서 책을 읽었다. 이런 날도 필요하다.', 'emoji_sleep', 0, '우리 집'],
      ['첫 출근', '긴장했지만 다들 친절했다. 내일은 조금 더 일찍 나가야지.', 'emoji_opps', 1, ''],
      ['엄마랑 통화', '김치 보내 준다고 하셨다. 다음 주엔 꼭 내려가야지.', 'emoji_smile_closed_eyes', 0, ''],
      ['산책', '동네 공원에 벚꽃이 피기 시작했다.', 'emoji_winking', 3, '망원 한강공원'],
    ];
    const W = [{ icon: '', desc: '맑음', temperature: '24' }, { icon: '', desc: '흐림', temperature: '18' }];
    const diaries = [];
    const now = new Date();
    let k = 0;
    for (let m = 0; m < 14; m++) {
      for (let j = 0; j < 3 + (m % 4); j++) {
        const s = samples[k % samples.length];
        const d = new Date(now.getFullYear(), now.getMonth() - m, Math.max(1, 27 - j * 5 - (m % 3)), 21, 30);
        if (d > now) continue;
        const media = Array.from({ length: s[3] }, (_, i) => ({ index: i, url: demoPhoto(k + i), isVideo: false }));
        diaries.push({
          id: `demo-${k}`, isDeleted: false, createDate: d, title: s[0], body: s[1], emoji: s[2],
          isFavorite: k % 4 === 0, weather: W[k % 2], places: s[4] ? [s[4]] : [], tags: k % 3 === 0 ? ['여행'] : [],
          journalId: k % 5 === 0 ? 'demo-j1' : '', coverIndex: 0, media, cover: media[0] || null,
        });
        k++;
      }
    }
    // 과거의 오늘 예시: 1년 전·3년 전 오늘
    [[1, '작년 오늘, 한강 불꽃놀이', '처음으로 한강 불꽃놀이를 봤다. 돗자리 하나 펴고 두 시간 전부터 자리 잡고 기다렸다.', 2], [3, '3년 전 겨울', '첫눈이 왔다. 동네 놀이터에서 눈사람을 만들었다.', 0]].forEach(([ago, t, b, n], x) => {
      const d = new Date(now.getFullYear() - ago, now.getMonth(), now.getDate(), 20, 10);
      const media = Array.from({ length: n }, (_, i) => ({ index: i, url: demoPhoto(40 + x + i), isVideo: false }));
      diaries.push({ id: `demo-otd-${x}`, isDeleted: false, createDate: d, title: t, body: b, emoji: 'emoji_smile', isFavorite: false, weather: null, places: [], tags: [], journalId: '', coverIndex: 0, media, cover: media[0] || null });
    });
    return {
      diaries,
      // 앱처럼 달마다 사진 또는 색을 고른 예 (앱은 색을 # 없이 적기도 함)
      months: [
        { id: `${now.getFullYear()}-1`, coverColor: 'FF8965', coverURL: null },
        { id: `${now.getFullYear()}-2`, coverColor: '#A065FF', coverURL: null },
        { id: `${now.getFullYear()}-3`, coverColor: '', coverURL: demoPhoto(3) },
        { id: `${now.getFullYear()}-5`, coverColor: '86E99E', coverURL: null },
        // 다른 일기장 달 카드는 따로 (여행 일기 1월은 주황)
        { id: `demo-j1_${now.getFullYear()}-1`, journalId: 'demo-j1', coverColor: 'FFB565', coverURL: null },
      ],
      journals: [{ id: 'demo-j1', name: '여행 일기', memo: '', sortOrder: 0, showInAll: true, coverURL: null }],
      mine: { name: '하루 한 장', bio: '오늘의 마음을 카드 한 장에 담아요', avatarURL: '' },
    };
  }
  // 예시 일기: 주소에 ?pro 가 있으면 PRO 화면으로
  async proStatus() { return new URLSearchParams(location.search).has('pro') ? { isPro: true, plan: 'lifetime', expiresAt: null } : null; }
  async hasRichText() { return false; }
  find(id) { return this.data.diaries.find((d) => d.id === id); }
  async saveMonth(year, month, { color, blob }, journalId = '') {
    const id = monthCardId(year, month, journalId);
    const m = { id, journalId, isDeleted: false, coverColor: blob ? '' : color, coverURL: blob ? URL.createObjectURL(blob) : null };
    this.data.months = [...this.data.months.filter((x) => x.id !== id), m];
    return this.sync();
  }
  async createDiary(input, media) {
    await new Promise((r) => setTimeout(r, 600));
    const list = media.add.map((b, i) => ({ index: i, url: URL.createObjectURL(b), isVideo: false }));
    const d = { id: `demo-new-${Date.now()}`, isDeleted: false, createDate: input.date, title: input.title, body: input.body,
      emoji: input.emoji, isFavorite: input.isFavorite, weather: null, places: [], tags: [], journalId: input.journalId || '',
      coverIndex: 0, media: list, cover: list[0] || null };
    this.data.diaries.push(d);
    return d;
  }
  async updateDiary(id, input, media) {
    await new Promise((r) => setTimeout(r, 600));
    const d = this.find(id);
    const kept = media.keep.map((i) => d.media.find((m) => m.index === i)).filter(Boolean);
    const added = media.add.map((b, i) => ({ index: 100 + i, url: URL.createObjectURL(b), isVideo: false }));
    Object.assign(d, { createDate: input.date, title: input.title, body: input.body, emoji: input.emoji,
      isFavorite: input.isFavorite, journalId: input.journalId || '', media: [...kept, ...added] });
    d.cover = d.media.find((m) => !m.isVideo) || null;
    return d;
  }
  async setFavorite(id, on) { const d = this.find(id); d.isFavorite = on; return d; }
  async moveToTrash(id) { const d = this.find(id); d.isDeleted = true; return d; }
  async restore(id) { const d = this.find(id); d.isDeleted = false; return d; }
}

export function createStore() {
  const demo = new URLSearchParams(location.search).has('demo');
  return demo ? new DemoStore() : new CloudKitStore();
}

// 카드 다이어리 웹 — 사진 중계 서버
// 애플 사진 보관 서버(*.icloud-content.com)는 icloud.com 밖의 웹사이트 요청에 응답을 돌려주지 않는다(CORS).
// 그래서 웹(carddiary.app)이 올리는 사진만 이 Worker 를 거쳐 애플로 그대로 넘긴다.
// - 사진을 저장하거나 기록하지 않는다 (몸통을 그대로 흘려보낸다).
// - 애플 사진 업로드 주소(singleFileUpload)로만 보낸다. 다른 주소는 거절한다.
// - carddiary.app 에서 온 요청만 받는다.
const ALLOWED_ORIGINS = new Set(['https://carddiary.app', 'https://www.carddiary.app']);
const MAX_BYTES = 30 * 1024 * 1024;

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function isAppleUploadURL(raw) {
  let u;
  try { u = new URL(raw); } catch { return false; }
  return u.protocol === 'https:'
    && /^[a-z0-9-]+(\.[a-z0-9-]+)*\.icloud-content\.com$/i.test(u.hostname)
    && /\/singleFileUpload$/.test(u.pathname);
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    if (!ALLOWED_ORIGINS.has(origin)) return new Response('forbidden', { status: 403 });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== 'POST' || url.pathname !== '/upload') return new Response('not found', { status: 404, headers: cors(origin) });

    const target = url.searchParams.get('u') || '';
    if (!isAppleUploadURL(target)) return new Response('bad target', { status: 400, headers: cors(origin) });
    const len = Number(request.headers.get('Content-Length') || 0);
    if (len > MAX_BYTES) return new Response('too large', { status: 413, headers: cors(origin) });

    const headers = {};
    const ct = request.headers.get('Content-Type');
    if (ct) headers['Content-Type'] = ct;
    const res = await fetch(target, { method: 'POST', body: request.body, headers });
    const body = await res.text();
    return new Response(body, {
      status: res.status,
      headers: { ...cors(origin), 'Content-Type': res.headers.get('Content-Type') || 'application/json', 'Cache-Control': 'no-store' },
    });
  },
};

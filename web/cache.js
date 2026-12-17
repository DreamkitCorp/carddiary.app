// 일기 사본을 이 브라우저(IndexedDB)에 둔다. 다음에 열 때 바로 보여 주고, iCloud 에서는 바뀐 것만 받는다.
// 로그아웃하면 지운다. 저장소를 못 쓰는 브라우저(사생활 보호 창 등)에서는 조용히 건너뛴다.
const DB = 'carddiary-web';
const STORE = 'cache';

function open() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function cacheGet(key) {
  try {
    const db = await open();
    return await new Promise((resolve) => {
      const req = db.transaction(STORE).objectStore(STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch { return null; }
}

export async function cacheSet(key, value) {
  try {
    const db = await open();
    await new Promise((resolve) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(value, key);
      tx.oncomplete = resolve; tx.onerror = resolve; tx.onabort = resolve;
    });
  } catch { /* 사본 없이도 동작한다 */ }
}

export async function cacheClear() {
  try {
    await new Promise((resolve) => {
      const req = indexedDB.deleteDatabase(DB);
      req.onsuccess = resolve; req.onerror = resolve; req.onblocked = resolve;
    });
  } catch { /* 무시 */ }
}

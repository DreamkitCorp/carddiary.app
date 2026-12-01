// 카드 다이어리 웹 — 연결 설정
// apiToken 은 CloudKit 콘솔(icloud.developer.apple.com → iCloud.FuYuan.inkDiary → Tokens & Keys)의 '웹용 API 토큰'이다.
// 공개돼도 되는 값이다: 로그인한 사람이 자기 iCloud 만 열 수 있고, https://carddiary.app 에서만 동작한다.
// 환경: production = 실제 사용자 일기, development = iCloud 시험용 공간 (?env=dev 로 열기)
const params = new URLSearchParams(location.search);
const env = params.get('env') === 'dev' ? 'development' : 'production';

const TOKENS = {
  development: '72374a183247c88d2d3e8aa9ac95dd1d5a1b6ce69b6047b2faf834cbca47fcea',
  production: 'b04cab1e5a8861c0fc48e2efcad5972da536a21602a3e5287fb156c6846ee3cf',
};

// 새 일기 쓰기: 웹·아이폰 앱 확인 끝(2026-12-02, 레인 승인)으로 모두에게 켠다.
const writeEnabled = true;

export const CONFIG = {
  containerIdentifier: 'iCloud.FuYuan.inkDiary',
  environment: env,
  apiToken: TOKENS[env],
  writeEnabled: writeEnabled || params.has('demo'),
  diaryZone: 'DiaryCreamsZone',
  monthZone: 'MonthCreamsZone',
  maxPhotos: 15,
  // 애플 사진 보관 서버(cws.icloud-content.com)가 icloud.com 밖의 웹 요청을 막아서(2026-12),
  // 사진은 우리 중계 서버(relay/, Cloudflare Worker)를 거쳐 iCloud 로 간다. 중계 서버는 저장하지 않는다.
  relayURL: 'https://carddiary-upload-relay.dreamkitcorp.workers.dev',
  webPhotos: true,
};

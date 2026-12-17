// 카드 다이어리 웹 — 연결 설정
// apiToken 은 CloudKit 콘솔(icloud.developer.apple.com → iCloud.FuYuan.inkDiary → Tokens & Keys)의 '웹용 API 토큰'이다.
// 공개돼도 되는 값이다: 로그인한 사람이 자기 iCloud 만 열 수 있고, 허용한 주소(carddiary.dreamkit.me)에서만 동작한다.
// 예전 토큰(carddiary.app 용)은 2026-12 웹 종료 때 없어졌다 → 새로 만들어 아래에 넣는다.
// 환경: production = 실제 사용자 일기, development = iCloud 시험용 공간 (?env=dev 로 열기)
const params = new URLSearchParams(location.search);
const env = params.get('env') === 'dev' ? 'development' : 'production';

const TOKENS = {
  development: '',
  production: 'dfbe2c383cb372a795be2b660e483429a9b3aec2fe583c705b2b5ce9b4ed328e',
};

export const CONFIG = {
  containerIdentifier: 'iCloud.FuYuan.inkDiary',
  environment: env,
  apiToken: TOKENS[env],
  diaryZone: 'DiaryCreamsZone',
  monthZone: 'MonthCreamsZone',
  // 앱 DiaryCream: photo0 … photo29 (앱이 담을 수 있는 최대 30칸)
  mediaSlots: 30,
  // 웹이 새 사진을 넣는 칸은 예전부터 있던 photo0 … photo14 만 쓴다 (새 칸이 iCloud 운영 구조에 없어도 안전)
  webWritableSlots: 15,
  // 앱 요금 정책 (MediaAttachPolicy.swift): 무료 3개·동영상 불가, PRO 20개
  freeMediaLimit: 3,
  proMediaLimit: 20,
  // 애플 사진 보관 서버(*.icloud-content.com)가 다른 웹사이트의 업로드 요청에 답을 주지 않아서
  // 사진은 우리 중계 서버(relay/, Cloudflare Worker)를 거쳐 iCloud 로 간다. 중계 서버는 저장하지 않는다.
  relayURL: 'https://carddiary-upload-relay.dreamkitcorp.workers.dev',
};

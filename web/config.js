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
  // 웹이 새 사진을 넣는 칸: 앞 칸부터 채운다. photo15~29 도 iCloud 운영 구조에 있음 (2026-12-17 CloudKit 콘솔 확인, 앱 12.0.0 부터)
  // → PRO 20개를 웹에서도 넣을 수 있다. 앞 칸부터라 무료(3장)는 늘 photo0~2 안에 들어가 옛 앱에서도 보인다.
  webWritableSlots: 30,
  // 앱 요금 정책 (MediaAttachPolicy.swift): 무료 3개·동영상 불가, PRO 20개
  freeMediaLimit: 3,
  proMediaLimit: 20,
  // PRO 여부는 아이폰 앱이 iCloud 에 적어 둔 기록으로 안다 (앱 WebProStatus.swift).
  proStatusRecord: 'WebProStatus',
  // 월·연 구독은 적힌 만료일 뒤 며칠까지는 PRO 로 본다 (앱 SubscriptionExpiry.graceDays 와 같게. 자동 갱신은 앱을 열어야 새 만료일이 적힌다)
  proGraceDays: 7,
  // 달 카드 기본 색 — 앱 GVar.monthCard_defaultColor (사진·색을 안 고른 달)
  monthDefaultColor: '#65DCFF',
  // 애플 사진 보관 서버(*.icloud-content.com)가 다른 웹사이트의 업로드 요청에 답을 주지 않아서
  // 사진은 우리 중계 서버(relay/, Cloudflare Worker)를 거쳐 iCloud 로 간다. 중계 서버는 저장하지 않는다.
  relayURL: 'https://carddiary-upload-relay.dreamkitcorp.workers.dev',
  // 시험 기간 로그인 허용 계정 (레인 2026-12-17: 당분간 hello@lain.kr 만).
  // 애플은 웹에 이메일을 알려 주지 않아서, 계정마다 고유한 번호(userRecordName)의 SHA-256 값으로 고른다.
  // 막힌 화면에 나오는 '계정 번호'(앞 12자리)를 보고 여기에 더한다. 비우면 누구나 로그인할 수 있다.
  allowedUserHashes: [
    '669b01a62393f8e489ef83877563d53bd7bcd8cb2a60dffffb42b99086ebc54b', // hello@lain.kr (레인)
  ],
};

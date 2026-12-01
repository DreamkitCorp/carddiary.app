// 카드 다이어리 웹 — 연결 설정
// apiToken 은 CloudKit 콘솔(icloud.developer.apple.com)에서 만든 '웹용 API 토큰'이다.
// 이 토큰은 공개돼도 되는 값이다(로그인한 사람의 자기 iCloud 만 열 수 있고, 허용한 주소에서만 동작).
// environment: 'development' = iCloud 시험용 공간, 'production' = 실제 사용자 일기.
export const CONFIG = {
  containerIdentifier: 'iCloud.FuYuan.inkDiary',
  environment: 'development',
  apiToken: '',
  diaryZone: 'DiaryCreamsZone',
  monthZone: 'MonthCreamsZone',
  maxPhotos: 15,
};

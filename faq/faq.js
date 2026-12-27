/* 카드 다이어리 자주하는 질문 (한국어 2026-12-14 최신화 — 앱 최신 코드·설정 메뉴 이름 기준. 특정 버전 전용 묶음은 두지 않고 내용을 최신으로 고친다)
 * 한국어 글은 이 파일, 다른 34개 언어는 /faq/l10n/<언어>.js (2026-12-14 레인 컨펌 뒤 번역, 앱 메뉴 이름은 앱 lproj 그대로).
 *   한국어를 고치면 l10n 도 같이 고친다 (클라우드 스레드가 /tmp/build.py 로 만들었음 — 같은 모양 { ui, faq } 로 손으로 고쳐도 된다).
 * 언어 고르기 = 공지사항(notice/notice.js)과 같은 규칙 (2026-12-14 레인 '공지사항쪽과 맞춰서'):
 *   /faq/ko/ 는 한국어, /faq/en/ 은 주소 ?nl= → 고른 언어(localStorage notice-lang, 공지와 같이 씀) → site-lang=en → 기기 언어(한국어면 영어).
 *   오른쪽 위 셀렉트박스: 한국어 → /faq/ko/, English → /faq/en/, 그 밖 → /faq/en/?nl=<언어>. 아랍어·히브리어·페르시아어는 오른쪽→왼쪽(dir=rtl).
 * 묶음마다 { t: 묶음 이름, q: [[질문, 답, (그림)], …] }. 답 안의 줄바꿈은 \n.
 * 그림: "/faq/img/x.png" 처럼 주소를 쓰면 그대로, "@이름"(또는 그 배열)이면 앱 화면 캡처 /faq/img/{화면 언어}/이름.webp.
 *   화면 언어 = 글 언어가 ko·ja·zh-Hans·zh-Hant 면 그 언어, 나머지는 en. ja·zh 그림이 없으면 en 으로 대신, 그것도 없으면 숨긴다.
 * 화면 이름은 앱 설정 메뉴 이름과 같게 쓴다 (설정 › 데이터 관리 › iCloud 동기화 등). */
window.FAQ = {
  ko: [
    { t: "지원 기기 · 업데이트", q: [
      ["어떤 기기에서 쓸 수 있나요?", "아이폰(iPhone Duo 포함)·아이패드는 iOS 26 이상, 맥은 Apple 실리콘 맥(macOS 26 이상)의 App Store에서 받을 수 있어요. 같은 Apple 계정이면 iCloud로 일기가 이어져요.\niPhone Duo는 접었을 때는 아이폰 화면으로, 펼쳤을 때는 넓은 화면에 맞춰 보여 줘요."],
      ["키보드 단축키가 있나요?", "네, 12.1.2 버전부터 맥과 키보드를 연결한 아이패드에서 쓸 수 있어요. 아이패드는 ⌘ 키를 꾹 누르면 단축키 목록이 떠요.\n· ⌘N 새 일기 · ⌘↩︎ 저장하고 닫기 · esc 닫기\n· ⌘F 검색 · ⌘T 오늘 · ⌘[ / ⌘] 이전 달 · 다음 달\n· ⌘1 일기 탭 · ⌘2 MY 탭 · ⌘, 설정\n· 일기 볼 때: ← → 이전 · 다음 일기 · ⌘E 수정 · ⌘D 즐겨보는 일기\n· 일기 쓸 때: ⌘⇧P 사진 넣기 · ⌘⇧T 태그 · ⌘⇧E 감정 · ⌘⇧J 일기장\n· ⌘⇧S 지금 동기화 · ⌘L 바로 잠그기 (잠금을 켰을 때)"],
      ["안드로이드에서도 쓸 수 있나요?", "카드 다이어리는 아이폰·아이패드·맥용 앱이에요. 안드로이드용 카드 다이어리 앱은 저희(드림킷)가 만든 앱이 아니에요.\n그래서 아이폰 앱과 안드로이드 앱 사이의 데이터 연동(일기 옮기기·동기화)은 지원하지 않아요.\n白橡日记, Oak Diary, 오크 다이어리는 다른 회사가 만든 다른 서비스라서 데이터 구조와 기능이 달라 카드 다이어리와 호환되지 않아요."],
      ["업데이트가 보이지 않아요.", "최신 버전은 iOS 26 이상에서 받을 수 있어요. 아이폰 설정 › 일반 › 소프트웨어 업데이트에서 iOS를 먼저 올려 주세요.\niOS를 올리지 않아도 지금 쓰던 버전은 그대로 쓸 수 있고, 일기도 iCloud에 그대로 남아 있어요."],
      ["업데이트하면 예전 일기는 어떻게 되나요?", "그대로 있어요. 앱을 지우지 말고 앱스토어에서 업데이트만 해 주세요. 일기·사진·설정이 모두 그대로 이어져요.\n혹시 모르니 업데이트 전에 설정 › 데이터 관리 › 백업 / 복원에서 백업 파일을 하나 만들어 두면 더 안심이에요."]
    ]},
    { t: "일기 탭 · 월 카드 · 검색", q: [
      ["월 카드에 사진이나 색을 넣고 싶어요.", "따로 고르지 않은 달은 그달 가장 최근 일기의 사진이 월 카드에 자동으로 나오고, 사진 있는 일기가 없는 달은 기본 색으로 보여요.\n한 달만 바꾸려면 월 카드 오른쪽 아래의 ··· 버튼을 누른 뒤 '사진' 또는 '색상'을 골라요. '기본'을 누르면 다시 자동으로 돌아가요.\n모든 달을 예전처럼 색 카드로 보고 싶다면 설정 › 꾸미기 › 월 카드 표시에서 '월 카드 표지'를 '기본 색'으로 바꿔 주세요 (12.1.3 버전부터). 같은 화면에서 기본 색상도 고를 수 있어요.", "@month-card"],
      ["월 카드를 오늘로 바로 옮기고 싶어요.", "일기 탭 왼쪽 위의 오늘 날짜를 누르면, 월 카드가 오늘이 속한 해와 이번 달 카드로 바로 이동해요. 지난 해나 다른 달을 보다가 돌아올 때 편해요."],
      ["지난 일기를 찾고 싶어요.", "홈 화면 위의 돋보기를 누르면 검색 화면이 열려요. 제목·본문·날짜·장소·태그로 찾을 수 있고, '2024년 3월'·'3월 15일'·'토요일'처럼 날짜로도 찾아져요. 기간을 정해서 좁혀 볼 수도 있어요.", "@search"]
    ]},
    { t: "일기 쓰기 · 사진 · 동영상", q: [
      ["사진·동영상은 어떻게 넣나요?", "세 가지 방법이 있어요.\n· 일기 쓰기 화면 위의 + 버튼을 눌러 사진을 골라요.\n· 사진 앱 같은 다른 앱에서 공유 버튼 › 카드 다이어리를 고르면 새 일기에 들어가요.\n· 맥과 아이패드에서는 사진·동영상을 끌어다 놓을 수 있어요 (12.1.2 버전부터). 일기 쓰기 화면에 놓으면 지금 쓰는 일기에, 다른 화면에 놓으면 새 일기가 열리면서 들어가요.\n어느 방법이든 넣을 수 있는 개수와 동영상 규칙은 같아요."],
      ["사진과 동영상은 몇 개까지 넣을 수 있나요?", "무료는 일기 하나에 사진 3장까지, PRO는 사진과 동영상을 합쳐 20개까지 넣을 수 있어요.", "@photos"],
      ["동영상이 안 골라져요.", "동영상은 PRO에서 쓸 수 있고, 3분 이하만 넣을 수 있어요. 더 긴 영상은 사진 앱에서 길이를 자른 뒤 다시 골라 주세요.\n720p보다 큰 영상은 용량을 아끼려고 720p로 줄여서 저장해요. 사진·동영상은 내 iCloud 공간을 써요."],
      ["라이브 포토도 넣을 수 있나요?", "네, 라이브 포토는 PRO에서 쓸 수 있어요 (12.1.1 버전부터). 라이브 포토를 고르면 사진에 LIVE 표시가 뜨고, 사진을 꾹 누르고 있으면 움직여요.\n무료는 움직이지 않는 사진으로 들어가요."],
      ["사진마다 설명을 남길 수 있나요?", "12.1.3 버전부터 PRO는 사진마다 설명도 남길 수 있어요. 사진을 크게 연 뒤 아래쪽 '사진 설명'을 누르고 200자까지 적으면 돼요.\nPRO가 끝나도 이미 남긴 설명은 계속 볼 수 있어요."],
      ["사진에서 얼굴이 잘려 보여요.", "설정 › 꾸미기 › 얼굴 맞춤 자르기를 켜면 카드에 사진을 보여 줄 때 얼굴이 가운데 오도록 잘라요. 처음부터 켜져 있고, 끄면 사진 가운데를 기준으로 잘라요.\n앱에서 보이는 썸네일만 이렇게 잘라 보여 주고, 원본 사진은 바뀌지 않아요.", "@face-crop"],
      ["날씨는 어떻게 넣나요?", "일기를 쓸 때 날씨 아이콘을 눌러 직접 고를 수 있어요.\nPRO는 애플 날씨(WeatherKit)로 지금 날씨를 넣을 수 있고, 지난 날짜의 일기에는 [과거 날씨 불러오기]로 그날 날씨를 가져올 수 있어요. 설정 › 꾸미기 › 오늘의 날씨 자동 추가를 켜면 새 일기에 자동으로 들어가요.", "@weather"],
      ["일기를 쓴 시간과 글자 수를 볼 수 있나요?", "12.1.3 버전부터 PRO는 작성 시간과 글자 수도 볼 수 있어요. 일기 상세 아래쪽과 MY 탭의 '글쓰기 기록'에 나와요. 설정 › 꾸미기에서 하나씩 켜고 끌 수 있어요.\n그전에 쓴 일기는 글자 수만 보여요."]
    ]},
    { t: "MY 탭 · 일기장 · 태그 · 장소", q: [
      ["일기장을 여러 개 만들 수 있나요?", "네, PRO에서 쓸 수 있어요. MY 탭 위쪽의 일기장 이름을 누르면 '내 일기장'이 열리고, '새 일기장'으로 만들 수 있어요.\nPRO가 끝나면 새로 만든 일기장은 보기 전용이 돼요(보기·검색·내보내기·옮기기·지우기는 돼요). 기본 일기장에는 계속 쓸 수 있어요.", "@journals"],
      ["태그·장소는 몇 개까지 만들 수 있나요?", "무료는 태그와 장소를 각각 3개까지, PRO는 제한 없이 만들 수 있어요.\n장소 지도는 설정 › 지도에서 구글 지도와 애플 지도 중에 고를 수 있어요.", ["@tags", "@map"]],
      ["장소 이름을 바꾸고 싶어요.", "MY 탭에서 '장소'를 고른 뒤, 목록에서 고치고 싶은 장소 오른쪽의 더보기(···) 버튼을 누르고 '수정'을 누르면 이름을 바꿀 수 있어요."]
    ]},
    { t: "꾸미기 · 글꼴", q: [
      ["글꼴을 바꾸려는데 '받기'가 나와요.", "앱 용량을 줄이려고 꾸밈 글꼴은 처음부터 앱에 넣지 않고, 고를 때 받아요. 설정 › 꾸미기 › 폰트 스타일에서 글꼴을 받아 주세요.\n받기와 모양 미리 보기는 누구나 할 수 있고, 일기에 적용하는 건 PRO 기능이에요. 받은 글꼴은 그 기기에만 저장돼서 새 기기에서는 다시 받아 주세요.", "@fonts"],
      ["내가 가진 글꼴을 쓰고 싶어요.", "설정 › 꾸미기 › 폰트 스타일에서 '내 글꼴 추가'를 누르고, 파일 앱에 있는 글꼴 파일(.ttf, .otf)을 골라 주세요. 적용은 PRO 기능이에요."]
    ]},
    { t: "위젯", q: [
      ["홈 화면 위젯은 어떻게 넣나요?", "홈 화면의 빈 곳을 길게 누른 뒤 왼쪽 위 '편집' › '위젯 추가'에서 카드 다이어리를 골라요. 지난해 같은 날의 일기를 보여 주는 '과거의 오늘'과 예전 일기를 하나 꺼내 주는 '추억 소환'이 있어요. 위젯은 무료예요.\n앱 잠금을 켜 두면 위젯의 사진은 흐리게, 제목은 가려서 보여 줘요.", "@widget"]
    ]},
    { t: "iCloud 백업 · 동기화", q: [
      ["iCloud 백업·동기화는 어떻게 쓰나요?", "따로 켤 필요 없어요. 아이폰이 iCloud에 로그인되어 있으면 일기·사진·동영상이 자동으로 내 iCloud에 저장되고, 같은 Apple 계정을 쓰는 기기끼리 맞춰져요.\n설정 › 데이터 관리 › iCloud 동기화에서 마지막 동기화 시각을 볼 수 있어요. 동기화 중에 홈 화면으로 나가도 잠금 화면에 진행률이 보이며 이어서 해요.", "@data"],
      ["유료인가요?", "iCloud 백업·동기화는 무료예요. PRO가 아니어도 쓸 수 있어요.\n다만 일기는 내 iCloud 공간(애플 기본 5GB)을 쓰기 때문에, 공간이 부족하면 애플의 iCloud+ 요금제가 필요할 수 있어요."],
      ["기기는 몇 대까지 쓸 수 있나요?", "개수 제한 없어요. 같은 Apple 계정으로 로그인한 아이폰·아이패드·맥이라면 모두 맞춰져요."],
      ["휴대폰을 바꾸거나 앱을 다시 설치했어요.", "예전과 같은 Apple 계정으로 로그인한 뒤 앱을 열면 iCloud의 일기를 자동으로 받아 와요. 화면 위에 'iCloud 동기화중 N%'가 보여요.\n일기·사진이 많으면 시간이 걸려요. 받는 동안 사진 칸이 잠깐 회색으로 보일 수 있으니, 와이파이에서 기다려 주세요.", "@sync-progress"],
      ["동기화가 안 돼요.", "아래를 확인해 주세요.\n· 아이폰이 iCloud에 로그인되어 있는지, 예전에 쓰던 것과 같은 Apple 계정인지\n· 아이폰 설정 › [내 이름] › iCloud에서 '카드 다이어리'와 'iCloud Drive'가 켜져 있는지\n· iCloud 저장 공간이 남아 있는지 (가득 차면 동기화가 멈춰요)\n확인한 뒤 앱의 설정 › 데이터 관리 › iCloud 동기화에서 [지금 동기화]를 눌러 주세요.", "@icloud"]
    ]},
    { t: "백업 · 내보내기", q: [
      ["백업 파일은 어떻게 만들고 되살리나요?", "설정 › 데이터 관리 › 백업 / 복원에서 '백업 파일 만들기'를 누르면 .zip 파일이 만들어져요. iCloud Drive 같은 안전한 곳으로 옮겨 두세요.\n되살릴 때는 같은 화면에서 저장해 둔 백업 파일을 골라요. 일기장이 여러 개면 어느 일기장에 넣을지 고를 수 있어요. Day One·Journey 앱의 백업 파일도 가져올 수 있어요.", "@backup"],
      ["백업 파일 만들기가 중간에 멈추거나 실패해요.", "12.1.2 버전부터 더 안정적으로 만들어져요. 앱을 최신 버전으로 업데이트해 주세요.\n· 백업 파일에는 사진·동영상이 그대로 들어가서, 그 크기만큼 기기에 빈 공간이 필요해요. 공간이 모자라면 얼마나 비워야 하는지 알려 드려요.\n· 만드는 동안 홈 화면으로 나가도 이어서 만들고, 잠금 화면에 진행률이 보여요. 화면도 저절로 꺼지지 않아요.\n· 다른 화면에 갔다 와도 만들던 백업이 그대로 이어져요.\n앱 전환기에서 카드 다이어리를 위로 밀어 끄면 멈춰요. 그래도 안 되면 기간을 1년씩 나눠서 만들어 보세요."],
      ["지운 일기를 되살릴 수 있나요?", "지운 일기는 바로 사라지지 않고 휴지통에 보관돼요. 설정 › 데이터 관리 › 휴지통에서 복구하거나 완전히 지울 수 있어요.\n휴지통에서 지우면 이 기기와 iCloud에서 지워지고, 다른 기기의 휴지통은 그대로 남아요.", "@trash"],
      ["PDF나 TXT로 내보내고 싶어요.", "설정 › 데이터 관리 › 내보내기에서 기간을 골라 PDF·TXT 파일로 내보낼 수 있어요. 내보내기는 PRO 기능이에요.", "@export"],
      ["PDF로 내보낼 때 앱이 꺼져요.", "일기가 많아 PDF 파일이 너무 커질 때 생겨요. 기간을 1년이나 한 달 단위로 나눠서 내보내 주세요."]
    ]},
    { t: "잠금 · 개인정보", q: [
      ["일기에 잠금을 걸고 싶어요.", "설정 › 잠금에서 켤 수 있어요. Face ID·Touch ID 잠금은 무료, 비밀번호 잠금은 PRO 기능이에요.", "@lock"],
      ["비밀번호를 잊어버렸어요.", "비밀번호는 저희도 알 수 없어서 되찾을 수 없어요. 앱을 지우고 다시 설치하면 비밀번호가 풀려요.\niCloud 동기화를 쓰고 있었다면 다시 설치한 뒤 일기가 자동으로 돌아와요. 동기화를 쓰지 않았다면 앱을 지울 때 일기도 지워지니 꼭 확인해 주세요."],
      ["다른 사람이 내 일기를 볼 수 있나요?", "아니요. 일기는 내 기기와 내 iCloud(나만 열 수 있는 공간)에만 저장돼서, 개발진을 포함해 누구도 볼 수 없어요.\n같은 이유로 저희가 대신 되살려 드릴 수도 없어요. 가끔 백업 파일도 만들어 두세요."]
    ]},
    { t: "계정 · 데이터 삭제", q: [
      ["데이터를 한 번에 지우고 싶어요.", "iCloud에 저장된 카드 다이어리 데이터를 지운 뒤 앱을 삭제하면 돼요.\n1. 아이폰 설정 › [내 이름] › iCloud › 저장 공간 관리 › 카드 다이어리에서 '데이터 삭제'를 눌러요.\n2. 카드 다이어리 앱을 삭제해요. 아이패드·맥에서도 쓰고 있었다면 그 기기에서도 앱을 삭제해 주세요.\n지운 일기는 되살릴 수 없어요. 남기고 싶은 일기가 있다면 먼저 설정 › 데이터 관리 › 백업 / 복원에서 백업 파일을 만들어 두세요."],
      ["회원 탈퇴는 어떻게 하나요?", "카드 다이어리는 따로 회원 가입을 하지 않아요. 아이폰에 로그인한 Apple 계정(Apple ID)으로 사용자를 구분해서, 탈퇴할 회원 계정이 따로 없어요.\n일기 데이터와 PRO 결제도 모두 그 Apple 계정에 묶여 있어요. 그래서 다른 Apple 계정으로 로그인하면 예전 일기와 결제 내역이 보이지 않을 수 있어요.\n데이터를 모두 지우고 싶다면 바로 위 '데이터를 한 번에 지우고 싶어요'를 참고해 주세요."]
    ]},
    { t: "PRO · 결제", q: [
      ["PRO는 무엇이 다른가요?", "일기 하나에 사진·동영상 20개, 동영상 첨부, 라이브 포토, 일기장 여러 개, 다양한 글꼴·텍스트 스타일, 감정 아이콘, 즐겨보는 일기, 비밀번호 잠금, PDF·TXT 내보내기, 태그·장소 무제한, 현재 날씨·현재 장소 넣기 등을 쓸 수 있어요. 12.1.3 버전부터 PRO는 작성 시간과 글자 수도 볼 수 있어요. 12.1.3 버전부터 PRO는 사진마다 설명도 남길 수 있어요.\n가격과 이용권은 앱의 설정 › PRO 기능에서 볼 수 있어요. 이미 평생 이용권을 구매하신 분은 지금처럼 계속 PRO를 쓰실 수 있어요."],
      ["다른 기기나 새 휴대폰에서 PRO를 쓰고 싶어요.", "같은 Apple 계정이라면 한 번 결제로 모든 기기에서 쓸 수 있어요. 새 기기에서 설정 › PRO 기능을 열고 '구매 복원'을 눌러 주세요."],
      ["Apple 계정을 바꿨더니 PRO와 예전 일기가 안 보여요.", "PRO 결제는 결제할 때 쓴 Apple 계정에 묶여 있어요. iCloud는 지금 계정 그대로 두고, 구입용 계정만 예전 계정으로 바꾸면 다시 쓸 수 있어요.\n1. 아이폰 설정 › [내 이름] › 미디어 및 구입 항목에서 로그아웃해요.\n2. '미디어 및 구입 항목'을 다시 눌러 예전 Apple 계정으로 로그인해요.\n3. 카드 다이어리의 설정 › PRO 기능에서 '구매 복원'을 눌러요.\n예전 일기는 예전 계정의 iCloud에 있어요. 예전 계정을 쓰는 기기의 카드 다이어리에서 설정 › 데이터 관리 › 백업 / 복원으로 백업 파일을 만든 뒤, 새 기기에서 그 파일을 복원해 주세요."],
      ["예전 Apple 계정에서 산 것을 새 계정으로 옮길 수 있나요?", "애플의 '구입 항목 이전'으로 예전 계정에서 산 것을 지금 계정으로 옮길 수 있어요.\n1. 아이폰 설정 › [내 이름] › 미디어 및 구입 항목에서 로그아웃한 뒤 예전 계정으로 로그인해요.\n2. 미디어 및 구입 항목 › 계정 보기 › 구입 항목 이전을 누르고 안내를 따라요.\n3. 끝나면 미디어 및 구입 항목을 지금 계정으로 바꾸고, 카드 다이어리에서 '구매 복원'을 눌러요.\n앱에서 결제한 PRO도 옮겨지는지는 애플 안내에 나와 있지 않아요. 옮긴 뒤에는 예전 계정으로 구매 복원을 할 수 없으니, 바로 위 질문의 방법을 먼저 써 보세요. iCloud의 일기는 옮겨지지 않아요.\n두 계정의 나라가 같아야 하는 등 조건이 있어요. 애플 안내: support.apple.com/ko-kr/117294"],
      ["구독을 해지하고 싶어요.", "구독은 아이폰 설정 › [내 이름] › 구독에서 바꾸거나 해지할 수 있어요. 해지해도 이미 결제한 기간이 끝날 때까지는 PRO를 쓸 수 있어요."],
      ["결제가 잘못됐어요. (이중 결제·환불)", "결제는 애플이 관리해서 저희가 내역을 볼 수 없어요. reportaproblem.apple.com 에서 환불을 요청하거나 애플 고객센터(080-333-4000)에 문의해 주세요."]
    ]}
  ]
};
window.FAQ_KO_UI = { _title: "카드 다이어리 - 도움말", title: "도움말", contact_t: "답을 찾지 못하셨나요?", contact_d: "앱의 설정 › 1:1 문의로 남겨 주시면 확인 후 답변 드릴게요. 답변은 같은 화면의 '내 문의 내역'에서 볼 수 있고, 앱을 다시 설치해도 그대로 남아 있어요." };
(function () {
  var root = document.documentElement;
  var page = (root.lang || 'en').indexOf('ko') === 0 ? 'ko' : 'en';
  /* 목록·규칙은 notice/notice.js 와 같게 (웍스 NOTICE_TARGET_LANGS) */
  var LANGS = [
    ['ko', '한국어'], ['en', 'English'], ['ja', '日本語'], ['zh-Hans', '简体中文'], ['zh-Hant', '繁體中文'],
    ['es', 'Español'], ['fr', 'Français'], ['de', 'Deutsch'], ['it', 'Italiano'], ['pt-BR', 'Português (Brasil)'],
    ['ru', 'Русский'], ['nl', 'Nederlands'], ['pl', 'Polski'], ['tr', 'Türkçe'], ['vi', 'Tiếng Việt'],
    ['th', 'ไทย'], ['id', 'Bahasa Indonesia'], ['ms', 'Bahasa Melayu'], ['hi', 'हिन्दी'], ['ar', 'العربية'],
    ['he', 'עברית'], ['fa', 'فارسی'], ['uk', 'Українська'], ['cs', 'Čeština'], ['sk', 'Slovenčina'],
    ['hu', 'Magyar'], ['ro', 'Română'], ['bg', 'Български'], ['hr', 'Hrvatski'], ['el', 'Ελληνικά'],
    ['sv', 'Svenska'], ['da', 'Dansk'], ['fi', 'Suomi'], ['nn-NO', 'Norsk'], ['ca', 'Català']
  ];
  var RTL = { ar: 1, he: 1, fa: 1 };
  function normLang(raw) {
    var v = String(raw || '').trim().replace(/_/g, '-').toLowerCase();
    if (!v) return 'en';
    if (v.indexOf('ko') === 0) return 'ko';
    if (v.indexOf('zh') === 0) return /hant|tw|hk|mo/.test(v) ? 'zh-Hant' : 'zh-Hans';
    if (v.indexOf('pt') === 0) return 'pt-BR';
    if (v === 'no' || v.indexOf('nb') === 0 || v.indexOf('nn') === 0 || v.indexOf('no-') === 0) return 'nn-NO';
    var i;
    for (i = 0; i < LANGS.length; i++) if (LANGS[i][0].toLowerCase() === v) return LANGS[i][0];
    var base = v.split('-')[0];
    if (base === 'iw') return 'he';
    if (base === 'in') return 'id';
    for (i = 0; i < LANGS.length; i++) if (LANGS[i][0].toLowerCase() === base) return LANGS[i][0];
    return 'en';
  }
  var lang = (function () {
    if (page === 'ko') return 'ko';
    var forced = new URLSearchParams(location.search).get('nl');
    if (forced) return normLang(forced) === 'ko' ? 'en' : normLang(forced);
    try {
      var picked = localStorage.getItem('notice-lang');
      if (picked && picked !== 'ko') return normLang(picked);
      if (localStorage.getItem('site-lang') === 'en') return 'en';
    } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    return /^ko/i.test(nav) ? 'en' : normLang(nav);
  })();
  var SHOT = { ko: 1, ja: 1, 'zh-Hans': 1, 'zh-Hant': 1 };
  /* 지금 보는 언어를 기억 → 첫 화면·공지·FAQ 어디로 가도 같은 언어 (레인 12-14, 앱 안 화면 ?app=1 은 빼고) */
  try { if (new URLSearchParams(location.search).get('app') !== '1') { localStorage.setItem('notice-lang', lang); localStorage.setItem('site-lang', lang === 'ko' ? 'ko' : 'en'); } } catch (e) {}

  /* 답 안의 주소(reportaproblem.apple.com · 애플 공식 안내 support.apple.com/<언어>/<번호>)는 눌러서 열리게 */
  var LINK = /((?:reportaproblem\.apple\.com|support\.apple\.com\/[a-z]{2}-[a-z]{2}\/\d+)\/?)/;
  function addText(el, text) {
    text.split(LINK).forEach(function (part, i) {
      if (i % 2) { var a = document.createElement('a'); a.href = 'https://' + part.replace(/\/$/, ''); a.textContent = part; a.rel = 'noopener'; el.appendChild(a); }
      else if (part) el.appendChild(document.createTextNode(part));
    });
  }
  function addShots(box, spec) {
    var list = [].concat(spec);
    var wrap = document.createElement('div'); wrap.className = 'shots' + (list.length > 1 ? ' two' : '');
    list.forEach(function (name) {
      var img = document.createElement('img');
      img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.className = 'shot';
      if (name.charAt(0) !== '@') { img.src = name; wrap.appendChild(img); return; }
      img.className = '';
      var ph = document.createElement('span'); ph.className = 'ph'; ph.appendChild(img);
      var key = name.slice(1), first = SHOT[lang] ? lang : 'en';
      var tries = first === 'en' || first === 'ko' ? [first] : [first, 'en'];
      img.onload = function () { ph.classList.add('ready'); };
      img.onerror = function () { tries.shift(); if (tries.length) img.src = '/faq/img/' + tries[0] + '/' + key + '.webp'; else { ph.remove(); if (!wrap.children.length) wrap.remove(); } };
      img.src = '/faq/img/' + tries[0] + '/' + key + '.webp';
      wrap.appendChild(ph);
    });
    box.appendChild(wrap);
  }
  /* '자주하는 질문' → '도움말' (레인 2026-12-19): 제목 · 검색 칸 안내 · 결과 없음 · '전체' 칸. l10n 파일의 title 보다 이게 먼저 */
  var HELP = {
    ko: ['도움말', '궁금한 걸 검색해 보세요', '찾는 내용이 없어요. 다른 말로 검색해 보세요.', '전체'],
    en: ['Help', 'Search for help', 'No results. Try different words.', 'All'],
    ar: ['المساعدة', 'ابحث عن المساعدة', 'لا توجد نتائج. جرّب كلمات أخرى.', 'الكل'],
    bg: ['Помощ', 'Търсене в помощта', 'Няма резултати. Опитайте с други думи.', 'Всички'],
    ca: ['Ajuda', "Cerca a l'ajuda", 'No hi ha resultats. Prova amb altres paraules.', 'Tot'],
    cs: ['Nápověda', 'Hledat v nápovědě', 'Nic nenalezeno. Zkuste jiná slova.', 'Vše'],
    da: ['Hjælp', 'Søg i hjælp', 'Ingen resultater. Prøv andre ord.', 'Alle'],
    de: ['Hilfe', 'Hilfe durchsuchen', 'Keine Ergebnisse. Versuche andere Wörter.', 'Alle'],
    el: ['Βοήθεια', 'Αναζήτηση στη βοήθεια', 'Δεν βρέθηκαν αποτελέσματα. Δοκιμάστε άλλες λέξεις.', 'Όλα'],
    es: ['Ayuda', 'Buscar en la ayuda', 'No hay resultados. Prueba con otras palabras.', 'Todo'],
    fa: ['راهنما', 'جستجو در راهنما', 'نتیجه‌ای پیدا نشد. واژه‌های دیگری را امتحان کنید.', 'همه'],
    fi: ['Ohje', 'Hae ohjeista', 'Ei tuloksia. Kokeile muita sanoja.', 'Kaikki'],
    fr: ['Aide', "Rechercher dans l'aide", 'Aucun résultat. Essayez d’autres mots.', 'Tout'],
    he: ['עזרה', 'חיפוש בעזרה', 'לא נמצאו תוצאות. נסו מילים אחרות.', 'הכול'],
    hi: ['सहायता', 'सहायता में खोजें', 'कोई परिणाम नहीं मिला। दूसरे शब्द आज़माएँ।', 'सभी'],
    hr: ['Pomoć', 'Pretraži pomoć', 'Nema rezultata. Pokušajte drugim riječima.', 'Sve'],
    hu: ['Súgó', 'Keresés a súgóban', 'Nincs találat. Próbálj más szavakat.', 'Mind'],
    id: ['Bantuan', 'Cari bantuan', 'Tidak ada hasil. Coba kata lain.', 'Semua'],
    it: ['Aiuto', "Cerca nell'aiuto", 'Nessun risultato. Prova con altre parole.', 'Tutto'],
    ja: ['ヘルプ', 'ヘルプを検索', '見つかりませんでした。別の言葉で検索してください。', 'すべて'],
    ms: ['Bantuan', 'Cari bantuan', 'Tiada hasil. Cuba perkataan lain.', 'Semua'],
    nl: ['Help', 'Zoeken in help', 'Geen resultaten. Probeer andere woorden.', 'Alles'],
    'nn-NO': ['Hjelp', 'Søk i hjelp', 'Ingen resultat. Prøv andre ord.', 'Alle'],
    pl: ['Pomoc', 'Szukaj w pomocy', 'Brak wyników. Spróbuj innych słów.', 'Wszystko'],
    'pt-BR': ['Ajuda', 'Pesquisar na ajuda', 'Nenhum resultado. Tente outras palavras.', 'Tudo'],
    ro: ['Ajutor', 'Caută în ajutor', 'Niciun rezultat. Încearcă alte cuvinte.', 'Toate'],
    ru: ['Помощь', 'Поиск по справке', 'Ничего не найдено. Попробуйте другие слова.', 'Все'],
    sk: ['Pomocník', 'Hľadať v pomocníkovi', 'Nič sa nenašlo. Skúste iné slová.', 'Všetko'],
    sv: ['Hjälp', 'Sök i hjälpen', 'Inga resultat. Prova andra ord.', 'Alla'],
    th: ['ความช่วยเหลือ', 'ค้นหาความช่วยเหลือ', 'ไม่พบผลลัพธ์ ลองใช้คำอื่น', 'ทั้งหมด'],
    tr: ['Yardım', 'Yardımda ara', 'Sonuç bulunamadı. Başka kelimeler deneyin.', 'Tümü'],
    uk: ['Довідка', 'Пошук у довідці', 'Нічого не знайдено. Спробуйте інші слова.', 'Усі'],
    vi: ['Trợ giúp', 'Tìm trong trợ giúp', 'Không có kết quả. Hãy thử từ khác.', 'Tất cả'],
    'zh-Hans': ['帮助', '搜索帮助', '没有找到结果，请换个说法试试。', '全部'],
    'zh-Hant': ['說明', '搜尋說明', '找不到結果，請換個說法試試。', '全部']
  };
  /* 묶음 칸 아이콘 (레인 2026-12-19). 묶음 순서는 모든 언어가 같다: 기기 · 일기 탭 · 일기 쓰기 · MY 탭 · 꾸미기 · 위젯 · iCloud · 백업 · 잠금 · 계정 · PRO */
  var CAT_ICONS = {
    all: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    0: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    1: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    2: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
    3: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1-3.8 4-5.8 7.5-5.8s6.5 2 7.5 5.8"/>',
    4: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.3 0 2-.8 2-1.8 0-1.3-1.2-1.6-1.2-2.8 0-1 .8-1.7 1.8-1.7h2.2a3.7 3.7 0 0 0 3.7-3.7C20.5 6.6 16.7 3.5 12 3.5z"/><circle cx="7.8" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.8" r="1"/>',
    5: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><rect x="7" y="7" width="5" height="5" rx="1.2"/><path d="M15 8h2.5M15 11h2.5M7 16h10.5"/>',
    6: '<path d="M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.5 1.3A3.9 3.9 0 0 1 17.5 18.5z"/>',
    7: '<rect x="3.5" y="4.5" width="17" height="4.5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
    8: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    9: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="10" r="2.8"/><path d="M6.8 18.2c1.1-2.2 3-3.3 5.2-3.3s4.1 1.1 5.2 3.3"/>',
    10: '<path d="M4 8l4 3.5L12 5l4 6.5L20 8l-1.6 10.5H5.6z"/>'
  };
  /* 검색: 질문·답 글에서 찾는다 (띄어쓰기·대소문자 무시, 여러 낱말이면 모두 들어간 것만) */
  function norm(t) { return String(t || '').toLowerCase().replace(/\s+/g, ''); }
  function setupSearch(box, words) {
    var wrap = document.querySelector('.help-tools');
    if (!wrap) {
      wrap = document.createElement('div'); wrap.className = 'help-tools';
      wrap.innerHTML = '<label class="help-search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg><input type="search" autocomplete="off"></label><nav class="help-cats"></nav>';
      box.parentNode.insertBefore(wrap, box);
    }
    var input = wrap.querySelector('input');
    input.placeholder = words[1]; input.setAttribute('aria-label', words[1]);
    var cats = wrap.querySelector('.help-cats');
    cats.setAttribute('aria-label', words[0]);
    cats.innerHTML = '';
    var secs = [].slice.call(box.querySelectorAll('.sec'));
    function catBtn(icon, label) {
      var b = document.createElement('button'); b.type = 'button';
      b.innerHTML = '<svg class="ci" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icon || '') + '</svg><span></span>';
      b.lastChild.textContent = label; cats.appendChild(b); return b;
    }
    var all = catBtn(CAT_ICONS.all, words[3]); all.className = 'on';
    secs.forEach(function (h, i) { catBtn(CAT_ICONS[i], h.textContent).dataset.sec = h.id; });
    var empty = document.querySelector('.help-empty');
    if (!empty) { empty = document.createElement('p'); empty.className = 'help-empty'; box.parentNode.insertBefore(empty, box.nextSibling); }
    empty.textContent = words[2]; empty.hidden = true;
    var curSec = '';
    function apply() {
      var terms = input.value.trim().split(/\s+/).map(norm).filter(Boolean);
      var shown = 0;
      secs.forEach(function (h) {
        var list = h.nextElementSibling, n = 0;
        var inSec = !curSec || curSec === h.id;
        [].forEach.call(list.children, function (d) {
          var ok = inSec && terms.every(function (t) { return d.dataset.text.indexOf(t) >= 0; });
          d.hidden = !ok; if (ok) n++;
          if (terms.length) d.open = ok && shown + n <= 3; /* 찾은 것 앞의 3개는 답을 펼쳐 둔다 */
        });
        h.hidden = list.hidden = !n; shown += n;
      });
      empty.hidden = shown > 0;
    }
    input.oninput = apply;
    cats.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      [].forEach.call(cats.children, function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      curSec = b.dataset.sec || ''; apply();
    };
    var q = new URLSearchParams(location.search).get('q');
    if (q) { input.value = q; apply(); }
  }
  /* 맥·아이패드 단축키 + 사진 끌어다 놓기 (12.1.2) 는 아직 시험 전이라 모든 언어에서 숨긴다 (레인 2026-12-22). 글은 그대로 둠.
   * 시험이 끝나면 false 로만 바꾸면 다시 보인다.
   * - 단축키 질문(답에 ⌘N 이 있는 것)은 통째로
   * - '사진·동영상은 어떻게 넣나요?' 는 끌어다 놓기 줄(12.1.2)과 첫 줄('세 가지 방법이 있어요')만 */
  var HIDE_MAC_KEYS_DROP = true;
  function visibleRows(rows) {
    if (!HIDE_MAC_KEYS_DROP) return rows;
    return rows.filter(function (row) { return row[1].indexOf('⌘N') < 0; }).map(function (row) {
      var lines = row[1].split('\n');
      var kept = lines.filter(function (line) { return !(line.charAt(0) === '·' && line.indexOf('12.1.2') >= 0); });
      if (kept.length === lines.length) return row;
      return [row[0], kept.slice(1).join('\n')].concat(row.slice(2));
    });
  }
  function setText(sel, v) { var el = document.querySelector(sel); if (el && v != null) el.textContent = v; }
  function render(data, code) {
    root.lang = code;
    root.dir = RTL[code] ? 'rtl' : 'ltr';
    var ui = data.ui;
    var words = HELP[code] || HELP.en;
    document.title = (ui._title ? ui._title.split(' - ')[0] : 'Card Diary') + ' - ' + words[0];
    setText('h1', words[0]);
    setText('.contact strong', ui.contact_t);
    setText('.contact p', ui.contact_d);
    var box = document.getElementById('faq');
    if (!box) return;
    box.innerHTML = '';
    data.faq.forEach(function (group, gi) {
      var h = document.createElement('h2'); h.className = 'sec'; h.id = 'sec-' + (gi + 1); h.textContent = group.t; box.appendChild(h);
      var list = document.createElement('div'); list.className = 'list';
      visibleRows(group.q).forEach(function (row) {
        var d = document.createElement('details');
        d.dataset.text = norm(row[0] + ' ' + row[1] + ' ' + group.t);
        var s = document.createElement('summary');
        var q = document.createElement('span'); q.className = 'q'; q.textContent = row[0];
        s.appendChild(q); d.appendChild(s);
        var a = document.createElement('div'); a.className = 'a';
        row[1].split('\n').forEach(function (line, idx) { if (idx) a.appendChild(document.createElement('br')); addText(a, line); });
        if (row[2]) addShots(a, row[2]);
        d.appendChild(a); list.appendChild(d);
      });
      box.appendChild(list);
    });
    setupSearch(box, words);
  }
  /* 한국어는 이 파일, 그 밖은 /faq/l10n/<언어>.js 를 불러온다 (없으면 English) */
  function load(code, done) {
    if (code === 'ko') return done({ ui: window.FAQ_KO_UI, faq: window.FAQ.ko }, 'ko');
    var have = window.FAQ_L10N && window.FAQ_L10N[code];
    if (have) return done(have, code);
    var sc = document.createElement('script');
    sc.src = '/faq/l10n/' + code + '.js';
    sc.onload = function () { var d = window.FAQ_L10N && window.FAQ_L10N[code]; if (d) done(d, code); else if (code !== 'en') load('en', done); };
    sc.onerror = function () { if (code !== 'en') load('en', done); };
    document.head.appendChild(sc);
  }
  if (lang !== 'ko') load(lang, function () {}); /* 머리 단계에서 미리 받기 시작 */

  function setupTop() {
    var q = new URLSearchParams(location.search);
    var home = document.querySelector('.page-top a.home');
    /* 홈으로 갈 때 보던 언어 그대로 (레인 12-14 '페이지끼리 언어 이어지게') */
    if (home) { var hq = new URLSearchParams(q); hq.delete('lang'); hq.set('nl', lang); home.href = '/?' + hq.toString(); }
    var select = document.querySelector('.page-top .lang-select');
    if (!select || select.getAttribute('data-faq')) return;
    select.setAttribute('data-faq', '1');
    select.innerHTML = '';
    select.setAttribute('aria-label', page === 'ko' ? '언어 선택' : 'Language');
    LANGS.forEach(function (l) {
      var opt = document.createElement('option');
      opt.value = l[0]; opt.textContent = l[1]; opt.lang = l[0];
      if (l[0] === lang) opt.selected = true;
      select.appendChild(opt);
    });
    (function fitWidth() {
      var probe = document.createElement('span');
      var cs = getComputedStyle(select);
      probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:' + cs.font;
      probe.textContent = select.options[select.selectedIndex].textContent;
      document.body.appendChild(probe);
      var w = probe.getBoundingClientRect().width;
      document.body.removeChild(probe);
      select.style.width = Math.ceil(w + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 2) + 'px';
      if (document.fonts && document.fonts.ready && !fitWidth.done) { fitWidth.done = true; document.fonts.ready.then(fitWidth); }
    })();
    select.addEventListener('change', function () {
      var code = select.value, toKo = code === 'ko';
      var nq = new URLSearchParams(location.search);
      nq.delete('lang'); nq.delete('nl');
      if (!toKo && code !== 'en') nq.set('nl', code);
      try { localStorage.setItem('notice-lang', code); localStorage.setItem('site-lang', toKo ? 'ko' : 'en'); } catch (e) {}
      var s = nq.toString();
      location.href = '/faq/' + (toKo ? 'ko' : 'en') + '/' + (s ? '?' + s : '');
    });
  }
  /* site.js 가 테마·앱 표시를 정한 뒤(site-lang) 글을 그린다 — 언어는 위 규칙이 정한다 */
  document.addEventListener('site-lang', function () { setupTop(); load(lang, render); });
})();

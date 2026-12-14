/* 카드 다이어리 자주하는 질문 (한국어 2026-12-14 최신화 — 앱 최신 코드·설정 메뉴 이름 기준. 특정 버전 전용 묶음은 두지 않고 내용을 최신으로 고친다)
 * /faq/ko/ 와 /faq/en/ 이 같이 쓴다. 언어는 assets/site.js 가 정한다(?lang, 오른쪽 위 버튼, 기기 언어).
 * 묶음마다 { t: 묶음 이름, q: [[질문, 답, (그림)], …] }. 답 안의 줄바꿈은 \n.
 * 그림: "/faq/img/x.png" 처럼 주소를 쓰면 그대로, "@이름"(또는 그 배열)이면 앱 화면 캡처 /faq/img/{화면 언어}/이름.webp.
 *   화면 언어 = 한국어 페이지는 ko, 그 밖에는 기기 언어가 일본어 ja·중국어 간체 zh-Hans·번체 zh-Hant 면 그 언어, 나머지는 en.
 *   ja·zh 그림이 없으면 en 으로 대신 보여 주고, 그림이 없으면 숨긴다.
 * 화면 이름은 앱 설정 메뉴 이름과 같게 쓴다 (설정 › 데이터 관리 › iCloud 동기화 등). */
window.FAQ = {
  ko: [
    { t: "지원 기기 · 업데이트", q: [
      ["어떤 기기에서 쓸 수 있나요?", "아이폰(iPhone Duo 포함)·아이패드는 iOS 26 이상, 맥은 Apple 실리콘 맥(macOS 26 이상)의 App Store에서 받을 수 있어요. 같은 Apple 계정이면 iCloud로 일기가 이어져요.\niPhone Duo는 접었을 때는 아이폰 화면으로, 펼쳤을 때는 넓은 화면에 맞춰 보여 줘요."],
      ["업데이트가 보이지 않아요.", "최신 버전은 iOS 26 이상에서 받을 수 있어요. 아이폰 설정 › 일반 › 소프트웨어 업데이트에서 iOS를 먼저 올려 주세요.\niOS를 올리지 않아도 지금 쓰던 버전은 그대로 쓸 수 있고, 일기도 iCloud에 그대로 남아 있어요."],
      ["업데이트하면 예전 일기는 어떻게 되나요?", "그대로 있어요. 앱을 지우지 말고 앱스토어에서 업데이트만 해 주세요. 일기·사진·설정이 모두 그대로 이어져요.\n혹시 모르니 업데이트 전에 설정 › 데이터 관리 › 백업 / 복원에서 백업 파일을 하나 만들어 두면 더 안심이에요."]
    ]},
    { t: "iCloud 백업 · 동기화", q: [
      ["iCloud 백업·동기화는 어떻게 쓰나요?", "따로 켤 필요 없어요. 아이폰이 iCloud에 로그인되어 있으면 일기·사진·동영상이 자동으로 내 iCloud에 저장되고, 같은 Apple 계정을 쓰는 기기끼리 맞춰져요.\n설정 › 데이터 관리 › iCloud 동기화에서 마지막 동기화 시각을 볼 수 있어요. 동기화 중에 홈 화면으로 나가도 잠금 화면에 진행률이 보이며 이어서 해요.", "@data"],
      ["유료인가요?", "iCloud 백업·동기화는 무료예요. PRO가 아니어도 쓸 수 있어요.\n다만 일기는 내 iCloud 공간(애플 기본 5GB)을 쓰기 때문에, 공간이 부족하면 애플의 iCloud+ 요금제가 필요할 수 있어요."],
      ["기기는 몇 대까지 쓸 수 있나요?", "개수 제한 없어요. 같은 Apple 계정으로 로그인한 아이폰·아이패드·맥이라면 모두 맞춰져요."],
      ["휴대폰을 바꾸거나 앱을 다시 설치했어요.", "예전과 같은 Apple 계정으로 로그인한 뒤 앱을 열면 iCloud의 일기를 자동으로 받아 와요. 화면 위에 'iCloud 동기화중 N%'가 보여요.\n일기·사진이 많으면 시간이 걸려요. 받는 동안 사진 칸이 잠깐 회색으로 보일 수 있으니, 와이파이에서 기다려 주세요.", "@sync-progress"],
      ["동기화가 안 돼요.", "아래를 확인해 주세요.\n· 아이폰이 iCloud에 로그인되어 있는지, 예전에 쓰던 것과 같은 Apple 계정인지\n· 아이폰 설정 › [내 이름] › iCloud에서 '카드 다이어리'와 'iCloud Drive'가 켜져 있는지\n· iCloud 저장 공간이 남아 있는지 (가득 차면 동기화가 멈춰요)\n확인한 뒤 앱의 설정 › 데이터 관리 › iCloud 동기화에서 [지금 동기화]를 눌러 주세요.", "@icloud"],
      ["지운 일기를 되살릴 수 있나요?", "지운 일기는 바로 사라지지 않고 휴지통에 보관돼요. 설정 › 데이터 관리 › 휴지통에서 복구하거나 완전히 지울 수 있어요.\n휴지통에서 지우면 이 기기와 iCloud에서 지워지고, 다른 기기의 휴지통은 그대로 남아요.", "@trash"],
      ["다른 사람이 내 일기를 볼 수 있나요?", "아니요. 일기는 내 기기와 내 iCloud(나만 열 수 있는 공간)에만 저장돼서, 개발진을 포함해 누구도 볼 수 없어요.\n같은 이유로 저희가 대신 되살려 드릴 수도 없어요. 가끔 백업 파일도 만들어 두세요."]
    ]},
    { t: "백업 · 내보내기", q: [
      ["백업 파일은 어떻게 만들고 되살리나요?", "설정 › 데이터 관리 › 백업 / 복원에서 '백업 파일 만들기'를 누르면 .zip 파일이 만들어져요. iCloud Drive 같은 안전한 곳으로 옮겨 두세요.\n되살릴 때는 같은 화면에서 저장해 둔 백업 파일을 골라요. 일기장이 여러 개면 어느 일기장에 넣을지 고를 수 있어요. Day One·Journey 앱의 백업 파일도 가져올 수 있어요.", "@backup"],
      ["PDF나 TXT로 내보내고 싶어요.", "설정 › 데이터 관리 › 내보내기에서 기간을 골라 PDF·TXT 파일로 내보낼 수 있어요. 내보내기는 PRO 기능이에요.", "@export"],
      ["PDF로 내보낼 때 앱이 꺼져요.", "일기가 많아 PDF 파일이 너무 커질 때 생겨요. 기간을 1년이나 한 달 단위로 나눠서 내보내 주세요."]
    ]},
    { t: "일기 쓰기 · 사진 · 동영상", q: [
      ["사진과 동영상은 몇 개까지 넣을 수 있나요?", "무료는 일기 하나에 사진 3장까지, PRO는 사진과 동영상을 합쳐 20개까지 넣을 수 있어요.", "@photos"],
      ["동영상이 안 골라져요.", "동영상은 PRO에서 쓸 수 있고, 3분 이하만 넣을 수 있어요. 더 긴 영상은 사진 앱에서 길이를 자른 뒤 다시 골라 주세요.\n720p보다 큰 영상은 용량을 아끼려고 720p로 줄여서 저장해요. 사진·동영상은 내 iCloud 공간을 써요."],
      ["사진에서 얼굴이 잘려 보여요.", "설정 › 꾸미기 › 얼굴 맞춤 자르기를 켜면 카드에 사진을 보여 줄 때 얼굴이 가운데 오도록 잘라요. 처음부터 켜져 있고, 끄면 사진 가운데를 기준으로 잘라요.\n앱에서 보이는 썸네일만 이렇게 잘라 보여 주고, 원본 사진은 바뀌지 않아요.", "@face-crop"],
      ["날씨는 어떻게 넣나요?", "일기를 쓸 때 날씨 아이콘을 눌러 직접 고를 수 있어요.\nPRO는 애플 날씨(WeatherKit)로 지금 날씨를 넣을 수 있고, 지난 날짜의 일기에는 [과거 날씨 불러오기]로 그날 날씨를 가져올 수 있어요. 설정 › 꾸미기 › 오늘의 날씨 자동 추가를 켜면 새 일기에 자동으로 들어가요.", "@weather"],
      ["태그·장소는 몇 개까지 만들 수 있나요?", "무료는 태그와 장소를 각각 3개까지, PRO는 제한 없이 만들 수 있어요.\n장소 지도는 설정 › 지도에서 구글 지도와 애플 지도 중에 고를 수 있어요.", ["@tags", "@map"]]
    ]},
    { t: "일기장 · 검색 · 위젯", q: [
      ["일기장을 여러 개 만들 수 있나요?", "네, PRO에서 쓸 수 있어요. MY 탭 위쪽의 일기장 이름을 누르면 '내 일기장'이 열리고, '새 일기장'으로 만들 수 있어요.\nPRO가 끝나면 새로 만든 일기장은 보기 전용이 돼요(보기·검색·내보내기·옮기기·지우기는 돼요). 기본 일기장에는 계속 쓸 수 있어요.", "@journals"],
      ["지난 일기를 찾고 싶어요.", "홈 화면 위의 돋보기를 누르면 검색 화면이 열려요. 제목·본문·날짜·장소·태그로 찾을 수 있고, '2024년 3월'·'3월 15일'·'토요일'처럼 날짜로도 찾아져요. 기간을 정해서 좁혀 볼 수도 있어요.", "@search"],
      ["홈 화면 위젯은 어떻게 넣나요?", "홈 화면의 빈 곳을 길게 누른 뒤 왼쪽 위 '편집' › '위젯 추가'에서 카드 다이어리를 골라요. 지난해 같은 날의 일기를 보여 주는 '과거의 오늘'과 예전 일기를 하나 꺼내 주는 '추억 소환'이 있어요. 위젯은 무료예요.\n앱 잠금을 켜 두면 위젯의 사진은 흐리게, 제목은 가려서 보여 줘요.", "@widget"]
    ]},
    { t: "꾸미기 · 글꼴", q: [
      ["글꼴을 바꾸려는데 '받기'가 나와요.", "앱 용량을 줄이려고 꾸밈 글꼴은 처음부터 앱에 넣지 않고, 고를 때 받아요. 설정 › 꾸미기 › 폰트 스타일에서 글꼴을 받아 주세요.\n받기와 모양 미리 보기는 누구나 할 수 있고, 일기에 적용하는 건 PRO 기능이에요. 받은 글꼴은 그 기기에만 저장돼서 새 기기에서는 다시 받아 주세요.", "@fonts"],
      ["내가 가진 글꼴을 쓰고 싶어요.", "설정 › 꾸미기 › 폰트 스타일에서 '내 글꼴 추가'를 누르고, 파일 앱에 있는 글꼴 파일(.ttf, .otf)을 골라 주세요. 적용은 PRO 기능이에요."],
      ["월 카드에 사진이나 색을 넣고 싶어요.", "월 카드 오른쪽 아래의 ··· 버튼을 누른 뒤 '사진' 또는 '컬러'를 골라요. 모든 월 카드의 기본 색은 설정 › 꾸미기 › 월 카드 기본 색상에서 바꿀 수 있어요.", "@month-card"]
    ]},
    { t: "잠금", q: [
      ["일기에 잠금을 걸고 싶어요.", "설정 › 잠금에서 켤 수 있어요. Face ID·Touch ID 잠금은 무료, 비밀번호 잠금은 PRO 기능이에요.", "@lock"],
      ["비밀번호를 잊어버렸어요.", "비밀번호는 저희도 알 수 없어서 되찾을 수 없어요. 앱을 지우고 다시 설치하면 비밀번호가 풀려요.\niCloud 동기화를 쓰고 있었다면 다시 설치한 뒤 일기가 자동으로 돌아와요. 동기화를 쓰지 않았다면 앱을 지울 때 일기도 지워지니 꼭 확인해 주세요."]
    ]},
    { t: "PRO · 결제", q: [
      ["PRO는 무엇이 다른가요?", "일기 하나에 사진·동영상 20개, 동영상 첨부, 일기장 여러 개, 다양한 글꼴·텍스트 스타일, 감정 아이콘, 즐겨보는 일기, 다크 모드, 비밀번호 잠금, PDF·TXT 내보내기, 태그·장소 무제한, 현재 날씨·현재 장소 넣기 등을 쓸 수 있어요.\n가격과 이용권은 앱의 설정 › PRO 기능에서 볼 수 있어요. 이미 평생 이용권을 구매하신 분은 지금처럼 계속 PRO를 쓰실 수 있어요."],
      ["다른 기기나 새 휴대폰에서 PRO를 쓰고 싶어요.", "같은 Apple 계정이라면 한 번 결제로 모든 기기에서 쓸 수 있어요. 새 기기에서 설정 › PRO 기능을 열고 '구매 복원'을 눌러 주세요."],
      ["구독을 해지하고 싶어요.", "구독은 아이폰 설정 › [내 이름] › 구독에서 바꾸거나 해지할 수 있어요. 해지해도 이미 결제한 기간이 끝날 때까지는 PRO를 쓸 수 있어요."],
      ["결제가 잘못됐어요. (이중 결제·환불)", "결제는 애플이 관리해서 저희가 내역을 볼 수 없어요. reportaproblem.apple.com 에서 환불을 요청하거나 애플 고객센터(080-333-4000)에 문의해 주세요."]
    ]}
  ],
  en: [
    { t: "What's new in 12.0", q: [
      ["I can't see the update.", "Card Diary 12.0 requires iOS 26 or later. Update iOS first in iPhone Settings › General › Software Update.\nIf you stay on an older iOS, you can keep using your current version, and your entries stay safe in iCloud."],
      ["What happens to my old entries?", "They stay. Just update from the App Store without deleting the app, and your entries, photos and settings carry over.\nFor extra peace of mind, make a backup file in Settings › Backup / Restore before updating."],
      ["The Settings menu changed. Where is everything?", "From 12.0, Settings is grouped into cards:\n· PRO Features\n· iCloud Sync · Backup / Restore · Export · Trash\n· Customization (font, month card color, writing, photos & videos) · Dark Mode · Lock · Reminder · Language\n· 1:1 Q&A · HELP · App Store Review · Notice · Card Diary Info"],
      ["How do I find an old entry?", "Tap the magnifying glass at the top of Home to open Search. Search by title, text, date, place or tag. Dates like 'March 2024', 'March 15' or 'Saturday' work too, and you can narrow it down by period."],
      ["How do I add a Home Screen widget?", "Touch and hold an empty area of the Home Screen, tap Edit › Add Widget, then choose Card Diary. 'On This Day' shows entries from the same date in past years, and 'Memories' brings back a random old entry. Widgets are free.\nWith app lock on, widget photos are blurred and titles hidden."],
      ["Can I use it on iPad or Mac?", "Yes. Get Card Diary from the App Store on iPad and on Apple silicon Macs (macOS 26 or later). With the same Apple Account, your entries sync through iCloud."]
    ]},
    { t: "iCloud Backup & Sync", q: [
      ["How does iCloud backup and sync work?", "There's nothing to turn on. If your iPhone is signed in to iCloud, your entries, photos and videos are saved to your own iCloud automatically and kept in sync on devices with the same Apple Account.\nTap Settings › iCloud Sync to see when it last synced. If you leave the app while syncing, it keeps going and shows progress on the Lock Screen."],
      ["Is it free?", "Yes. iCloud backup and sync in Card Diary is free, even without PRO.\nYour diary uses your own iCloud storage (5 GB free from Apple), so you may need an iCloud+ plan if you run out of space."],
      ["How many devices can I use?", "There's no limit. Every iPhone, iPad and Mac signed in to the same Apple Account stays in sync."],
      ["I changed phones or reinstalled the app.", "Sign in with the same Apple Account as before and open the app. Your entries download from iCloud automatically, and the progress (%) appears at the top of the screen.\nLots of entries and photos can take a while. Photos may show as grey boxes until they arrive, so wait on Wi-Fi."],
      ["Sync isn't working.", "Please check:\n· Your iPhone is signed in to iCloud with the same Apple Account you used before\n· 'Card Diary' and 'iCloud Drive' are on in iPhone Settings › [your name] › iCloud\n· You have iCloud storage left (syncing pauses when it's full)\nThen tap Settings › iCloud Sync in the app and choose Sync Now."],
      ["Can I get a deleted entry back?", "Deleted entries go to the Trash first. Restore or permanently delete them in Settings › Export · Trash › Trash.\nDeleting from the Trash removes entries from this device and iCloud. Other devices' Trash stays as it is."],
      ["Can anyone else read my diary?", "No. Your entries are stored only on your devices and in your private iCloud, so no one, including our team, can read them.\nThat also means we can't recover them for you. Make a backup file now and then."]
    ]},
    { t: "Backup & export", q: [
      ["How do I make and restore a backup file?", "Go to Settings › Backup / Restore and tap 'Create backup file' to make a .zip file. Move it somewhere safe such as iCloud Drive.\nTo restore, choose your saved backup file on the same screen. You can also import backups from Day One and Journey."],
      ["The app closes while exporting a PDF.", "This happens when the PDF gets too large. In Settings › Export · Trash › Export (txt, pdf), export one year or one month at a time."]
    ]},
    { t: "Photos & videos", q: [
      ["How many photos and videos can I add?", "Free: up to 3 photos per entry. PRO: up to 20 photos and videos combined per entry."],
      ["I can't pick a video.", "Videos are a PRO feature, up to 3 minutes each. Trim longer videos in the Photos app first.\nVideos larger than 720p are saved at 720p to save space. Photos and videos use your own iCloud storage."]
    ]},
    { t: "Fonts & styling", q: [
      ["A font shows a download button.", "To keep the app small, decorative fonts aren't built in. You download them when you choose them. Pick a font in Settings › Customization › Font style and download it. You can preview each font before downloading.\nWi-Fi or cellular both work. Fonts are saved on that device only, so download them again on a new device."],
      ["How do I add a photo or color to a month card?", "Tap the ··· button at the bottom right of the month card, then choose Photo or Color. To change the default color of every month card, go to Settings › Customization › Default color of monthly card.", "/faq/img/month-card.png"]
    ]},
    { t: "PRO & payments", q: [
      ["What do I get with PRO?", "Up to 20 photos and videos per entry, video attachments, more fonts, Dark Mode, 11 mood icons, passcode lock, PDF/TXT export, unlimited tags and places, current weather and location, and more.\nPRO is available as a monthly or yearly subscription. See prices in Settings › PRO Features. If you already bought Lifetime, you keep PRO as before."],
      ["How do I use PRO on another device?", "One purchase works on every device with the same Apple Account. On the new device, open Settings › PRO Features and tap 'Restore Purchase'."],
      ["How do I cancel my subscription?", "Manage or cancel your subscription in iPhone Settings › [your name] › Subscriptions. You keep PRO until the end of the period you've paid for."],
      ["I was charged incorrectly or want a refund.", "Payments are handled by Apple, so we can't see them. Request a refund at reportaproblem.apple.com or contact Apple Support."]
    ]}
  ]
};
window.I18N = {
  ko: { _title: "카드 다이어리 - 자주하는 질문", title: "자주하는 질문", contact_t: "답을 찾지 못하셨나요?", contact_d: "앱의 설정 › 1:1 문의로 남겨 주시면 확인 후 답변 드릴게요. 답변은 같은 화면의 '내 문의 내역'에서 볼 수 있고, 앱을 다시 설치해도 그대로 남아 있어요.", back: "Card Diary" },
  en: { _title: "Card Diary - FAQ", title: "FAQ", contact_t: "Didn't find your answer?", contact_d: "Send us a message from Settings › 1:1 Q&A · HELP › 1:1 Q&A in the app. You'll find our reply under 'My inquiries' on the same screen, even after reinstalling the app.", back: "Card Diary" }
};
(function () {
  /* 답 안의 주소(reportaproblem.apple.com)는 눌러서 열리게 */
  var LINK = /((?:reportaproblem\.apple\.com)\/?)/;
  function addText(el, text) {
    text.split(LINK).forEach(function (part, i) {
      if (i % 2) { var a = document.createElement('a'); a.href = 'https://' + part.replace(/\/$/, '') + (part.indexOf('carddiary') === 0 ? '/' : ''); a.textContent = part; a.rel = 'noopener'; el.appendChild(a); }
      else if (part) el.appendChild(document.createTextNode(part));
    });
  }
  /* 앱 화면 캡처 언어: 한국어 페이지는 ko, 그 밖에는 기기 언어가 ja·zh-Hans·zh-Hant 면 그 언어, 나머지는 en */
  function shotLang(lang) {
    if (lang === 'ko') return 'ko';
    var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').toLowerCase();
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('zh') === 0) return /hant|-tw|-hk|-mo/.test(nav) ? 'zh-Hant' : 'zh-Hans';
    return 'en';
  }
  function addShots(box, spec, lang) {
    var list = [].concat(spec);
    var wrap = document.createElement('div'); wrap.className = 'shots' + (list.length > 1 ? ' two' : '');
    list.forEach(function (name) {
      var img = document.createElement('img');
      img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.className = 'shot';
      if (name.charAt(0) !== '@') { img.src = name; wrap.appendChild(img); return; }
      img.className = '';
      var ph = document.createElement('span'); ph.className = 'ph'; ph.appendChild(img);
      var key = name.slice(1), first = shotLang(lang);
      var tries = first === 'en' || first === 'ko' ? [first] : [first, 'en'];
      img.onload = function () { ph.classList.add('ready'); };
      img.onerror = function () { tries.shift(); if (tries.length) img.src = '/faq/img/' + tries[0] + '/' + key + '.webp'; else { ph.remove(); if (!wrap.children.length) wrap.remove(); } };
      img.src = '/faq/img/' + tries[0] + '/' + key + '.webp';
      wrap.appendChild(ph);
      return;
    });
    box.appendChild(wrap);
  }
  function render(lang) {
    var box = document.getElementById('faq');
    if (!box) return;
    box.innerHTML = '';
    (window.FAQ[lang] || window.FAQ.en).forEach(function (group) {
      var h = document.createElement('h2'); h.className = 'sec'; h.textContent = group.t; box.appendChild(h);
      var list = document.createElement('div'); list.className = 'list';
      group.q.forEach(function (row) {
        var d = document.createElement('details');
        var s = document.createElement('summary');
        var q = document.createElement('span'); q.className = 'q'; q.textContent = row[0];
        s.appendChild(q); d.appendChild(s);
        var a = document.createElement('div'); a.className = 'a';
        row[1].split('\n').forEach(function (line, idx) { if (idx) a.appendChild(document.createElement('br')); addText(a, line); });
        if (row[2]) addShots(a, row[2], lang);
        d.appendChild(a); list.appendChild(d);
      });
      box.appendChild(list);
    });
  }
  document.addEventListener('site-lang', function (e) { render(e.detail); });
})();

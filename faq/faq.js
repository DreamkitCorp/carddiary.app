/* 카드 다이어리 자주하는 질문 (2026-12-03 최신화)
 * /faq/ko/ 와 /faq/en/ 이 같이 쓴다. 언어는 assets/site.js 가 정한다(?lang, 오른쪽 위 버튼, 기기 언어).
 * 묶음마다 { t: 묶음 이름, q: [[질문, 답, (그림 주소)], …] }. 답 안의 줄바꿈은 \n.
 * 화면 이름은 앱 설정 메뉴 이름과 같게 쓴다 (설정 › 데이터 › iCloud 자동 동기화 등). */
window.FAQ = {
  ko: [
    { t: "iCloud 백업 · 동기화", q: [
      ["iCloud 백업·동기화는 어떻게 쓰나요?", "따로 켤 필요 없어요. 아이폰이 iCloud에 로그인되어 있으면 일기·사진·동영상이 자동으로 내 iCloud에 저장되고, 같은 Apple 계정을 쓰는 기기끼리 맞춰져요.\n동기화 상태는 설정 › 데이터 › iCloud 자동 동기화에서 볼 수 있어요."],
      ["유료인가요?", "카드 다이어리의 iCloud 백업·동기화는 무료예요. PRO가 아니어도 쓸 수 있어요.\n다만 일기는 내 iCloud 공간(애플 기본 5GB)을 쓰기 때문에, 공간이 부족하면 애플의 iCloud+ 요금제가 필요할 수 있어요."],
      ["기기는 몇 대까지 쓸 수 있나요?", "개수 제한 없어요. 같은 Apple 계정으로 로그인한 아이폰·아이패드라면 모두 맞춰져요."],
      ["휴대폰을 바꾸거나 앱을 다시 설치했어요.", "예전과 같은 Apple 계정으로 로그인한 뒤 앱을 열면 iCloud의 일기를 자동으로 받아 와요. 화면 위에 동기화 진행(%)이 보여요.\n일기·사진이 많으면 시간이 걸려요. 받는 동안 사진 칸이 잠깐 회색으로 보일 수 있으니, 와이파이에서 앱을 켜 둔 채 기다려 주세요."],
      ["동기화가 안 돼요.", "아래를 확인해 주세요.\n· 아이폰이 iCloud에 로그인되어 있는지, 예전에 쓰던 것과 같은 Apple 계정인지\n· 아이폰 설정 › [내 이름] › iCloud에서 '카드 다이어리'와 'iCloud Drive'가 켜져 있는지\n· iCloud 저장 공간이 남아 있는지 (가득 차면 동기화가 멈춰요)\n확인한 뒤 앱의 설정 › 데이터 › iCloud 자동 동기화 › 지금 동기화를 눌러 주세요."],
      ["지운 일기를 되살릴 수 있나요?", "지운 일기는 바로 사라지지 않고 휴지통에 보관돼요. 설정 › 데이터 › 휴지통에서 복구하거나 완전히 지울 수 있어요.\n휴지통에서 지우면 이 기기와 iCloud에서 지워지고, 다른 기기의 휴지통은 그대로 남아요."],
      ["다른 사람이 내 일기를 볼 수 있나요?", "아니요. 일기는 내 기기와 내 iCloud(나만 열 수 있는 공간)에만 저장돼서, 개발진을 포함해 누구도 볼 수 없어요.\n같은 이유로 저희가 대신 되살려 드릴 수도 없어요. 동기화 중에는 앱을 닫지 말고, 가끔 백업 파일도 만들어 두세요."]
    ]},
    { t: "백업 · 내보내기", q: [
      ["백업 파일은 어떻게 만들고 되살리나요?", "설정 › 데이터 › 백업 / 복원에서 '백업 파일 만들기'를 누르면 .zip 파일이 만들어져요. iCloud Drive 같은 안전한 곳으로 옮겨 두세요.\n되살릴 때는 같은 화면에서 저장해 둔 백업 파일을 골라요. Day One·Journey 앱의 백업 파일도 가져올 수 있어요."],
      ["PDF로 내보낼 때 앱이 꺼져요.", "일기가 많아 PDF 파일이 너무 커질 때 생겨요. 설정 › 데이터 › 내보내기 (txt, pdf)에서 기간을 1년이나 한 달 단위로 나눠서 내보내 주세요."]
    ]},
    { t: "웹에서 쓰기", q: [
      ["컴퓨터에서도 일기를 볼 수 있나요?", "네. carddiary.app/web 에서 카드 다이어리 앱과 같은 Apple 계정으로 로그인하면 일기를 보고, 사진을 넣은 새 일기도 쓸 수 있어요.\n이미 쓴 일기를 고치거나 지우는 건 아이폰 앱에서 해 주세요. 웹에서 쓴 일기는 앱에서 기본 글꼴로 보여요. 아이폰 앱의 iCloud 동기화가 켜져 있어야 보여요."]
    ]},
    { t: "글꼴 · 꾸미기", q: [
      ["글꼴을 바꾸려는데 '받기'가 나와요.", "앱 용량을 줄이려고 꾸밈 글꼴은 처음부터 앱에 넣지 않고, 고를 때 받아요. 설정 › 화면 › 폰트 스타일에서 마음에 드는 글꼴을 골라 받아 주세요. 받기 전에도 글꼴 모양을 미리 볼 수 있어요.\n와이파이·셀룰러 모두 받을 수 있고, 받은 글꼴은 그 기기에만 저장돼요. 새 기기에서는 다시 받아 주세요."],
      ["월 카드에 사진이나 색을 넣고 싶어요.", "월 카드 오른쪽 아래의 ··· 버튼을 누른 뒤 '사진' 또는 '컬러'를 골라요.", "/faq/img/month-card.png"]
    ]},
    { t: "PRO · 결제", q: [
      ["PRO는 무엇이 다른가요?", "일기 하나에 사진·동영상을 최대 15개까지 넣고, PDF 내보내기, 태그·장소 무제한, 11가지 감정 아이콘, 비밀번호 잠금 등을 쓸 수 있어요.\n한 번만 결제하는 '평생'과 매달·매년 결제하는 '정기 구독'이 있고, 기능은 같아요."],
      ["다른 기기나 새 휴대폰에서 PRO를 쓰고 싶어요.", "같은 Apple 계정이라면 한 번 결제로 모든 기기에서 쓸 수 있어요. 새 기기에서 설정 › PRO 기능 › 구매 복원을 눌러 주세요."],
      ["구독을 해지하거나 '평생'으로 바꾸고 싶어요.", "구독은 아이폰 설정 › [내 이름] › 구독에서 바꾸거나 해지할 수 있어요. 구독 중에 '평생'을 사면 기존 구독은 자동으로 끝나지 않으니 직접 해지해 주세요."],
      ["결제가 잘못됐어요. (이중 결제·환불)", "결제는 애플이 관리해서 저희가 내역을 볼 수 없어요. reportaproblem.apple.com 에서 환불을 요청하거나 애플 고객센터(080-333-4000)에 문의해 주세요."]
    ]}
  ],
  en: [
    { t: "iCloud Backup & Sync", q: [
      ["How does iCloud backup and sync work?", "There's nothing to turn on. If your iPhone is signed in to iCloud, your entries, photos and videos are saved to your own iCloud automatically and kept in sync on devices with the same Apple Account.\nYou can see the sync status in Settings › Data › iCloud Auto Sync."],
      ["Is it free?", "Yes. iCloud backup and sync in Card Diary is free, even without PRO.\nYour diary uses your own iCloud storage (5 GB free from Apple), so you may need an iCloud+ plan if you run out of space."],
      ["How many devices can I use?", "There's no limit. Every iPhone and iPad signed in to the same Apple Account stays in sync."],
      ["I changed phones or reinstalled the app.", "Sign in with the same Apple Account as before and open the app. Your entries download from iCloud automatically, and the progress (%) appears at the top of the screen.\nLots of entries and photos can take a while. Photos may show as grey boxes until they arrive, so keep the app open on Wi-Fi."],
      ["Sync isn't working.", "Please check:\n· Your iPhone is signed in to iCloud with the same Apple Account you used before\n· 'Card Diary' and 'iCloud Drive' are on in iPhone Settings › [your name] › iCloud\n· You have iCloud storage left (syncing pauses when it's full)\nThen tap Settings › Data › iCloud Auto Sync › Sync Now in the app."],
      ["Can I get a deleted entry back?", "Deleted entries go to the Trash first. Restore or permanently delete them in Settings › Data › Trash.\nDeleting from the Trash removes entries from this device and iCloud. Other devices' Trash stays as it is."],
      ["Can anyone else read my diary?", "No. Your entries are stored only on your devices and in your private iCloud, so no one, including our team, can read them.\nThat also means we can't recover them for you. Keep the app open while syncing, and make a backup file now and then."]
    ]},
    { t: "Backup & export", q: [
      ["How do I make and restore a backup file?", "Go to Settings › Data › Backup / Restore and tap 'Create backup file' to make a .zip file. Move it somewhere safe such as iCloud Drive.\nTo restore, choose your saved backup file on the same screen. You can also import backups from Day One and Journey."],
      ["The app closes while exporting a PDF.", "This happens when the PDF gets too large. In Settings › Data › Export (txt, pdf), export one year or one month at a time."]
    ]},
    { t: "On the web", q: [
      ["Can I read my diary on a computer?", "Yes. Go to carddiary.app/web and sign in with the same Apple Account you use in the app. You can read your entries and write new ones, with photos.\nTo edit or delete existing entries, use the iPhone app. Entries written on the web use the default font in the app. iCloud sync must be on in the iPhone app."]
    ]},
    { t: "Fonts & styling", q: [
      ["A font shows a download button.", "To keep the app small, decorative fonts aren't built in. You download them when you choose them. Pick a font in Settings › Display › Font style and download it. You can preview each font before downloading.\nWi-Fi or cellular both work. Fonts are saved on that device only, so download them again on a new device."],
      ["How do I add a photo or color to a month card?", "Tap the ··· button at the bottom right of the month card, then choose Photo or Color.", "/faq/img/month-card.png"]
    ]},
    { t: "PRO & payments", q: [
      ["What do I get with PRO?", "Up to 15 photos and videos per entry, PDF export, unlimited tags and places, 11 mood icons, passcode lock and more.\nChoose 'Lifetime' (pay once) or a monthly or yearly subscription. The features are the same."],
      ["How do I use PRO on another device?", "One purchase works on every device with the same Apple Account. On the new device, tap Settings › PRO Features › Restore Purchase."],
      ["How do I cancel or switch to Lifetime?", "Manage or cancel your subscription in iPhone Settings › [your name] › Subscriptions. If you buy Lifetime while subscribed, please cancel the subscription yourself."],
      ["I was charged incorrectly or want a refund.", "Payments are handled by Apple, so we can't see them. Request a refund at reportaproblem.apple.com or contact Apple Support."]
    ]}
  ]
};
window.I18N = {
  ko: { _title: "카드 다이어리 - 자주하는 질문", title: "자주하는 질문", contact_t: "답을 찾지 못하셨나요?", contact_d: "앱의 설정 › 의견 보내기 › 1:1 문의로 남겨 주시면 확인 후 답변 드릴게요. 답변은 같은 화면의 '내 문의 내역'에서 볼 수 있고, 앱을 다시 설치해도 그대로 남아 있어요.", back: "Card Diary" },
  en: { _title: "Card Diary - FAQ", title: "FAQ", contact_t: "Didn't find your answer?", contact_d: "Send us a message from Settings › Feedback › 1:1 Q&A in the app. You'll find our reply under 'My inquiries' on the same screen, even after reinstalling the app.", back: "Card Diary" }
};
(function () {
  /* 답 안의 주소(carddiary.app/web, reportaproblem.apple.com)는 눌러서 열리게 */
  var LINK = /((?:carddiary\.app\/web|reportaproblem\.apple\.com)\/?)/;
  function addText(el, text) {
    text.split(LINK).forEach(function (part, i) {
      if (i % 2) { var a = document.createElement('a'); a.href = 'https://' + part.replace(/\/$/, '') + (part.indexOf('carddiary') === 0 ? '/' : ''); a.textContent = part; a.rel = 'noopener'; el.appendChild(a); }
      else if (part) el.appendChild(document.createTextNode(part));
    });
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
        if (row[2]) { var img = document.createElement('img'); img.src = row[2]; img.alt = ''; img.loading = 'lazy'; img.className = 'shot'; a.appendChild(img); }
        d.appendChild(a); list.appendChild(d);
      });
      box.appendChild(list);
    });
  }
  document.addEventListener('site-lang', function (e) { render(e.detail); });
})();

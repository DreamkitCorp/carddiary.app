/* 앱스토어 주소를 사이트 언어에 맞게 (레인 2027-01-01). storeLink('ja') → 일본어로 보이는 앱스토어 웹 화면
 * - 앱스토어 웹은 나라마다 되는 언어가 정해져 있고, 나라 없이 ?l= 만 붙이면 무시한다 → 그 언어가 되는 나라로 보낸다 ('나라' 또는 '나라:언어').
 * - 아이폰·아이패드는 나라 없는 주소 그대로: 앱스토어 앱이 열리고 링크의 언어를 따르지 않는다 (iPhone 16 Pro 확인). 남의 나라 스토어로 보내지 않게.
 * - 앱스토어에 없는 언어(불가리아어·페르시아어)와 모르는 언어는 영어(us).
 */
window.storeLink = function (lang) {
  var BY = {
    ko: 'kr', en: 'us', ja: 'jp', 'zh-Hans': 'cn', 'zh-Hant': 'tw', es: 'es', fr: 'fr', de: 'de', it: 'it', pt: 'br', 'pt-BR': 'br', ru: 'ru', nl: 'nl', sv: 'se',
    pl: 'pl:pl', tr: 'tr:tr', vi: 'vn:vi', th: 'th:th', id: 'id:id', ms: 'my:ms', hi: 'in:hi', ar: 'sa:ar', he: 'il:he', uk: 'ua:uk', cs: 'cz:cs', sk: 'sk:sk',
    hu: 'hu:hu', ro: 'ro:ro', hr: 'hr:hr', el: 'gr:el', da: 'dk:da', fi: 'fi:fi', 'nn-NO': 'no:nb', ca: 'es:ca'
  };
  var n = navigator, ios = /iPhone|iPad|iPod/.test(n.userAgent) || (/Macintosh/.test(n.userAgent) && n.maxTouchPoints > 1);
  if (ios) return 'https://apps.apple.com/app/id1295506659';
  var to = (Object.prototype.hasOwnProperty.call(BY, lang) ? BY[lang] : 'us').split(':');
  return 'https://apps.apple.com/' + to[0] + '/app/id1295506659' + (to[1] ? '?l=' + to[1] : '');
};

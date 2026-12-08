/*
 * KRK va KRS test saytlari uçun: Telegram (va boşqa ilovalar) içidagi brauzerda oçişni taqiqlaydi.
 * Ulanadi: <script src="https://umamatov.uz/telegram-taqiq.js"></script> — <head> içida, eng boşida.
 * Telegram içida skrinşot, sunʼiy intellekt va boşqa yordamçilardan foydalaniş xavfi bor,
 * şuning uçun test faqat alohida brauzerda (Chrome, Firefox, Yandex, Safari) işlaydi.
 */
(function () {
  var ua = navigator.userAgent || '';
  var iz = location.hash + location.search;
  var telegram = /Telegram/i.test(ua) || !!window.TelegramWebviewProxy || /tgWebApp/.test(iz);
  var androidIlova = /Android/i.test(ua) && /; wv\)/.test(ua);            // ilova içidagi WebView
  var iosIlova = /iPhone|iPad|iPod/i.test(ua) && !/Safari\//.test(ua);   // ilova içidagi WKWebView
  if (!(telegram || androidIlova || iosIlova)) return;

  window.__TELEGRAM_TAQIQ = true;
  try { window.stop(); } catch (e) {}                                   // sahifaning qolgan qismi yuklanmaydi

  var android = /Android/i.test(ua);
  var manzil = location.origin + location.pathname;
  var xost = location.host + location.pathname.replace(/\/$/, '');
  var chrome = android ? 'https://play.google.com/store/apps/details?id=com.android.chrome'
                       : 'https://apps.apple.com/app/id535886823';
  var firefox = android ? 'https://play.google.com/store/apps/details?id=org.mozilla.firefox'
                        : 'https://apps.apple.com/app/id989804926';
  var ochish = android
    ? '<a class="t yashil" href="intent://' + xost + '#Intent;scheme=https;end">🌐 Brauzerda oçiş</a>'
    : '';

  var html =
    '<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>⛔ Telegram içida oçib bölmaydi</title><style>' +
    'body{margin:0;font-family:"Times New Roman",Times,serif;background:#2a0606;color:#fff;text-align:center}' +
    '.q{max-width:460px;margin:0 auto;padding:22px 16px 40px}' +
    '.b{font-size:86px;line-height:1;animation:p 1s infinite}' +
    '@keyframes p{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}' +
    'h1{color:#ff3b3b;font-size:26px;margin:10px 0 6px;text-transform:uppercase;letter-spacing:.5px}' +
    'h2{font-size:20px;margin:0 0 16px;color:#ffd5d5}' +
    '.k{background:#fff;color:#2a0606;border:4px solid #e00000;border-radius:14px;padding:16px;text-align:left;font-size:17px;line-height:1.45}' +
    '.k b{color:#c00000}.s{margin:14px 0 6px;font-weight:bold;color:#c00000}' +
    '.t{display:block;margin:10px 0;padding:14px;border-radius:12px;background:#e00000;color:#fff;font-size:19px;font-weight:bold;text-decoration:none;text-align:center;border:0;width:100%;box-sizing:border-box;font-family:inherit}' +
    '.yashil{background:#1f8a4c}.kul{background:#444}' +
    '.m{display:block;background:#f3f3f3;border:2px dashed #c00000;border-radius:10px;padding:10px;font-size:18px;text-align:center;word-break:break-all;margin:8px 0}' +
    '.e{margin-top:16px;font-size:15px;color:#ffbdbd}</style></head>' +
    '<body><div class="q">' +
    '<div class="b">⛔</div>' +
    '<h1>‼️ Diqqat! Xavfsizlik ogohlantirişi ‼️</h1>' +
    '<h2>Kechirasiz, bu sahifani <u>Telegram içida</u> oçib bölmaydi!</h2>' +
    '<div class="k">' +
    '❗ Test xavfsizligi uçun <b>KRK va KRS testlari faqat alohida brauzerda</b> işlaydi: ' +
    '<b>Google Chrome, Mozilla Firefox, Yandex Brauzer, Safari</b>.<br><br>' +
    '❗ Telegram içida skrinşot olib, <b>sunʼiy intellekt</b> va boşqa yordamçilardan foydalaniş mumkin. ' +
    'Şuning uçun <b>Telegram orqali kiriş bloklangan</b>.' +
    '<div class="s">✅ Nima qiliş kerak:</div>' +
    '1️⃣ Telefoningizda brauzer bölmasa — quyidagilardan birini <b>örnating</b>:' +
    '<a class="t" href="' + chrome + '" target="_blank" rel="noopener">⬇️ Google Chrome örnatiş</a>' +
    '<a class="t" href="' + firefox + '" target="_blank" rel="noopener">⬇️ Mozilla Firefox örnatiş</a>' +
    '2️⃣ Brauzerni oçib, manzil qatoriga quyidagini yozing:' +
    '<span class="m" id="m">' + xost + '</span>' +
    '<button class="t kul" id="n" type="button">📋 Manzilni nusxalaş</button>' +
    ochish +
    '</div>' +
    '<div class="e">⚠️ Telegram içida test oçilmaydi va topşirilmaydi.</div>' +
    '</div></body>';

  function chiz() {
    document.documentElement.innerHTML = html;
    var n = document.getElementById('n');
    if (n) n.onclick = function () {
      var ok = function () { n.textContent = '✅ Nusxalandi — brauzerga qöying'; };
      try { navigator.clipboard.writeText(manzil).then(ok, ok); } catch (e) { ok(); }
    };
  }
  chiz();
  document.addEventListener('DOMContentLoaded', function () {
    if (!document.getElementById('n')) chiz();
  });
})();

/* Telegram Mini App içida «Orqaga» tugmasi: sahifadan sahifaga ötilganda
   telefonning orqaga tugmasi oynani yopmay, oldingi sahifaga qaytaradi. */
(function () {
  var ss;
  try { ss = window.sessionStorage; } catch (e) { return; }
  var yangi = /tgWebApp/.test(location.hash);           // bot tugmasidan endi oçildi
  if (!yangi && !ss.getItem('tgMini') && !window.TelegramWebviewProxy) return;   // oddiy brauzer
  ss.setItem('tgMini', '1');

  var tur = 'navigate';
  try { tur = performance.getEntriesByType('navigation')[0].type; } catch (e) {}
  var d = Number(ss.getItem('tgChuqur') || 0);
  if (yangi) d = 0;
  else if (tur === 'back_forward') d = Math.max(0, d - 1);
  else if (tur === 'navigate') d = d + 1;
  ss.setItem('tgChuqur', String(d));

  function orqaga() { history.back(); }
  function orna() {
    var W = window.Telegram && Telegram.WebApp;
    if (!W || !W.BackButton) return;
    W.BackButton.offClick(orqaga);
    if (d > 0) {
      W.BackButton.onClick(orqaga);
      W.BackButton.show();
    } else {
      W.BackButton.hide();
    }
  }
  // Keşdan tiklangan sahifa (orqaga qaytilganda) — öz chuqurligi qayta yoziladi
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) { ss.setItem('tgChuqur', String(d)); orna(); }
  });
  if (window.Telegram && Telegram.WebApp) { orna(); return; }
  var s = document.createElement('script');
  s.src = 'https://telegram.org/js/telegram-web-app.js';
  s.onload = orna;
  document.head.appendChild(s);
})();

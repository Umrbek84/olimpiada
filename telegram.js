/**
 * umamatov.uz — Telegram Mini App (@umamatov_uz_bot) uçun yordamçi skript (telegram.js)
 * Muallif: Umrbek Mamatov
 *
 * Faqat sayt Telegram botining içida oçilganda işlaydi. Oddiy brauzerda heç narsa özgarmaydi.
 * 1. Portal bölimlari (olimpiada.umamatov.uz va b.) bot içida oçiladi.
 * 2. Test topşiriş saytlari (krk., pedagog., test.umamatov.uz) ataylab TAŞQI brauzerda oçiladi:
 *    u yerdagi "boşqa vkladkaga ötiş" himoyasi (3 ogohlantiriş, 4-sida bloklaş) faqat brauzerda
 *    işonçli işlaydi.
 * 3. Içki sahifalarda Telegramning "Orqaga" tugmasi bilan oldingi sahifaga qaytiladi.
 */
(function () {
  'use strict';
  if (window.__umTg) return;
  window.__umTg = 1;

  var KEY = 'um_tg';
  var inTg = false;
  try {
    inTg = /tgWebApp/i.test(location.hash + location.search) ||
           typeof window.TelegramWebviewProxy !== 'undefined' ||
           sessionStorage.getItem(KEY) === '1';
    if (inTg) sessionStorage.setItem(KEY, '1');
  } catch (e) {}
  if (!inTg) return;

  // Test topşiriladigan saytlar — doim taşqi brauzerda oçiladi
  var EXTERNAL = /^(krk|pedagog|test)\.umamatov\.uz$/i;

  function host(url) {
    try { return new URL(url, location.href).hostname; } catch (e) { return ''; }
  }

  function openExternal(url) {
    var w = window.Telegram && window.Telegram.WebApp;
    if (w && w.openLink) { w.openLink(url); return; }
    window.open(url, '_blank');
  }

  function openLink(url) {
    var h = host(url);
    if (EXTERNAL.test(h)) { openExternal(url); return false; }
    if (/(^|\.)umamatov\.uz$/i.test(h)) { location.href = url; return false; }
    return true; // boşqa saytlar (t.me, facebook...) — odatiy tartibda
  }

  // Bosh sahifadagi tugmalar umOpenSub() orqali işlaydi — uni Telegram uçun almaştiramiz
  window.umOpenSub = function (url) { return openLink(url); };

  // target="_blank" bilan yozilgan boşqa havolalar uçun ham
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a || a.getAttribute('onclick')) return;
    var h = host(a.href);
    if (!/(^|\.)umamatov\.uz$/i.test(h)) return;
    if (EXTERNAL.test(h) || a.target === '_blank') {
      ev.preventDefault();
      openLink(a.href);
    }
  }, true);

  function setup() {
    var w = window.Telegram && window.Telegram.WebApp;
    if (!w) return;
    try { w.ready(); w.expand(); } catch (e) {}
    var p = location.pathname.toLowerCase();
    var isPortalHome = location.hostname === 'umamatov.uz' &&
      (p === '/' || p === '' || p === '/index.html');
    if (!w.BackButton) return;
    if (isPortalHome) { w.BackButton.hide(); return; }
    w.BackButton.show();
    w.BackButton.onClick(function () {
      if (history.length > 1) history.back();
      else location.href = 'https://umamatov.uz/';
    });
  }

  if (window.Telegram && window.Telegram.WebApp) {
    setup();
  } else {
    var s = document.createElement('script');
    s.src = 'https://telegram.org/js/telegram-web-app.js';
    s.onload = setup;
    (document.head || document.documentElement).appendChild(s);
  }
})();

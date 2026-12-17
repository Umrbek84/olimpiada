/* =====================================================================
   Yaqinlaşayotgan olimpiada va tanlovlar — taymer (umamatov.uz bosh sahifasi)
   ---------------------------------------------------------------------
   YANGILAŞ: faqat pastdagi TANLOVLAR röyxatini özgartiring.
     nom        – olimpiada / tanlov nomi
     bosqich    – bosqiç (bölmasa "")
     sana       – sahifada körinadigan sana matni
     boshlanish – taymer sanaydigan vaqt "YYYY-MM-DDTHH:MM" (Toşkent vaqti)
     tugash     – şu vaqtdan keyin karta avtomatik yaşiriladi
   Katta raqam – kalendar kunlari (bugundan olimpiada kunigaça).
   Soat:daqiqa:soniya – boşlaniş vaqtigaça aniq qolgan vaqt.
   Hammasi Toşkent vaqti (UTC+5) böyiça, brauzerda har soniyada hisoblanadi.
   ===================================================================== */
(function () {
  'use strict';

  var TANLOVLAR = [
    { nom: 'IOAI — Xalqaro sunʼiy intellekt olimpiadasi', bosqich: '1-saralaş (tuman) bosqiçi',
      sana: '19-dekabr 2026, soat 08:30', boshlanish: '2026-12-19T08:30', tugash: '2026-12-19T11:00' },
    { nom: 'Muhandislik-ixtiroçilik olimpiadasi', bosqich: '1-(maktab) bosqiçi, 11-sinf',
      sana: '20-dekabrgaça 2026', boshlanish: '2026-12-20T23:59', tugash: '2026-12-20T23:59' },
    { nom: '«Jaloliddin izdoşlari — vatanimiz posbonlari» olimpiadasi', bosqich: '9-sinf, matematika va ingliz tili',
      sana: '6-yanvar 2027', boshlanish: '2027-01-06T09:00', tugash: '2027-01-06T14:00' }
  ];

  var KOP = 4; // bir vaqtda nechta karta körinadi

  var TZ = 5 * 3600e3; // Toşkent: UTC+5
  function vaqt(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(s || '');
    return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) - TZ) : null;
  }
  function tsh(d) { return new Date(d.getTime() + TZ); } // UTC getterlari Toşkent vaqtini beradi
  function kunFarq(a, b) {
    var x = tsh(a), y = tsh(b);
    return Math.round((Date.UTC(y.getUTCFullYear(), y.getUTCMonth(), y.getUTCDate()) -
      Date.UTC(x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate())) / 864e5);
  }
  function ikki(n) { return (n < 10 ? '0' : '') + n; }
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  var CSS = '' +
    '#muddatlar{margin:22px 0;font-family:"Times New Roman",Times,serif;border-radius:16px;overflow:hidden;background:linear-gradient(65.97deg,#183153 25%,#0068E0 120%);color:#fff;box-shadow:0 10px 30px -14px rgba(0,104,224,.45)}' +
    '#muddatlar .md-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:14px 20px 4px}' +
    '#muddatlar .md-title{display:flex;align-items:center;gap:10px;margin:0;font-family:inherit;font-size:22px;font-weight:700;color:#fff}' +
    '#muddatlar .md-dot{width:11px;height:11px;border-radius:50%;background:#FF4D4F;animation:mdPulse 1.4s infinite}' +
    '#muddatlar .md-today{font-size:15px;opacity:.85}' +
    '#muddatlar .md-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;padding:12px 20px 18px}' +
    '#muddatlar .md-card{position:relative;background:#fff;color:#1E293B;border-radius:14px;padding:14px 16px 14px 20px;overflow:hidden}' +
    '#muddatlar .md-card:before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:var(--c)}' +
    '#muddatlar .md-days{display:flex;align-items:baseline;gap:6px;color:var(--c)}' +
    '#muddatlar .md-days b{font-size:44px;line-height:1}' +
    '#muddatlar .md-days span{font-size:19px;font-weight:700}' +
    '#muddatlar .md-clock{white-space:pre;font-size:17px;font-weight:700;letter-spacing:.04em;color:#334155;margin:2px 0 8px;font-variant-numeric:tabular-nums}' +
    '#muddatlar .md-name{font-size:17px;font-weight:700;line-height:1.25}' +
    '#muddatlar .md-stage{font-size:14.5px;color:#64748B;margin-top:2px}' +
    '#muddatlar .md-date{display:inline-block;margin-top:8px;font-size:14.5px;font-weight:700;color:var(--c);background:var(--bg);padding:3px 10px;border-radius:999px}' +
    '#muddatlar .c-shosh{--c:#C62828;--bg:#FDE2E2;animation:mdGlow 1.8s ease-in-out infinite}' +
    '#muddatlar .c-yaqin{--c:#D35400;--bg:#FFF2D6}' +
    '#muddatlar .c-kelgusi{--c:#2A5D8F;--bg:#E4EEF9}' +
    '#muddatlar .md-empty{padding:6px 20px 18px;font-size:16px;opacity:.9}' +
    '@keyframes mdPulse{0%{box-shadow:0 0 0 0 rgba(255,77,79,.75)}70%{box-shadow:0 0 0 10px rgba(255,77,79,0)}100%{box-shadow:0 0 0 0 rgba(255,77,79,0)}}' +
    '@keyframes mdGlow{0%,100%{box-shadow:0 0 0 3px rgba(255,90,90,.95)}50%{box-shadow:0 0 0 3px rgba(255,90,90,.1)}}' +
    '@media (prefers-reduced-motion:reduce){#muddatlar *{animation:none!important}}' +
    '@media (max-width:600px){#muddatlar .md-title{font-size:19px}#muddatlar .md-days b{font-size:38px}}';

  var OYLAR = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  var royxat = [], box;

  function tayyorla() {
    box = document.getElementById('muddatlar');
    if (!box) return;
    if (!document.getElementById('muddatlar-css')) {
      var st = document.createElement('style');
      st.id = 'muddatlar-css'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var now = new Date();
    royxat = TANLOVLAR.map(function (t) {
      return { t: t, bosh: vaqt(t.boshlanish), oxir: vaqt(t.tugash) || vaqt(t.boshlanish) };
    }).filter(function (q) { return q.bosh && now <= q.oxir; })
      .sort(function (a, b) { return a.bosh - b.bosh; })
      .slice(0, KOP);

    var html = '<div class="md-head"><h2 class="md-title"><span class="md-dot" aria-hidden="true"></span>Yaqinlaşayotgan olimpiadalar</h2>' +
      '<div class="md-today">Bugun: ' + tsh(now).getUTCDate() + '-' + OYLAR[tsh(now).getUTCMonth()] + ' ' + tsh(now).getUTCFullYear() + '</div></div>';
    if (!royxat.length) {
      html += '<div class="md-empty">Yaqin kunlarda rejalaştirilgan olimpiada yöq.</div>';
    } else {
      html += '<div class="md-grid">';
      royxat.forEach(function (q, i) {
        html += '<div class="md-card" data-i="' + i + '">' +
          '<div class="md-days"><b>–</b><span>kun</span></div>' +
          '<div class="md-clock">--:--:--</div>' +
          '<div class="md-name">' + esc(q.t.nom) + '</div>' +
          (q.t.bosqich ? '<div class="md-stage">' + esc(q.t.bosqich) + '</div>' : '') +
          '<span class="md-date">' + esc(q.t.sana) + '</span></div>';
      });
      html += '</div>';
    }
    box.innerHTML = html;
    yangila();
  }

  function yangila() {
    if (!box) return;
    var now = new Date(), qayta = false;
    royxat.forEach(function (q, i) {
      var el = box.querySelector('.md-card[data-i="' + i + '"]');
      if (!el) return;
      if (now > q.oxir) { qayta = true; return; }
      var kun = kunFarq(now, q.bosh);
      var ms = q.bosh - now;
      var d = el.querySelector('.md-days'), c = el.querySelector('.md-clock');
      if (ms <= 0) {
        d.innerHTML = '<b>Bugun</b>';
        c.textContent = 'bölib ötmoqda';
      } else {
        var s = Math.floor(ms / 1000);
        d.innerHTML = kun > 0 ? '<b>' + kun + '</b><span>kun</span>' : '<b>Bugun</b>';
        c.textContent = ikki(Math.floor(s / 3600)) + ' soat  ' + ikki(Math.floor(s % 3600 / 60)) + ' daq  ' + ikki(s % 60) + ' son qoldi';
      }
      el.className = 'md-card ' + (kun <= 4 ? 'c-shosh' : kun <= 21 ? 'c-yaqin' : 'c-kelgusi');
    });
    if (qayta) tayyorla();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tayyorla);
  else tayyorla();
  setInterval(yangila, 1000);
})();

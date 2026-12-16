/* =====================================================================
   Öquvçilar uçun: yaqin muddatlar  (umamatov.uz bosh sahifasi)
   ---------------------------------------------------------------------
   YANGILAŞ: faqat pastdagi MUDDATLAR massivini özgartiring.
   Har bir yozuv:
     nom     – olimpiada / tanlov nomi
     izoh    – bosqiç yoki qöşimça (bölmasa "")
     ish     – bajariladigan iş
     muddat  – sahifada körinadigan sana matni
     muddatIzoh – sana ostidagi kiçik matn (bölmasa "")
     bosh    – boşlaniş sanasi "YYYY-MM-DD" (oraliq bölsa), aks holda yöq
     tugash  – oxirgi sana "YYYY-MM-DD" yoki "YYYY-MM-DDTHH:MM"
     oy      – true: aniq kun yöq, faqat oy maʼlum (tugash = oy oxiri,
               faqat yaşiriş uçun işlatiladi)
     tugash yöq bölsa → "aniqlanmagan".
   Muddati ötgan yozuvlar avtomatik yaşiriladi, qolgan kunlar har
   kirganda brauzerda hisoblanadi.
   ===================================================================== */
(function () {
  'use strict';

  var YANGILANGAN = '16-dekabr 2026';

  var MUDDATLAR = [
    { nom: 'Ilğor muhandislik maktabi', izoh: 'milliy tanlov',
      ish: 'Maktabdagi masʼul xodim (F.I.Ş., lavozimi, telefoni) maʼlumotini bölimga (U. Mamatovga) taqdim etiş',
      muddat: '18-dekabr 2026', muddatIzoh: 'soat 17:00 gaça', tugash: '2026-12-18T17:00' },
    { nom: 'Ilğor muhandislik maktabi', izoh: '',
      ish: 'Bölim va maktab masʼullari röyxatini viloyat boşqarmasiga (Ş. Jumaniyazovga) taqdim etiş',
      muddat: '19-dekabrgaça 2026', muddatIzoh: '', tugash: '2026-12-19' },
    { nom: 'IOAI — Xalqaro sunʼiy intellekt olimpiadasi', izoh: '1-saralaş (tuman) bosqiçi',
      ish: '16 nafar öquvçi 55-maktabda (Mustaqillik köçasi, 28-uy). Yetib keliş 08:30 gaça, 1-smena 09:00–11:00. Login-parollarni yetkaziş, 16 ta kompyuter, screen record, videokuzatuv, hakamlar (3) va apellyaciya (3)',
      muddat: '19-dekabr 2026', muddatIzoh: 'şanba', tugash: '2026-12-19' },
    { nom: 'Muhandislik-ixtiroçilik olimpiadasi', izoh: '1-(maktab) bosqiçi, 11-sinf',
      ish: 'Maktablarda ötkaziş: «Mexatronika va robototexnika», «Yaşil energetika va elektr qurilmalar»; öğil va qiz bolalar alohida, 3 tagaça ğolib, pedkengaş qarori',
      muddat: '20-dekabrgaça 2026', muddatIzoh: '', tugash: '2026-12-20' },
    { nom: 'Ilğor muhandislik maktabi', izoh: '',
      ish: 'Maktab terma jamoalarini (5 öquvçi + 1 fizika öqituvçisi) olimpiada.uzedu.uz da röyxatdan ötkaziş; ERP maʼlumotlarini töliq kiritiş',
      muddat: '20-dekabr 2026 – 1-fevral 2027', muddatIzoh: '', bosh: '2026-12-20', tugash: '2027-02-01' },
    { nom: 'Muhandislik-ixtiroçilik olimpiadasi', izoh: '',
      ish: 'Maktab bosqiçi ğoliblarini olimpiada.uzedu.uz da röyxatdan ötkaziş, ariza topşiriş va direktor tasdiği',
      muddat: '21-dekabr 2026 – 5-yanvar 2027', muddatIzoh: '', bosh: '2026-12-21', tugash: '2027-01-05' },
    { nom: 'Huquqşunoslik milliy sertifikat imtihoni', izoh: 'maʼlumot uçun',
      ish: 'Imtihon kuni (röyxatdan ötiş 4-dekabrda tugagan)',
      muddat: '23-dekabr 2026', muddatIzoh: '', tugash: '2026-12-23' },
    { nom: '«Jaloliddin izdoşlari — vatanimiz posbonlari» olimpiadasi', izoh: '9-sinf, matematika va ingliz tili',
      ish: '21 nafar öquvçini Urganç harbiy-akademik litseyiga (Xalq sözi köçasi, 2-uy) olib boriş: 08:00–09:00 da röyxat, şaxsni tasdiqlovçi hujjat, masʼul öqituvçi biriktiriş',
      muddat: '6-yanvar 2027', muddatIzoh: 'soat 09:00–14:00', tugash: '2027-01-06T14:00' },
    { nom: 'IOAI — 2-saralaş (hududiy) bosqiçi', izoh: '',
      ish: 'Viloyatdan 25 nafar öquvçi; Agentlik tizimidagi maktablarda',
      muddat: 'yanvar 2027', muddatIzoh: 'aniq sana aniqlanmagan', tugash: '2027-01-31', oy: true },
    { nom: 'Muhandislik-ixtiroçilik olimpiadasi', izoh: 'keyingi bosqiçi',
      ish: 'Maktab ğoliblari iştirok etadi',
      muddat: 'aniqlanmagan', muddatIzoh: '' },
    { nom: 'Ilğor muhandislik maktabi', izoh: '',
      ish: 'Maktab asosiy körsatkiçlarini (ERP) tekşiriş va tasdiqlaş',
      muddat: '20-fevralgaça 2027', muddatIzoh: '', tugash: '2027-02-20' },
    { nom: 'Ilğor muhandislik maktabi', izoh: 'tuman bosqiçi',
      ish: 'Asosiy körsatkiçlar (20 ball) + test (80 ball)',
      muddat: 'mart 2027', muddatIzoh: 'aniq sana aniqlanmagan', tugash: '2027-03-31', oy: true },
    { nom: 'Fan olimpiadasi (asosiy)', izoh: '4-respublika bosqiçi',
      ish: 'Viloyat bosqiçi ğoliblari iştirok etadi',
      muddat: 'mart–aprel 2027', muddatIzoh: 'aniq sana aniqlanmagan', tugash: '2027-04-30', oy: true },
    { nom: 'IOAI — 3-saralaş (respublika) bosqiçi', izoh: '',
      ish: '32 nafar öquvçi, Toşkent şahri',
      muddat: 'aprel 2027', muddatIzoh: 'aniq sana aniqlanmagan', tugash: '2027-04-30', oy: true },
    { nom: 'Ilğor muhandislik maktabi', izoh: 'hududiy / respublika bosqiçi',
      ish: 'Loyiha va amaliy iş / nazariy va amaliy topşiriq',
      muddat: 'iyun 2027 / avgust 2027', muddatIzoh: '', tugash: '2027-08-31', oy: true },
    { nom: '«Ixtiroçilikka qadam» tanlovi', izoh: '3-(viloyat) bosqiçi',
      ish: 'Tuman bosqiçi 4–5-dekabrda ötgan; 3 ta ğolib loyiha',
      muddat: 'aniqlanmagan', muddatIzoh: '' },
    { nom: 'Xalqaro fan olimpiadalariga saralaş', izoh: '(361-son buyruq)',
      ish: 'Saralaş olimpiadalari va kuçaytirilgan öquv maşğulotlari',
      muddat: 'sentabr 2026 – iyul 2027', muddatIzoh: 'fanlar böyiça sanalar aniqlanmagan', tugash: '2027-07-31', oy: true }
  ];

  var KORINADI = 6; // dastlab nechta qator körinadi

  /* ---------- yordamçi funksiyalar ---------- */
  function sana(s) {           // "YYYY-MM-DD[THH:MM]" → Date (mahalliy vaqt)
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?$/.exec(s || '');
    if (!m) return null;
    return new Date(+m[1], +m[2] - 1, +m[3], m[4] ? +m[4] : 0, m[5] ? +m[5] : 0);
  }
  function kunBoshi(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function farq(a, b) { return Math.round((kunBoshi(b) - kunBoshi(a)) / 864e5); }
  function tugashVaqti(s) {    // vaqt berilmasa — kun oxirigaça
    var d = sana(s); if (!d) return null;
    if (!/T/.test(s)) d = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59);
    return d;
  }
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  var OYLAR = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];

  /* ---------- holat hisoblaş ---------- */
  function holat(r, now) {
    var end = tugashVaqti(r.tugash);
    if (end && now > end) return null;                    // muddati ötgan → yaşiriladi
    if (!end) return { tur: 'nomalum', kalit: 9e15 };
    if (r.oy) return { tur: 'rejada', kalit: 5e15 + end.getTime() };
    var bosh = sana(r.bosh);
    var oxir = farq(now, end);
    if (bosh && now < bosh) {
      var b = farq(now, bosh);
      return { tur: rang(b), kun: oxir, boshKun: b, kalit: bosh.getTime() + 864e5 };
    }
    return { tur: rang(oxir), kun: oxir, kalit: end.getTime() };
  }
  function rang(k) { return k <= 4 ? 'shosh' : (k <= 21 ? 'yaqin' : 'kelgusi'); }
  var BELGI = { shosh: 'Şoşilinç', yaqin: 'Yaqin', kelgusi: 'Kelgusi', rejada: 'Rejada', nomalum: 'Aniqlanmagan' };

  function kunMatn(h) {
    if (h.kun === undefined) return '';
    var asosiy = h.kun === 0 ? '<b class="md-num">Bugun</b>'
      : '<b class="md-num">' + h.kun + '</b> kun';
    if (h.boshKun !== undefined) {
      var bs = h.boshKun === 0 ? 'bugun boşlanadi' : 'boşlanişiga ' + h.boshKun + ' kun';
      return '<span class="md-pre">' + bs + '</span><span>tugaşiga ' + asosiy + '</span>';
    }
    return '<span>' + asosiy + '</span>';
  }

  /* ---------- uslub ---------- */
  var CSS = '' +
    '#muddatlar{margin:22px 0;font-family:"Times New Roman",Times,serif;background:#fff;border:1px solid var(--mg-border,#E2E8F0);border-radius:16px;box-shadow:0 2px 10px rgba(15,23,42,.035);overflow:hidden}' +
    '#muddatlar .md-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:16px 20px;background:linear-gradient(65.97deg,#183153 30%,#0068E0 120%);color:#fff}' +
    '#muddatlar .md-title{display:flex;align-items:center;gap:12px;font-size:23px;font-weight:700;letter-spacing:.01em;margin:0;color:#fff;font-family:inherit}' +
    '#muddatlar .md-dot{width:12px;height:12px;border-radius:50%;background:#FF4D4F;flex:none;box-shadow:0 0 0 0 rgba(255,77,79,.7);animation:mdPulse 1.4s infinite}' +
    '#muddatlar .md-sub{font-size:15px;opacity:.9}' +
    '#muddatlar .md-sub b{color:#FFE08A}' +
    '#muddatlar .md-list{list-style:none;margin:0;padding:0}' +
    '#muddatlar .md-row{display:grid;grid-template-columns:6px minmax(180px,1.1fr) 2fr minmax(150px,.8fr) 150px;align-items:center;border-top:1px solid #E5E9EF;font-size:16px;color:#1E293B}' +
    '#muddatlar .md-row>div{padding:11px 14px}' +
    '#muddatlar .md-row>.md-bar{padding:0;align-self:stretch}' +
    '#muddatlar .md-name{font-weight:700;font-size:16.5px;line-height:1.25}' +
    '#muddatlar .md-name small{display:block;font-weight:400;font-size:14px;color:#64748B;margin-top:2px}' +
    '#muddatlar .md-ish{line-height:1.35}' +
    '#muddatlar .md-date{text-align:center;font-weight:700;line-height:1.25}' +
    '#muddatlar .md-date small{display:block;font-weight:400;font-size:13.5px;color:#64748B}' +
    '#muddatlar .md-left{text-align:center;line-height:1.2;font-size:15px}' +
    '#muddatlar .md-left span{display:block}' +
    '#muddatlar .md-left .md-pre{font-size:13px;color:#64748B}' +
    '#muddatlar .md-num{font-size:24px}' +
    '#muddatlar .md-badge{display:inline-block;margin-top:4px;padding:2px 10px;border-radius:999px;color:#fff;font-size:12px;letter-spacing:.06em;text-transform:uppercase;font-style:normal}' +
    '#muddatlar .t-shosh{background:#FDE2E2}#muddatlar .t-shosh .md-bar,#muddatlar .t-shosh .md-badge{background:#C62828}#muddatlar .t-shosh .md-num{color:#C62828}' +
    '#muddatlar .t-yaqin{background:#FFF2D6}#muddatlar .t-yaqin .md-bar,#muddatlar .t-yaqin .md-badge{background:#D35400}#muddatlar .t-yaqin .md-num{color:#D35400}' +
    '#muddatlar .t-kelgusi,#muddatlar .t-rejada{background:#E4EEF9}#muddatlar .t-kelgusi .md-bar,#muddatlar .t-kelgusi .md-badge,#muddatlar .t-rejada .md-bar,#muddatlar .t-rejada .md-badge{background:#2A5D8F}#muddatlar .t-kelgusi .md-num{color:#2A5D8F}' +
    '#muddatlar .t-nomalum{background:#EFEFEF}#muddatlar .t-nomalum .md-bar,#muddatlar .t-nomalum .md-badge{background:#666}' +
    '#muddatlar .t-shosh .md-badge{animation:mdBlink 1.1s ease-in-out infinite}' +
    '#muddatlar .md-row.md-first{box-shadow:inset 0 0 0 2px #C62828;animation:mdGlow 1.8s ease-in-out infinite}' +
    '#muddatlar .md-hidden{display:none}' +
    '#muddatlar .md-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 20px;border-top:1px solid #E5E9EF;font-size:14px;color:#475569}' +
    '#muddatlar .md-legend span{display:inline-flex;align-items:center;gap:5px;margin-right:12px}' +
    '#muddatlar .md-legend i{width:11px;height:11px;border-radius:2px;display:inline-block}' +
    '#muddatlar .md-more{font-family:inherit;font-size:15px;font-weight:700;color:#0068E0;background:#E8F2FC;border:0;border-radius:10px;padding:7px 14px;cursor:pointer}' +
    '#muddatlar .md-more:hover{background:#d6e8fb}' +
    '#muddatlar .md-empty{padding:18px 20px;font-size:16px}' +
    '@keyframes mdPulse{0%{box-shadow:0 0 0 0 rgba(255,77,79,.75)}70%{box-shadow:0 0 0 10px rgba(255,77,79,0)}100%{box-shadow:0 0 0 0 rgba(255,77,79,0)}}' +
    '@keyframes mdBlink{0%,100%{opacity:1}50%{opacity:.35}}' +
    '@keyframes mdGlow{0%,100%{box-shadow:inset 0 0 0 2px rgba(198,40,40,.9)}50%{box-shadow:inset 0 0 0 2px rgba(198,40,40,.15)}}' +
    '@media (prefers-reduced-motion:reduce){#muddatlar *{animation:none!important}}' +
    '@media (max-width:820px){#muddatlar .md-row{grid-template-columns:6px minmax(0,1fr) 112px;grid-template-areas:"bar name left" "bar ish left" "bar date left"}' +
    '#muddatlar .md-bar{grid-area:bar}#muddatlar .md-name{grid-area:name;padding-bottom:2px!important}#muddatlar .md-ish{grid-area:ish;padding-top:2px!important;padding-bottom:2px!important;font-size:15px}' +
    '#muddatlar .md-date{grid-area:date;text-align:left;padding-top:2px!important;font-size:15px}#muddatlar .md-date small{display:inline;margin-left:6px}#muddatlar .md-left{grid-area:left}' +
    '#muddatlar .md-title{font-size:20px}}';

  /* ---------- çiziş ---------- */
  function chiz() {
    var box = document.getElementById('muddatlar');
    if (!box) return;
    if (!document.getElementById('muddatlar-css')) {
      var st = document.createElement('style');
      st.id = 'muddatlar-css'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var now = new Date();
    var qator = [];
    MUDDATLAR.forEach(function (r, i) {
      var h = holat(r, now);
      if (h) qator.push({ r: r, h: h, i: i });
    });
    qator.sort(function (a, b) { return (a.h.kalit - b.h.kalit) || (a.i - b.i); });

    var bugun = now.getDate() + '-' + OYLAR[now.getMonth()] + ' ' + now.getFullYear();
    var shosh = qator.filter(function (q) { return q.h.tur === 'shosh'; }).length;

    var html = '<div class="md-head"><h2 class="md-title"><span class="md-dot" aria-hidden="true"></span>Öquvçilar uçun: yaqin muddatlar</h2>' +
      '<div class="md-sub">Bugun: <b>' + bugun + '</b>' + (shosh ? ' · şoşilinç: <b>' + shosh + ' ta</b>' : '') + '</div></div>';

    if (!qator.length) {
      html += '<div class="md-empty">Hozirçalik yaqin muddatlar yöq.</div>';
    } else {
      html += '<ul class="md-list">';
      qator.forEach(function (q, n) {
        var r = q.r, h = q.h;
        html += '<li class="md-row t-' + h.tur + (n === 0 && h.tur === 'shosh' ? ' md-first' : '') + (n >= KORINADI ? ' md-hidden' : '') + '">' +
          '<div class="md-bar"></div>' +
          '<div class="md-name">' + esc(r.nom) + (r.izoh ? '<small>' + esc(r.izoh) + '</small>' : '') + '</div>' +
          '<div class="md-ish">' + esc(r.ish) + '</div>' +
          '<div class="md-date">' + esc(r.muddat) + (r.muddatIzoh ? '<small>' + esc(r.muddatIzoh) + '</small>' : '') + '</div>' +
          '<div class="md-left">' + kunMatn(h) + '<span><em class="md-badge">' + BELGI[h.tur] + '</em></span></div>' +
          '</li>';
      });
      html += '</ul>';
    }

    var qolgan = qator.length - KORINADI;
    html += '<div class="md-foot"><div class="md-legend">' +
      '<span><i style="background:#C62828"></i>4 kungaça</span>' +
      '<span><i style="background:#D35400"></i>3 haftagaça</span>' +
      '<span><i style="background:#2A5D8F"></i>keyingi oylar</span>' +
      '<span><i style="background:#666"></i>sana aniqlanmagan</span>' +
      '<span style="color:#64748B">Maʼlumot: ' + YANGILANGAN + '</span></div>' +
      (qolgan > 0 ? '<button type="button" class="md-more" aria-expanded="false">Barça muddatlar (' + qator.length + ')</button>' : '') +
      '</div>';

    box.innerHTML = html;

    var btn = box.querySelector('.md-more');
    if (btn) btn.addEventListener('click', function () {
      var ochiq = btn.getAttribute('aria-expanded') === 'true';
      box.querySelectorAll('.md-row').forEach(function (el, n) {
        if (n >= KORINADI) el.classList.toggle('md-hidden', ochiq);
      });
      btn.setAttribute('aria-expanded', ochiq ? 'false' : 'true');
      btn.textContent = ochiq ? 'Barça muddatlar (' + qator.length + ')' : 'Qisqaroq körsatiş';
    });
  }

  window.umMuddatlar = MUDDATLAR;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chiz);
  else chiz();
  // sahifa ertasiga qadar oçiq qolsa ham yangilansin
  setInterval(chiz, 30 * 60 * 1000);
})();

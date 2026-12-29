/* Sayt taşriflari hisoblagiçi (GoatCounter). Barça sahifalar uçun bitta kod.
   Eng katta malum son körsatiladi: brauzer xotirasi, counter.json va jonli javobdan. Son orqaga qaytmaydi. */
(function () {
  var e = document.getElementById('gcN');
  if (!e) return;
  var bar = e.parentNode;
  var API = 'https://umamatov.goatcounter.com/counter/TOTAL.json';
  var best = 0;

  var today = document.createElement('span');
  today.style.display = 'none';
  today.innerHTML = ' &nbsp;·&nbsp; Bugun: <b></b>';
  bar.appendChild(today);

  function num(s) { return parseInt(String(s || '').replace(/\D/g, ''), 10) || 0; }

  function show(s) {
    var n = num(s);
    if (n <= best) return;
    best = n;
    e.textContent = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    if (bar.id === 'gcBar') bar.style.display = 'block';
    try { localStorage.setItem('gcN', e.textContent); } catch (x) {}
  }

  function get(url) {
    return fetch(url, { cache: 'no-store' }).then(function (r) { return r.json(); });
  }

  function yangila() {
    get('/counter.json?t=' + Date.now()).then(function (d) { show(d.count); }).catch(function () {});
    get(API).then(function (d) { show(d.count_unique || d.count); }).catch(function () {});
    /* bugun (Toşkent vaqti). "end" berilmaydi: end=bugun bolsa javob doim 0 boladi */
    var day = new Date(Date.now() + 5 * 3600 * 1000).toISOString().slice(0, 10);
    get(API + '?start=' + day).then(function (j) {
      var c = j.count_unique || j.count;
      if (num(c)) { today.lastChild.textContent = c; today.style.display = 'inline'; }
    }).catch(function () {});
  }

  try { show(localStorage.getItem('gcN')); } catch (x) {}
  yangila();
  setInterval(yangila, 5 * 60 * 1000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) yangila(); });
})();

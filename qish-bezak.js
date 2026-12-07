/* Qiş bezagi (boş sahifa): yoğayotgan qor va bezatilgan arça.
   2027-yil 10-yanvardan boshlab avtomatik o'chadi. */
(function () {
  var CUTOFF = new Date('2027-01-10T00:00:00+05:00').getTime();
  if (Date.now() >= CUTOFF) return;
  if (document.getElementById('qb-snow')) return;
  var d = document;
  var IMG = '<img src="qish-archa.webp" width="480" height="579" alt="" decoding="async">';
  var TW = '<s class="qb-l0" style="left:45.8%;top:20.8%"></s><s class="qb-l1" style="left:56.3%;top:27.5%"></s><s class="qb-l2" style="left:41.6%;top:31.8%"></s><s class="qb-l0" style="left:63.2%;top:40.8%"></s><s class="qb-l1" style="left:45.8%;top:46.8%"></s><s class="qb-l2" style="left:33.3%;top:52.3%"></s><s class="qb-l0" style="left:68.1%;top:58.4%"></s><s class="qb-l1" style="left:54.5%;top:61.3%"></s><s class="qb-l2" style="left:25.3%;top:63.9%"></s><s class="qb-l0" style="left:67.1%;top:66.8%"></s><s class="qb-l1" style="left:48.3%;top:71.7%"></s><s class="qb-l2" style="left:22.5%;top:75.4%"></s><s class="qb-l0" style="left:74.7%;top:74.9%"></s><s class="qb-l1" style="left:35.0%;top:78.3%"></s><s class="qb-l2" style="left:61.1%;top:77.7%"></s><s class="qb-l0" style="left:40.9%;top:37.0%"></s><s class="qb-l1" style="left:54.2%;top:52.9%"></s><s class="qb-l2" style="left:39.2%;top:62.4%"></s><s class="qb-l0" style="left:41.3%;top:27.5%"></s><s class="qb-l1" style="left:60.5%;top:44.8%"></s>';
  var MINI = '<div class="qb-tree">' + IMG + '</div>';
  var SCENE = '<div class="qb-tree">' + IMG + TW + '</div>';
  var FLAKE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-12 -12 24 24'%3E%3Cg stroke='%235aa8ee' stroke-width='1.7' stroke-linecap='round' fill='none'%3E%3Cpath id='a' d='M0-10V10M-3-8L0-5L3-8M-3 8L0 5L3 8'/%3E%3Cuse href='%23a' transform='rotate(60)'/%3E%3Cuse href='%23a' transform='rotate(120)'/%3E%3C/g%3E%3C/svg%3E\")";
  var DRIFT = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 58' preserveAspectRatio='none'%3E%3Cpath d='M0 58V30C35 14 70 12 105 24C140 36 165 8 210 14C255 20 280 40 320 28C360 16 395 18 420 30V58Z' fill='%23cfe4fa'/%3E%3Cpath d='M0 58V40C30 28 65 26 100 36C135 46 170 24 215 28C260 32 285 48 325 40C365 32 395 32 420 40V58Z' fill='%23ffffff'/%3E%3C/svg%3E\")";
  var css = [
    '#qb-snow{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:100}',
    '#qb-snow i{position:absolute;top:-24px;display:block;animation:qb-fall linear infinite;will-change:transform}',
    '#qb-snow b{display:block;border-radius:50%;animation:qb-sway ease-in-out infinite alternate}',
    '#qb-snow b.d{background:#b5d9fb;box-shadow:0 0 0 1px rgba(255,255,255,.9),0 0 5px rgba(90,168,238,.55)}',
    '#qb-snow b.f{border-radius:0;background:' + FLAKE + ' center/contain no-repeat;filter:drop-shadow(0 0 2px #fff)}',
    '@keyframes qb-fall{to{transform:translate3d(0,calc(100vh + 48px),0)}}',
    '@keyframes qb-sway{from{transform:translateX(-16px) rotate(-30deg)}to{transform:translateX(16px) rotate(60deg)}}',
    '.qb-tree{position:relative}.qb-tree img{display:block;width:100%;height:auto}',
    '#qb-scene{width:min(320px,82%);margin:20px auto -14px;pointer-events:none;line-height:0;position:relative;z-index:1}',
    '#qb-scene s{position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:radial-gradient(circle,#fff 0 18%,rgba(255,225,120,.9) 38%,rgba(255,200,60,0) 70%)}',
    '#qb-scene s{animation:qb-tw 1.8s ease-in-out infinite}#qb-scene s.qb-l1{animation-delay:.6s}#qb-scene s.qb-l2{animation-delay:1.2s}',
    '@keyframes qb-tw{0%,100%{opacity:1}50%{opacity:.05}}',
    '#qb-mini{position:absolute;top:10px;right:10px;width:70px;pointer-events:none;filter:drop-shadow(0 3px 5px rgba(10,50,90,.28))}',
    '@media (max-width:374px){#qb-mini{width:56px;right:8px}}',
    '@media (max-width:339px){#qb-mini{width:46px;top:8px}}',
    '@media (min-width:769px){#qb-mini{display:none}}',
    '@media (prefers-reduced-motion:reduce){#qb-snow{display:none}#qb-scene s{animation:none}}',
    '#qb-drift{height:58px;margin:0;pointer-events:none;position:relative;z-index:1;background:' + DRIFT + ' repeat-x left bottom/420px 58px}',
    '@media (max-width:600px){#qb-drift{height:42px;background-size:300px 42px}}',
    '@media print{#qb-snow,#qb-mini,#qb-scene,#qb-drift{display:none}}'
  ].join('');
  var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);

  var snow = d.createElement('div'); snow.id = 'qb-snow'; snow.setAttribute('aria-hidden', 'true');
  var n = window.innerWidth < 700 ? 30 : 48;
  for (var k = 0; k < n; k++) {
    var i = d.createElement('i'), b = d.createElement('b'), big = k % 3 === 0;
    var size = big ? 11 + Math.random() * 8 : 4 + Math.random() * 4;
    var dur = 9 + Math.random() * 10;
    i.style.left = ((k + Math.random()) * 100 / n) + '%';
    i.style.animationDuration = dur + 's';
    i.style.animationDelay = (-Math.random() * dur) + 's';
    b.className = big ? 'f' : 'd';
    b.style.width = b.style.height = size + 'px';
    b.style.opacity = (0.65 + Math.random() * 0.35).toFixed(2);
    b.style.animationDuration = (2.5 + Math.random() * 3) + 's';
    i.appendChild(b); snow.appendChild(i);
  }
  d.body.appendChild(snow);

  // Telefonda kiçik arça bannerdagi böş joyda turadi (yozuvni tösmaydi, sahifa surilganda birga ketadi)
  var hero = d.querySelector('.mg-hero');
  if (hero) {
    var mini = d.createElement('div'); mini.id = 'qb-mini'; mini.setAttribute('aria-hidden', 'true'); mini.innerHTML = MINI;
    hero.insertBefore(mini, hero.firstChild);
  }
  var footer = d.querySelector('.mg-footer');
  if (footer) {
    var scene = d.createElement('div'); scene.id = 'qb-scene'; scene.innerHTML = SCENE;
    footer.parentNode.insertBefore(scene, footer);
    var drift = d.createElement('div'); drift.id = 'qb-drift'; drift.setAttribute('aria-hidden', 'true');
    footer.parentNode.insertBefore(drift, footer.nextSibling);
  }
})();

/*!
 * Rouge & Noir · Slim Ticket Player
 * 用法：<body><script src="…/osto-ticket.js"></script></body>
 * 可选：在它前面写 window.DTK_CONFIG = { playlist:[…], signature:'…', … } 覆盖默认设置
 */
(function () {
  var D = document;

  /* ========== 默认设置（开场白里的 DTK_CONFIG 会覆盖同名项） ========== */
  var DEFAULTS = {
    signature: 'Osto',
    admit: 'ADMIT ONE',
    stamp: 'O&V',
    ring: 'VALOIS · SANGVIS · AMOR · AETERNVM · ',
    stub: 'Nocturne',
    fontCss: 'https://fonts.loli.net/css2?family=Great+Vibes&family=Playfair+Display:wght@700;900&family=Cormorant+Garamond:ital,wght@1,500&display=swap',
    playlist: [
      /* 想换成本地 / GitHub 直链时，把 src 改成对应地址即可，例如
         src: 'https://cdn.jsdelivr.net/gh/用户名/仓库@main/Drum.mp3' */
      { title: 'Drum', artist: '', src: 'https://aka.doubaocdn.com/s/L41nJmy4hh', dur: '1:06' }
    ]
  };
  /* ==================================================================== */

  var C = {};
  var k, user = window.DTK_CONFIG || {};
  for (k in DEFAULTS) C[k] = DEFAULTS[k];
  for (k in user) C[k] = user[k];
  var L = (C.playlist && C.playlist.length) ? C.playlist : DEFAULTS.playlist;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  if (C.fontCss) {
    var lk = D.createElement('link');
    lk.rel = 'stylesheet';
    lk.href = C.fontCss;
    (D.head || D.documentElement).appendChild(lk);
  }

  var CSS = `
html,body{margin:0!important;padding:0!important;height:auto!important;min-height:0!important;background:transparent!important;overflow:hidden;}
.dtk{max-width:640px;margin:0 auto;padding:3px 6px 9px;box-sizing:border-box;font-family:'Playfair Display','Times New Roman',Georgia,serif;line-height:1.2;text-align:left;-webkit-tap-highlight-color:transparent;filter:drop-shadow(0 6px 8px rgba(0,0,0,.42)) drop-shadow(0 1px 2px rgba(0,0,0,.3));}
.dtk *{box-sizing:border-box;margin:0;padding:0;}
.dtk-t{--r:8px;position:relative;display:flex;height:80px;overflow:hidden;
-webkit-mask:radial-gradient(circle at 0 0,#0000 var(--r),#000 calc(var(--r) + .5px)) top left/51% 51% no-repeat,radial-gradient(circle at 100% 0,#0000 var(--r),#000 calc(var(--r) + .5px)) top right/51% 51% no-repeat,radial-gradient(circle at 0 100%,#0000 var(--r),#000 calc(var(--r) + .5px)) bottom left/51% 51% no-repeat,radial-gradient(circle at 100% 100%,#0000 var(--r),#000 calc(var(--r) + .5px)) bottom right/51% 51% no-repeat;
mask:radial-gradient(circle at 0 0,#0000 var(--r),#000 calc(var(--r) + .5px)) top left/51% 51% no-repeat,radial-gradient(circle at 100% 0,#0000 var(--r),#000 calc(var(--r) + .5px)) top right/51% 51% no-repeat,radial-gradient(circle at 0 100%,#0000 var(--r),#000 calc(var(--r) + .5px)) bottom left/51% 51% no-repeat,radial-gradient(circle at 100% 100%,#0000 var(--r),#000 calc(var(--r) + .5px)) bottom right/51% 51% no-repeat;}
.dtk-h{flex:none;width:20px;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(140% 60% at 0% 0%,#c0182a,transparent 70%),linear-gradient(180deg,#a3141c,#6e0b11);box-shadow:inset -1px 0 0 rgba(0,0,0,.25);}
.dtk-h span{display:block;writing-mode:vertical-rl;transform:rotate(180deg);font-weight:700;font-size:6.5px;letter-spacing:.26em;white-space:nowrap;color:#f7efe6;}
.dtk-m{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:5px;padding:6px 10px;color:#141012;background:radial-gradient(120% 120% at 100% 0%,rgba(163,20,28,.06),transparent 60%),linear-gradient(180deg,#fdfbf7,#fbf8f3 60%,#f3eee5);}
.dtk-m::before{content:'';position:absolute;inset:4px;border:1px solid rgba(20,16,18,.12);pointer-events:none;}
.dtk-m::after{content:'';position:absolute;inset:0;pointer-events:none;opacity:.10;mix-blend-mode:multiply;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .6 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");}
.dtk-r1{position:relative;z-index:1;display:flex;align-items:center;gap:8px;min-width:0;}
.dtk-sig{flex:none;padding:0 .12em 0 .06em;font-family:'Great Vibes','Snell Roundhand','Apple Chancery',cursive;font-size:26px;line-height:1.05;color:#141012;white-space:nowrap;}
.dtk-sep{flex:none;width:1.5px;height:20px;background:#141012;}
.dtk-tt{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px;}
.dtk-mq{display:flex;overflow:hidden;white-space:nowrap;}
.dtk-mq.run{-webkit-mask:linear-gradient(90deg,transparent,#000 6%,#000 92%,transparent);mask:linear-gradient(90deg,transparent,#000 6%,#000 92%,transparent);}
.dtk-in{flex:none;display:block;padding-right:.3em;}
.dtk-mq.run .dtk-in{padding-right:2.4em;animation:dtkMq var(--d,8s) linear infinite;}
@keyframes dtkMq{to{transform:translateX(-100%)}}
.dtk-title{font-weight:900;font-size:12px;line-height:1.3;letter-spacing:.07em;text-transform:uppercase;color:#141012;}
.dtk-artist:empty{display:none;}
.dtk-artist{font-family:'Cormorant Garamond','Times New Roman',serif;font-style:italic;font-weight:500;font-size:12px;line-height:1.3;color:#6b6466;}
.dtk-dots{flex:none;display:flex;gap:3px;padding:6px 2px;background:none;border:0;cursor:pointer;}
.dtk-dots i{display:block;width:4px;height:4px;background:rgba(163,20,28,.35);}
.dtk-dots.on i{background:#a3141c;}
.dtk-stamp{flex:none;width:38px;margin:-8px -2px -8px 0;transform:rotate(-14deg);opacity:.88;mix-blend-mode:multiply;pointer-events:none;}
.dtk-stamp svg{display:block;width:100%;height:auto;}
.dtk-spin{transform-origin:50px 50px;transform-box:view-box;animation:dtkSpin 18s linear infinite;animation-play-state:paused;}
.dtk-t.on .dtk-spin{animation-play-state:running;}
@keyframes dtkSpin{to{transform:rotate(360deg)}}
.dtk-r2{position:relative;z-index:1;display:flex;align-items:center;gap:6px;font-weight:700;font-size:10px;font-variant-numeric:tabular-nums;color:#141012;}
.dtk-r2>span{flex:none;}
.dtk-bar{position:relative;flex:1;min-width:36px;height:18px;cursor:pointer;touch-action:none;}
.dtk-bar::before{content:'';position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:#e2dcd8;}
.dtk-fill{position:absolute;left:0;top:50%;width:0;height:2px;margin-top:-1px;background:linear-gradient(90deg,#6e0b11,#a3141c);}
.dtk-thumb{position:absolute;top:50%;left:0;width:10px;height:10px;transform:translate(-50%,-50%);background:#a3141c;border:1.2px solid #3a0a0d;}
.dtk-ctrl{flex:none;display:flex;align-items:center;gap:3px;}
.dtk-ctrl button{position:relative;display:grid;place-items:center;width:23px;height:23px;padding:0;background:none;border:0;color:#141012;cursor:pointer;transition:transform .15s;}
.dtk-ctrl button:active{transform:scale(.88);}
.dtk-ctrl svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;}
.dtk-ctrl .dtk-play{width:28px;height:28px;border:1.3px solid #141012;border-radius:50%;}
.dtk-ctrl .dtk-play svg{width:13px;height:13px;}
.dtk-ic-play{margin-left:2px;}
.dtk-ic-pause{display:none;}
.dtk-t.on .dtk-play{background:#a3141c;border-color:#a3141c;color:#fbf8f3;}
.dtk-t.on .dtk-ic-play{display:none;}
.dtk-t.on .dtk-ic-pause{display:block;}
.dtk-mode[data-m='0']{opacity:.38;}
.dtk-mode[data-m='1'],.dtk-mode[data-m='2']{color:#a3141c!important;}
.dtk-one{display:none;position:absolute;right:0;top:0;font-size:7px;font-weight:900;color:#a3141c;}
.dtk-mode[data-m='2'] .dtk-one{display:block;}
.dtk-list{position:absolute;inset:4px;z-index:5;display:flex;align-items:center;gap:6px;padding:0 8px;background:rgba(251,248,243,.97);border:1px solid #141012;opacity:0;visibility:hidden;transition:opacity .2s;}
.dtk-list.open{opacity:1;visibility:visible;}
.dtk-list ul{flex:1;display:flex;gap:6px;overflow-x:auto;list-style:none;scrollbar-width:none;}
.dtk-list ul::-webkit-scrollbar{display:none;}
.dtk-list li{flex:none;max-width:150px;padding:5px 9px;border:1px dashed rgba(20,16,18,.3);cursor:pointer;}
.dtk-list li b{display:block;font-weight:900;font-size:10.5px;letter-spacing:.05em;text-transform:uppercase;color:#141012;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.dtk-list li em{display:block;padding-right:.2em;font-family:'Cormorant Garamond',serif;font-style:italic;font-size:11px;color:#6b6466;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.dtk-list li.on{border:1px solid #a3141c;}
.dtk-list li.on b{color:#a3141c;}
.dtk-x{flex:none;width:22px;height:22px;font-size:14px;line-height:22px;text-align:center;color:#fbf8f3;background:#141012;border:0;cursor:pointer;}
.dtk-toast{position:absolute;left:50%;top:50%;z-index:6;transform:translate(-50%,-50%);padding:4px 11px;border-radius:10px;font-family:'PingFang SC','Noto Sans SC',sans-serif;font-size:10.5px;white-space:nowrap;color:#fbf8f3;background:#141012;opacity:0;pointer-events:none;transition:opacity .25s;}
.dtk-toast.on{opacity:.92;}
.dtk-f{flex:none;width:40px;display:flex;align-items:center;justify-content:center;gap:4px;padding:8px 0;overflow:hidden;background:radial-gradient(120% 60% at 50% 0%,rgba(163,20,28,.28),transparent 70%),linear-gradient(180deg,#171314,#0b0909);box-shadow:inset 1px 0 0 rgba(244,238,230,.08);}
.dtk-code{flex:none;display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:13px;}
.dtk-code i{display:block;background:#f4eee6;transform-origin:left;}
.dtk-t.on .dtk-code i{animation:dtkEq 1s ease-in-out infinite;}
.dtk-t.on .dtk-code i:nth-child(2n){animation-delay:-.35s;}
.dtk-t.on .dtk-code i:nth-child(3n){animation-delay:-.7s;animation-duration:1.3s;}
@keyframes dtkEq{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.4)}}
.dtk-vt{flex:none;display:block;writing-mode:vertical-rl;padding:.1em 0;font-family:'Great Vibes','Snell Roundhand',cursive;font-size:16px;line-height:1;color:#f4eee6;white-space:nowrap;}
@media (max-width:360px){.dtk-sig{font-size:22px;}.dtk-stamp{width:32px;}.dtk-ctrl{gap:1px;}}
`;
  var st = D.createElement('style');
  st.textContent = CSS;
  (D.head || D.documentElement).appendChild(st);

  var uid = 'dtk' + Math.random().toString(36).slice(2, 8);
  var bars = [[2, 100], [3, 76], [1.5, 92], [2.5, 60], [1.5, 100], [3.5, 84], [2, 70], [1.5, 96], [2.5, 54], [1.5, 88]];
  var code = bars.map(function (b) { return '<i style="height:' + b[0] + 'px;width:' + b[1] + '%"></i>'; }).join('');

  var root = D.createElement('div');
  root.className = 'dtk';
  root.innerHTML =
    '<div class="dtk-t">' +
      '<div class="dtk-h"><span class="dtk-adm">' + esc(C.admit) + '</span></div>' +
      '<div class="dtk-m">' +
        '<div class="dtk-r1">' +
          '<span class="dtk-sig">' + esc(C.signature) + '</span><i class="dtk-sep"></i>' +
          '<div class="dtk-tt"><div class="dtk-mq dtk-title"></div><div class="dtk-mq dtk-artist"></div></div>' +
          '<button class="dtk-dots" aria-label="歌单"><i></i><i></i><i></i></button>' +
          '<div class="dtk-stamp"><svg viewBox="0 0 100 100"><defs><path id="' + uid + 'p" d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0"/><filter id="' + uid + 'f"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.8"/></filter></defs>' +
            '<g filter="url(#' + uid + 'f)" fill="none" stroke="#a3141c"><circle cx="50" cy="50" r="46" stroke-width="3"/><circle cx="50" cy="50" r="42" stroke-width="1"/><circle cx="50" cy="50" r="27" stroke-width="1.4"/>' +
            '<g class="dtk-spin" stroke="none" fill="#a3141c"><text font-family="Playfair Display,Times New Roman,serif" font-weight="700" font-size="8" letter-spacing="1.2"><textPath href="#' + uid + 'p" textLength="216" lengthAdjust="spacing">' + esc(C.ring) + '</textPath></text></g>' +
            '<text x="50" y="57" text-anchor="middle" stroke="none" fill="#a3141c" font-family="Playfair Display,Times New Roman,serif" font-style="italic" font-weight="900" font-size="19">' + esc(C.stamp) + '</text></g></svg></div>' +
        '</div>' +
        '<div class="dtk-r2">' +
          '<span class="dtk-cur">0:00</span>' +
          '<div class="dtk-bar"><div class="dtk-fill"></div><div class="dtk-thumb"></div></div>' +
          '<span class="dtk-dur">0:00</span>' +
          '<div class="dtk-ctrl">' +
            '<button class="dtk-mode" data-m="1" aria-label="循环模式"><svg viewBox="0 0 24 24"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg><span class="dtk-one">1</span></button>' +
            '<button class="dtk-prev" aria-label="上一首"><svg viewBox="0 0 24 24"><path d="M19 20L9 12l10-8v16z"/><path d="M5 19V5"/></svg></button>' +
            '<button class="dtk-play" aria-label="播放"><svg class="dtk-ic-play" viewBox="0 0 24 24"><path d="M7 4.5l13 7.5-13 7.5z"/></svg><svg class="dtk-ic-pause" viewBox="0 0 24 24"><path d="M7.5 5h2.6v14H7.5zM13.9 5h2.6v14h-2.6z"/></svg></button>' +
            '<button class="dtk-next" aria-label="下一首"><svg viewBox="0 0 24 24"><path d="M5 4l10 8-10 8V4z"/><path d="M19 5v14"/></svg></button>' +
          '</div>' +
        '</div>' +
        '<div class="dtk-list"><ul></ul><button class="dtk-x" aria-label="关闭">×</button></div>' +
        '<div class="dtk-toast"></div>' +
      '</div>' +
      '<div class="dtk-f"><div class="dtk-code">' + code + '</div><span class="dtk-vt">' + esc(C.stub) + '</span></div>' +
    '</div>';

  var me = D.currentScript;
  if (me && me.parentNode) me.parentNode.insertBefore(root, me);
  else (D.body || D.documentElement).appendChild(root);

  function q(c) { return root.querySelector('.' + c); }
  var tk = q('dtk-t'), bar = q('dtk-bar'), audio = new Audio();
  audio.preload = 'metadata';
  var idx = 0, mode = 1, dragging = false, timer = null;
  var MODES = ['顺序播放', '列表循环', '单曲循环'];

  function pad(n) { return String(n).padStart(2, '0'); }
  function fmt(s) { if (!isFinite(s) || s < 0) return '0:00'; s = Math.floor(s); return Math.floor(s / 60) + ':' + pad(s % 60); }
  function setPct(p) { p = Math.max(0, Math.min(1, p)); q('dtk-fill').style.width = (p * 100) + '%'; q('dtk-thumb').style.left = (p * 100) + '%'; }
  function toast(m) { var t = q('dtk-toast'); t.textContent = m; t.classList.add('on'); clearTimeout(timer); timer = setTimeout(function () { t.classList.remove('on'); }, 1600); }
  function closeList() { q('dtk-list').classList.remove('open'); q('dtk-dots').classList.remove('on'); }

  /* 放不下时滚动显示 */
  function marquee(el, text) {
    el.innerHTML = '';
    el.classList.remove('run');
    var a = D.createElement('span');
    a.className = 'dtk-in';
    a.textContent = text;
    el.appendChild(a);
    requestAnimationFrame(function () {
      if (a.scrollWidth > el.clientWidth + 1) {
        var b = D.createElement('span');
        b.className = 'dtk-in';
        b.textContent = text;
        el.appendChild(b);
        el.style.setProperty('--d', Math.max(6, text.length * 0.42) + 's');
        el.classList.add('run');
      }
    });
  }
  /* 竖排文字按容器高度自动缩小 */
  function fit(el, max, min) {
    var box = el.parentNode.clientHeight - 6, s = max;
    el.style.fontSize = s + 'px';
    while (s > min && el.scrollHeight > box) { s -= 0.5; el.style.fontSize = s + 'px'; }
  }
  function refresh() {
    var t = L[idx];
    marquee(q('dtk-title'), t.title || '');
    marquee(q('dtk-artist'), t.artist || '');
    fit(q('dtk-vt'), 16, 9);
    fit(q('dtk-adm'), 6.5, 4.5);
  }

  function renderList() {
    var ul = root.querySelector('.dtk-list ul');
    ul.innerHTML = '';
    L.forEach(function (t, i) {
      var li = D.createElement('li');
      if (i === idx) li.className = 'on';
      var b = D.createElement('b'); b.textContent = pad(i + 1) + ' ' + (t.title || '');
      var e = D.createElement('em'); e.textContent = t.artist || '';
      li.appendChild(b); li.appendChild(e);
      li.onclick = function () { load(i, true); closeList(); };
      ul.appendChild(li);
    });
  }

  function load(i, autoplay) {
    idx = (i + L.length) % L.length;
    var t = L[idx];
    q('dtk-cur').textContent = '0:00';
    q('dtk-dur').textContent = t.dur || '0:00';
    setPct(0);
    refresh();
    if (t.src) { audio.src = t.src; audio.load(); if (autoplay) play(); }
    else { audio.pause(); audio.removeAttribute('src'); tk.classList.remove('on'); }
    renderList();
  }
  function play() {
    if (!L[idx].src) { toast('这首还没装上音乐'); return; }
    var p = audio.play();
    if (p && p.catch) p.catch(function () { toast('播放失败，检查直链'); });
  }
  function next(auto) {
    if (auto && mode === 0 && idx === L.length - 1) { audio.currentTime = 0; setPct(0); return; }
    load(idx + 1, auto || !audio.paused);
  }
  function prev() {
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    load(idx - 1, !audio.paused);
  }

  q('dtk-play').onclick = function () { audio.paused ? play() : audio.pause(); };
  q('dtk-next').onclick = function () { next(false); };
  q('dtk-prev').onclick = prev;
  q('dtk-mode').onclick = function () { mode = (mode + 1) % 3; this.setAttribute('data-m', mode); toast(MODES[mode]); };
  q('dtk-dots').onclick = function () { q('dtk-list').classList.toggle('open'); this.classList.toggle('on'); };
  q('dtk-x').onclick = closeList;

  audio.addEventListener('play', function () { tk.classList.add('on'); });
  audio.addEventListener('pause', function () { tk.classList.remove('on'); });
  audio.addEventListener('loadedmetadata', function () { q('dtk-dur').textContent = fmt(audio.duration); });
  audio.addEventListener('timeupdate', function () {
    if (dragging || !audio.duration) return;
    setPct(audio.currentTime / audio.duration);
    q('dtk-cur').textContent = fmt(audio.currentTime);
  });
  audio.addEventListener('ended', function () { if (mode === 2) { audio.currentTime = 0; play(); } else next(true); });
  audio.addEventListener('error', function () { if (L[idx].src) toast('音频加载失败'); });

  function ratio(e) { var r = bar.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); }
  bar.addEventListener('pointerdown', function (e) { dragging = true; try { bar.setPointerCapture(e.pointerId); } catch (x) {} setPct(ratio(e)); });
  bar.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var p = ratio(e); setPct(p);
    if (audio.duration) q('dtk-cur').textContent = fmt(p * audio.duration);
  });
  bar.addEventListener('pointerup', function (e) {
    if (!dragging) return;
    dragging = false;
    if (audio.duration) audio.currentTime = ratio(e) * audio.duration;
    else { setPct(0); toast('还没装上音乐'); }
  });
  bar.addEventListener('pointercancel', function () { dragging = false; });

  load(0, false);
  /* 字体加载完成后重新测量，避免花体换上后宽度变化导致截断 */
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(refresh);
  setTimeout(refresh, 1500);
  window.addEventListener('resize', refresh);
})();
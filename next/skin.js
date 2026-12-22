/* skin.js : 案Bの見た目（下ナビ・カード・緑）。ui.js の後に読み込み、表示だけを上書きする */
(function () {
  var ACC = {
    green: ['グリーン', '#1E7F46', '#F1F4EF', '#E3F1E8', '#E2E8E0'],
    blue: ['ブルー', '#1F5FBF', '#EBF0F8', '#E3EAF4', '#DAE3F0'],
    orange: ['オレンジ', '#C26A00', '#F8F2E8', '#F1E8D9', '#EADFCB'],
    purple: ['パープル', '#6B3FA0', '#F2EEF7', '#EBE5F2', '#E2DAEC'],
    pink: ['ピンク', '#B83A6E', '#F8EEF2', '#F2E5EB', '#EBD9E2']
  };
  function mix(a, b, t) {
    var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), o = '#';
    [16, 8, 0].forEach(function (sh) { var c = Math.round(((x >> sh) & 255) * (1 - t) + ((y >> sh) & 255) * t); o += (c < 16 ? '0' : '') + c.toString(16); });
    return o.toUpperCase();
  }
  var T = { mode: 'auto', acc: 'green' };
  try { var sv = JSON.parse(localStorage.getItem('todo_theme') || 'null'); if (sv) { if (['auto', 'light', 'dark'].indexOf(sv.mode) >= 0) T.mode = sv.mode; if (ACC[sv.acc]) T.acc = sv.acc; } } catch (e) {}
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function isDark() { return T.mode === 'dark' || (T.mode === 'auto' && !!(mq && mq.matches)); }
  function palette() {
    var a = ACC[T.acc], dark = isDark(), m = {}, P = {};
    function set(keys, v) { keys.forEach(function (k) { m[k] = v; }); }
    if (!dark) {
      P.card = '#FFFFFF'; P.toast = '#1F2328'; P.bg = a[2];
      set(['#0F766E', '#1E7F46'], a[1]); set(['#F7F6F2', '#F1F4EF'], a[2]);
      set(['#E1F0ED', '#E6F2EF', '#E6F3F1', '#E3F1E8'], a[3]); set(['#0B4F4A', '#14532D'], mix(a[1], '#000000', 0.5));
      set(['#E8E6DE', '#E2E8E0'], a[4]); set(['#E4E2DA', '#E1E7DF'], '#E1E7DF'); set(['#EFEDE6', '#EEECE4', '#EAEFE8'], '#EAEFE8');
      set(['#CFCCC2', '#C9D3C8', '#D5DED3'], '#C9D3C8'); set(['#5B636B', '#6B7570'], '#5B636B');
    } else {
      var L = mix(a[1], '#FFFFFF', 0.15);
      P.card = '#1E2420'; P.toast = '#2F3A33'; P.bg = '#121714';
      set(['#0F766E', '#1E7F46'], L); set(['#F7F6F2', '#F1F4EF'], '#121714');
      set(['#E1F0ED', '#E6F2EF', '#E6F3F1', '#E3F1E8'], mix(L, '#121714', 0.78)); set(['#0B4F4A', '#14532D'], mix(L, '#FFFFFF', 0.35));
      set(['#E8E6DE', '#E2E8E0', '#E4E2DA', '#E1E7DF', '#EFEDE6', '#EEECE4', '#EAEFE8'], '#2A322D');
      set(['#CFCCC2', '#C9D3C8', '#D5DED3'], '#3A453F'); set(['#5B636B', '#6B7570'], '#9AA5A0');
      set(['#1F2328'], '#E8ECE9'); set(['#8A929A'], '#6E7A74'); set(['#3E454C', '#4A525A'], '#C5CEC9');
      set(['#B42318'], '#FF8A80'); set(['#FBEDEA'], '#3A2220'); set(['#8A1F14'], '#FFB4AB'); set(['#1D5FBF'], '#8FB4F0');
    }
    P.m = m; return P;
  }
  function build(text, P) {
    text = text.split('.toast{background:#1F2328').join('.toast{background:' + P.toast).split('2px #fff,').join('2px ' + P.card + ',');
    text = text.replace(/(background(?:-color)?:)#(?:fff|FFFFFF)\b/gi, '$1' + P.card);
    return text.replace(/#[0-9A-Fa-f]{6}\b/g, function (c) { return P.m[c.toUpperCase()] || c; });
  }
  var st = document.createElement('style');
  st.textContent =
    '#app{padding-bottom:calc(84px + env(safe-area-inset-bottom))}' +
    '.sg3{display:none}' +
    '.hi button[data-u=nav]{display:none}' +
    '.hd{padding:20px 12px 6px 20px}.hd h1{font-size:26px}' +
    '.ls{margin:0 16px;border:0;border-radius:16px;overflow:hidden;box-shadow:0 1px 2px rgba(30,60,40,.08)}' +
    '.ls.pv{margin:0 16px}' +
    '.sc2{padding:18px 20px 8px}' +
    '.gh{padding:14px 8px 6px 20px}' +
    '.foot{padding:16px}' +
    '.addw{padding:10px 16px 0}' +
    '.addr input{border-radius:14px;border-color:#D5DED3}' +
    '.plus{border-radius:14px}' +
    '.pill{border-radius:22px}' +
    '.tk{border-bottom-color:#EAEFE8}' +
    '.card{border-radius:16px;border:0;box-shadow:0 1px 2px rgba(30,60,40,.08)}' +
    '.bnav{position:fixed;left:0;right:0;bottom:0;max-width:520px;margin:0 auto;display:flex;background:#fff;border-top:1px solid #E1E7DF;padding-bottom:env(safe-area-inset-bottom);z-index:40}' +
    '.bnav button{flex:1;height:60px;border:0;background:transparent;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;color:#6B7570;padding:0}' +
    '.bnav button.on{color:#1E7F46;font-weight:700}' +
    '.bnav svg{display:block}' +
    '.mnu{margin:12px 16px 0;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 1px 2px rgba(30,60,40,.08)}' +
    '.mnu button{display:flex;align-items:center;gap:14px;width:100%;min-height:60px;padding:0 16px;border:0;border-top:1px solid #EAEFE8;background:transparent;font-size:16px;text-align:left;color:#1F2328}' +
    '.mnu button:first-child{border-top:0}' +
    '.mnu button span.s{flex:1}' +
    '.mnu button.red{color:#B42318}' +
    '.mnu .mic{color:#1E7F46;display:flex}' +
    '.mnu .chv{color:#8A929A;display:flex}' +
    '.thc{margin:12px 16px 0;background:#fff;border-radius:16px;padding:16px;box-shadow:0 1px 2px rgba(30,60,40,.08)}' +
    '.thc .lb{margin:0 0 10px}' +
    '.thc .sg2 button{font-size:13px;padding:0 2px}' +
    '.accs{display:flex;gap:12px;flex-wrap:wrap}' +
    '.accs button{display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:transparent;font-size:12px;padding:0;min-width:56px}' +
    '.accs i{width:40px;height:40px;border-radius:50%;display:block}' +
    '.accs button.on i{box-shadow:0 0 0 3px #fff,0 0 0 5px #1E7F46}' +
    '.accs button.on{font-weight:700}';
  document.head.appendChild(st);
  var reg = Array.prototype.map.call(document.querySelectorAll('style'), function (el) { return { el: el, orig: el.textContent }; });
  function applyTheme() {
    var P = palette();
    reg.forEach(function (r) { r.el.textContent = build(r.orig, P); });
    document.documentElement.style.setProperty('--card', P.card);
    document.documentElement.style.colorScheme = isDark() ? 'dark' : 'light';
    var mt = document.querySelector('meta[name=theme-color]'); if (mt) mt.setAttribute('content', P.bg);
  }
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { if (T.mode === 'auto') applyTheme(); });
  
  window.__skinReg = function (el) { reg.push({ el: el, orig: el.textContent }); applyTheme(); };applyTheme();

  function svg(p, s) { return '<svg width="' + (s || 24) + '" height="' + (s || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var NI = {
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l.8.8L6.4 5M4 12l.8.8 1.6-1.8M4 18l.8.8 1.6-1.8"/>',
    group: '<rect x="3.5" y="4" width="7" height="7" rx="2"/><rect x="13.5" y="4" width="7" height="7" rx="2"/><rect x="3.5" y="14" width="7" height="7" rx="2"/><rect x="13.5" y="14" width="7" height="7" rx="2"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    done: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 010 6.8M18 14.8c2 .6 3.2 2.3 3.5 5.2"/>',
    out: '<path d="M10 4H6a2 2 0 00-2 2v12a2 2 0 002 2h4M15 8l4 4-4 4M19 12H9"/>',
    theme: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M12 3a9 9 0 010 18z" fill="currentColor"/>',
    chev: '<path d="M9 5l7 7-7 7"/>'
  };
  var TITLE = { list: 'リスト', group: 'グループ', cal: 'カレンダー' };

  var _bs = barStyle;
  barStyle = function (t) { return _bs(t).split(',#fff').join(',var(--card)'); };

  var _hm = headMain;
  headMain = function () {
    var h = _hm();
    return h.replace('<h1>タスク</h1>', '<h1>' + (TITLE[S.view] || 'タスク') + '</h1>');
  };

  var _mv = membersView;
  membersView = function () {
    if (S.msub === 'theme') return themeView();
    if (S.msub) return _mv();
    var h = '<div class="hd"><h1>メニュー</h1></div><div class="mnu">' +
      '<button data-u="nav" data-v="done"><span class="mic">' + svg(NI.done) + '</span><span class="s">完了済みのタスク</span><span class="chv">' + svg(NI.chev, 18) + '</span></button>' +
      '<button data-u="msub"><span class="mic">' + svg(NI.people) + '</span><span class="s">家族と共有</span><span class="chv">' + svg(NI.chev, 18) + '</span></button>' +
      '<button data-u="msub" data-v="theme"><span class="mic">' + svg(NI.theme) + '</span><span class="s">表示と配色</span><span class="chv">' + svg(NI.chev, 18) + '</span></button></div>' +
      '<div class="mnu"><button class="red" data-u="logout"><span class="mic" style="color:#B42318">' + svg(NI.out) + '</span><span class="s">この端末からログアウト</span></button></div>';
    return h;
  };

  function saveT() { try { localStorage.setItem('todo_theme', JSON.stringify(T)); } catch (e) {} applyTheme(); render(); }
  function themeView() {
    var modes = [['light', 'ライト'], ['dark', 'ダーク'], ['auto', '端末に合わせる']];
    return '<div class="hd2"><button class="ci" data-u="navm" aria-label="戻る">' + svg('<path d="M15 5l-7 7 7 7"/>') + '</button><h1>表示と配色</h1><span class="cnt2"></span></div>' +
      '<div class="thc"><label class="lb">外観</label><div class="sg2">' + modes.map(function (m) { return '<button data-u="thmode" data-v="' + m[0] + '"' + (T.mode === m[0] ? ' class="on"' : '') + '>' + m[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="thc"><label class="lb">アクセントカラー</label><div class="accs">' + Object.keys(ACC).map(function (k) { return '<button data-u="thacc" data-v="' + k + '"' + (T.acc === k ? ' class="on"' : '') + '><i style="background:' + ACC[k][1] + '"></i>' + ACC[k][0] + '</button>'; }).join('') + '</div>' +
      '<div class="hint ni">グループの色は、ここでは変わりません。この設定はこの端末だけに保存されます。</div></div>';
  }
  var _ua = uact;
  uact = function (a, id, v, b) {
    if (a === 'thmode') { T.mode = v; saveT(); return; }
    if (a === 'thacc') { T.acc = v; saveT(); return; }
    if (a === 'msub') { S.msub = v === 'theme' ? 'theme' : true; S.view = 'members'; window.scrollTo(0, 0); render(); return; }
    if (a === 'nav' || a === 'tab') S.msub = false;
    if (a === 'navm') { S.msub = false; S.medit = null; S.sel = null; S.gpick = false; S.view = 'members'; window.scrollTo(0, 0); render(); return; }
    return _ua(a, id, v, b);
  };

  function navHtml() {
    var cur = S.view === 'members' || S.view === 'done' ? 'menu' : S.view;
    var items = [['cal', 'カレンダー', 'tab'], ['list', 'リスト', 'tab'], ['group', 'グループ', 'tab'], ['menu', 'メニュー', 'navm']];
    return '<nav class="bnav" aria-label="メイン">' + items.map(function (x) {
      var act = x[0] === 'menu' ? 'navm' : 'tab';
      return '<button data-u="' + act + '" data-v="' + x[0] + '"' + (cur === x[0] ? ' class="on" aria-current="page"' : '') + '>' + svg(NI[x[0]]) + '<span>' + x[1] + '</span></button>';
    }).join('') + '</nav>';
  }
  var _rd = render;
  render = function () {
    _rd();
    var app = document.getElementById('app');
    if (!app || !S.me) return;
    if (S.sheet || S.gsheet || S.sel) return;
    app.insertAdjacentHTML('beforeend', navHtml());
  };
  render();
})();

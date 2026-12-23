/* views.js : 案Bの画面（リスト・グループ・完了済み・メニュー）。skin.js の後に読み込む */
(function () {
  var st = document.createElement('style');
  st.textContent =
    '.sub{padding:0 20px 4px;color:#5B636B;font-size:13px}' +
    '.chp{display:flex;gap:8px;overflow-x:auto;padding:10px 16px 4px;-webkit-overflow-scrolling:touch;scrollbar-width:none}' +
    '.chp::-webkit-scrollbar{display:none}' +
    '.chp .pill{flex:none;white-space:nowrap;height:40px}' +
    '.csec{margin:12px 16px 0;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 1px 2px rgba(30,60,40,.08)}' +
    '.csec .ls{margin:0;border-radius:0;box-shadow:none}' +
    /* グループ名・見出しは、下にスクロールしても画面上部に残す（overflow:hiddenだとstickyが効かないため clip にする。カレンダー画面は対象外） */
    '#app:not(:has(.ccard)) .csec{overflow:visible;overflow:clip}#app:not(:has(.ccard)) .csec>.cst{position:sticky;top:0;z-index:5;background:#fff;border-radius:18px 18px 0 0}' +
    '.cst{display:flex;align-items:center;gap:8px;padding:14px 16px 8px;font-size:14px;font-weight:700}' +
    '.cst small{font-weight:400;color:#5B636B;font-size:13px}' +
    '.cst.red{color:#B42318}' +
    '.cst .sp{flex:1}' +
    '.cst button{border:0;background:transparent;color:#0F766E;font-size:13px;font-weight:700;min-height:36px;padding:0 4px;display:flex;align-items:center;gap:2px}' +
    '.cst .gi{width:36px;height:36px;color:#5B636B}' +
    '.cst .sq{width:11px;height:11px;border-radius:3px;display:inline-block;flex:none}' +
    '.cst .gt{display:flex;align-items:center;gap:8px;border:0;background:transparent;padding:0;font-size:15px;font-weight:700;color:#1F2328;min-height:44px;flex:1;text-align:left}' +
    '.csec .gadd{padding:8px 12px 10px}' +
    '.csec .gadd input{background:#EAEFE8;border:0;border-radius:22px;height:42px}' +
    '.csec .plus.sm{border-radius:50%;width:42px;height:42px}' +
    '.csec .gpaste{display:none}' +
    '.csec .sortr{padding:0 12px}' +
    '.av2{border:0;background:#E1F0ED;color:#0B4F4A;width:26px;height:26px;font-size:12px}' +
    '.cc{border-width:2px}' +
    '.fab{position:fixed;right:max(16px,calc(50% - 244px));bottom:calc(76px + env(safe-area-inset-bottom));width:56px;height:56px;border-radius:50%;border:0;background:#0F766E;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,.25);z-index:35;padding:0}' +
    '.prof{margin:12px 16px 0;background:#fff;border-radius:18px;padding:16px;display:flex;align-items:center;gap:14px;box-shadow:0 1px 2px rgba(30,60,40,.08)}' +
    '.prof .av3{width:52px;height:52px;font-size:22px;border:0;background:#E1F0ED;color:#0B4F4A}' +
    '.prof .pn{font-size:17px;font-weight:700}' +
    '.prof .pe{font-size:13px;color:#5B636B;word-break:break-all}' +
    '.mnu .cnt{color:#5B636B;font-size:14px}' +
    '#app{padding-bottom:calc(150px + env(safe-area-inset-bottom))}' +
    '.csec .fr{padding:0 12px 6px;gap:6px;flex-wrap:nowrap}.csec .fr span{white-space:nowrap;font-size:12px}.csec .fr .pill{height:36px;padding:0 10px;font-size:13px;flex:none}';
  document.head.appendChild(st);
  // skin.js が作った色の置き換えに、この CSS も加える
  if (window.__skinReg) window.__skinReg(st);

  var _vis = visible;
  visible = function (t) { return _vis(t) && (!S.gf || (S.view !== 'list' && S.view !== 'group') || (t.groups || []).indexOf(S.gf) >= 0); };

  barStyle = function () { return ''; };

  var _rw = rowU;
  rowU = function (t, o) {
    o = o || {};
    var h = _rw(t, o);
    if (o.showDone) return h;
    var gs = (t.groups || []).map(grp).filter(Boolean);
    if (!gs.length) return h;
    if (!t.done) h = h.replace('<span class="cc">', '<span class="cc" style="border-color:' + GC[gs[0].color] + '">');
    if (!o.gid) {
      var nm = esc(gs.map(function (g) { return g.name; }).join('・'));
      if (/<div class="rm( over)?">/.test(h)) h = h.replace(/<div class="rm( over)?">/, function (m) { return m + nm + ' ・ '; });
      else h = h.replace('</div>', '</div><div class="rm">' + nm + '</div>');
    }
    return h;
  };

  function mine() { return S.tasks.filter(function (t) { return !t.done && visible(t); }); }
  function WDJ(d) { return ['日', '月', '火', '水', '木', '金', '土'][d.getDay()] + '曜日'; }
  function chips() {
    var h = '<div class="chp"><button class="pill' + (S.filter === 'all' && !S.gf ? ' on' : '') + '" data-u="filter" data-v="all">すべて</button><button class="pill' + (S.filter === 'mine' && !S.gf ? ' on' : '') + '" data-u="filter" data-v="mine">自分</button>';
    S.groups.forEach(function (g) { h += '<button class="pill' + (S.gf === g.id ? ' on' : '') + '" data-u="gfilter" data-id="' + esc(g.id) + '">' + esc(g.name) + '</button>'; });
    return h + '</div>';
  }
  function csec(title, n, cls, body, head2) {
    return '<section class="csec"><div class="cst ' + (cls || '') + '">' + (head2 || (esc(title) + ' <small>' + n + '</small>')) + '</div>' + body + '</section>';
  }
  function fab() { return S.sel ? '' : '<button class="fab" data-u="newfull" aria-label="タスクを追加">' + ic('plus', 26, 2.5) + '</button>'; }

  listView = function () {
    var now = new Date(), today = startOfDay(now);
    var g = { over: [], today: [], week: [], later: [], none: [] };
    var items = mine();
    items.forEach(function (t) {
      var d = dueDate(t);
      if (!d) g.none.push(t);
      else if (d < now) g.over.push(t);
      else { var days = Math.floor((startOfDay(d) - today) / 86400000); if (days === 0) g.today.push(t); else if (days <= 6) g.week.push(t); else g.later.push(t); }
    });
    var names = [['over', '期限切れ', 'red'], ['today', '今日', ''], ['week', '今週', ''], ['later', 'それ以降', ''], ['none', '期限なし', '']];
    var h = headMain() + '<div class="sub">' + (now.getMonth() + 1) + '月' + now.getDate() + '日 ' + WDJ(now) + '・未完了 ' + items.length + '件</div>' + chips(), any = false;
    names.forEach(function (n) {
      var arr = g[n[0]]; if (!arr.length) return; any = true; arr.sort(byDue);
      h += csec(n[1], arr.length, n[2], (n[0] === 'none' ? sortRow() : '') + listU(arr, { hideToday: n[0] === 'today' }));
    });
    if (!any) h += '<div class="empty">タスクはありません。右下の＋から追加できます。</div>';
    h += '<div class="foot"><button class="lnk c" data-u="nav" data-v="done">完了済みを表示（' + doneCount() + '件）</button></div>' + fab();
    return h;
  };

  groupView = function () {
    var items = mine(), h = headMain() + '<div class="sub">' + S.groups.length + 'つのグループ・未完了 ' + items.length + '件</div>' + chips();
    S.groups.forEach(function (g) {
      if (S.gf && S.gf !== g.id) return;
      var arr = items.filter(function (t) { return (t.groups || []).indexOf(g.id) >= 0; });
      var col = !!S.gcol[g.id]; arr.sort(byDue);
      var head = '<button class="gt" data-u="gcol" data-id="' + esc(g.id) + '" aria-expanded="' + !col + '"><i class="sq" style="background:' + GC[g.color] + '"></i>' + esc(g.name) + ' <small class="cn">' + arr.length + '</small></button>' +
        '<button class="gi" data-u="gedit" data-id="' + esc(g.id) + '" aria-label="グループを編集">' + ic('pen', 18) + '</button><button class="gi" data-u="gcol" data-id="' + esc(g.id) + '" aria-label="開閉">' + ic(col ? 'down' : 'up', 20) + '</button>';
      var body = '';
      if (!col) body = (arr.length ? listU(arr, { gid: g.id }) : '') + (S.sel ? '' : gAddRow(g));
      h += csec('', 0, '', body, head);
    });
    var none = items.filter(function (t) { return !(t.groups || []).some(grp); });
    if (none.length && !S.gf) { none.sort(byDue); h += csec('グループなし', none.length, '', listU(none)); }
    h += '<div class="foot"><button class="dash" data-u="gnew">' + ic('plus', 20) + ' 新しいグループ</button></div>' + fab();
    return h;
  };

  doneView = function () {
    var now = new Date(), from = null;
    if (S.doneRange === 'week') { from = startOfDay(now); from.setDate(from.getDate() - 6); }
    if (S.doneRange === 'month') from = new Date(now.getFullYear(), now.getMonth(), 1);
    var arr = S.tasks.filter(function (t) { return t.done && visible(t) && (!from || (t.doneAt && new Date(t.doneAt) >= from)); });
    arr.sort(function (a, b) { return new Date(b.doneAt || 0) - new Date(a.doneAt || 0); });
    var h = '<div class="hd2"><button class="ci" data-u="nav" data-v="list" aria-label="戻る">' + ic('back') + '</button><h1>完了済み</h1><span class="cnt2">' + arr.length + '件</span></div>';
    h += '<div class="chp"><button class="pill' + (S.doneRange === 'all' ? ' on' : '') + '" data-u="range" data-v="all">すべて</button><button class="pill' + (S.doneRange === 'week' ? ' on' : '') + '" data-u="range" data-v="week">今週</button><button class="pill' + (S.doneRange === 'month' ? ' on' : '') + '" data-u="range" data-v="month">今月</button></div>';
    if (!arr.length) h += '<div class="empty">完了したタスクはありません。</div>';
    var last = null, buf = [], lab = '';
    function flush() { if (buf.length) h += csec(lab, buf.length, '', listU(buf, { showDone: true })); buf = []; }
    arr.forEach(function (t) {
      var d = t.doneAt ? new Date(t.doneAt) : null, k = d ? ymd(d) : '';
      if (k !== last) { flush(); lab = k === ymd(now) ? '今日' : d ? fmtMDW(d) : ''; last = k; }
      buf.push(t);
    });
    flush();
    h += '<div class="hint">チェックをタップすると、未完了に戻せます。繰り返しのタスクは、完了するたびにここへ記録され、次回分が自動で作られます。</div>';
    return h;
  };

  var _mv = membersView;
  membersView = function () {
    var h = _mv();
    if (S.msub) return h;
    var me = member(S.me.id) || S.me;
    var prof = '<div class="prof"><span class="av3">' + esc(selfInitial(S.me.id)) + '</span><div style="flex:1;min-width:0"><div class="pn">' + esc(me.name || '') + '</div><div class="pe">' + esc((S.me.role === 'admin' ? '管理者' : '編集できる') + (me.email ? ' ・ ' + me.email : '')) + '</div></div></div>';
    h = h.replace('<div class="mnu">', prof + '<div class="mnu">');
    h = h.replace('<span class="s">完了済みのタスク</span>', '<span class="s">完了済みのタスク</span><span class="cnt">' + doneCount() + '件</span>');
    h = h.replace('<span class="s">家族と共有</span>', '<span class="s">家族と共有</span><span class="cnt">' + S.members.length + '人</span>');
    return h;
  };

  var _ua = uact;
  uact = function (a, id, v, b) {
    if (a === 'gfilter') { S.gf = S.gf === id ? null : id; S.filter = S.filter || 'all'; render(); return; }
    if (a === 'filter') S.gf = null;
    if (a === 'nav' || a === 'navm') S.gf = null;
    return _ua(a, id, v, b);
  };
  var _rd = render;
  render = function () {
    _rd();
    var app = document.getElementById('app');
    if (app && S.me && S.view === 'cal' && !S.sheet && !S.gsheet && !S.sel && !app.querySelector('.fab')) app.insertAdjacentHTML('beforeend', fab());
  };
  render();
})();

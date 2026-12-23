/* gcols.js : グループ表示を「グループごとの縦の列（列の中はタスクが縦並び）＋ 横スクロール」にする。views.js の後に読み込む */
(function () {
  var st = document.createElement('style');
  st.textContent =
    /* 列を横に並べる入れ物。スマホは1列がほぼ画面幅（右に次の列が少し見える）、広い画面は幅340pxの列が並ぶ */
    '.gcols{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;-webkit-overflow-scrolling:touch;padding:12px 16px 0;scrollbar-width:thin;align-items:flex-start}' +
    '.gcols .gcol{flex:0 0 calc(100vw - 56px);width:calc(100vw - 56px);min-width:0;max-width:420px;margin:0;scroll-snap-align:start;display:flex;flex-direction:column;max-height:calc(100dvh - 300px);min-height:200px}' +
    '@media(min-width:700px){.gcols .gcol{flex-basis:340px;width:340px}}' +
    /* 見出しは列の上に固定し、タスクだけが列の中でスクロールする */
    '#app .gcols .gcol>.cst{position:static;flex:none}' +
    '.gcols .gbody{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;flex:1 1 auto;min-height:0}' +
    '.gcols .gcol{overflow:hidden}';
  document.head.appendChild(st);
  if (window.__skinReg) window.__skinReg(st);

  /* views.js 内の関数は外から呼べないので、フィルターのボタン行をここで同じ内容で作る */
  function chips() {
    var h = '<div class="chp"><button class="pill' + (S.filter === 'all' && !S.gf ? ' on' : '') + '" data-u="filter" data-v="all">すべて</button><button class="pill' + (S.filter === 'mine' && !S.gf ? ' on' : '') + '" data-u="filter" data-v="mine">自分</button>';
    S.groups.forEach(function (g) { h += '<button class="pill' + (S.gf === g.id ? ' on' : '') + '" data-u="gfilter" data-id="' + esc(g.id) + '">' + esc(g.name) + '</button>'; });
    return h + '</div>';
  }

  function fab() { return S.sel ? '' : '<button class="fab" data-u="newfull" aria-label="タスクを追加">' + ic('plus', 26, 2.5) + '</button>'; }

  function col(g, head, body) {
    return '<section class="csec gcol" data-gid="' + esc(g) + '"><div class="cst">' + head + '</div><div class="gbody">' + body + '</div></section>';
  }

  groupView = function () {
    var items = S.tasks.filter(function (t) { return !t.done && visible(t); });
    var h = headMain() + '<div class="sub">' + S.groups.length + 'つのグループ・未完了 ' + items.length + '件</div>' + chips() + '<div class="gcols">';
    S.groups.forEach(function (g) {
      if (S.gf && S.gf !== g.id) return;
      var arr = items.filter(function (t) { return (t.groups || []).indexOf(g.id) >= 0; });
      var c = !!S.gcol[g.id]; arr.sort(byDue);
      var head = '<button class="gt" data-u="gcol" data-id="' + esc(g.id) + '" aria-expanded="' + !c + '"><i class="sq" style="background:' + GC[g.color] + '"></i>' + esc(g.name) + ' <small class="cn">' + arr.length + '</small></button>' +
        '<button class="gi" data-u="gedit" data-id="' + esc(g.id) + '" aria-label="グループを編集">' + ic('pen', 18) + '</button><button class="gi" data-u="gcol" data-id="' + esc(g.id) + '" aria-label="開閉">' + ic(c ? 'down' : 'up', 20) + '</button>';
      var body = '';
      if (!c) body = (arr.length ? listU(arr, { gid: g.id }) : '') + (S.sel ? '' : gAddRow(g));
      h += col(g.id, head, body);
    });
    var none = items.filter(function (t) { return !(t.groups || []).some(grp); });
    if (none.length && !S.gf) { none.sort(byDue); h += col('', '<span class="gt">グループなし <small class="cn">' + none.length + '</small></span>', listU(none)); }
    h += '</div><div class="foot"><button class="dash" data-u="gnew">' + ic('plus', 20) + ' 新しいグループ</button></div>' + fab();
    return h;
  };

  /* リスト画面も同じ形にする。views.js が作った「期限切れ・今日・今週…」の各まとまりを、横に並ぶ列へ組み替える */
  var _lv = listView;
  listView = function () {
    var html = _lv(), n = 0;
    var a = html.indexOf('<section class="csec">'), z = html.lastIndexOf('</section>');
    if (a < 0 || z < 0) return html;
    z += '</section>'.length;
    var mid = html.slice(a, z)
      .replace(/<section class="csec">(<div class="cst[^"]*">.*?<\/div>)/g, function (m, head) { return '<section class="csec gcol" data-gid="L' + (n++) + '">' + head + '<div class="gbody">'; })
      .replace(/<\/section>/g, '</div></section>');
    return html.slice(0, a) + '<div class="gcols">' + mid + '</div>' + html.slice(z);
  };

  /* 再描画（チェックなど）のたびに画面が作り直されるので、横スクロール位置と各列の縦スクロール位置を覚えて戻す */
  var _r = render;
  render = function () {
    var gc = document.querySelector('.gcols'), keep = null;
    if (gc) {
      keep = { x: gc.scrollLeft, y: {} };
      gc.querySelectorAll('.gcol').forEach(function (s) { var b = s.querySelector('.gbody'); if (b) keep.y[s.dataset.gid] = b.scrollTop; });
    }
    var r = _r.apply(this, arguments);
    var g2 = document.querySelector('.gcols');
    if (keep && g2) {
      g2.style.scrollSnapType = 'none';
      g2.scrollLeft = keep.x;
      g2.querySelectorAll('.gcol').forEach(function (s) { var b = s.querySelector('.gbody'); if (b && keep.y[s.dataset.gid] != null) b.scrollTop = keep.y[s.dataset.gid]; });
      g2.style.scrollSnapType = '';
    }
    return r;
  };
})();

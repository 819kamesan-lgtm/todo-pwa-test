/* views2.js : 案Bのタスク追加・詳細画面。views.js の後に読み込む */
(function () {
  var st = document.createElement('style');
  st.textContent =
    '.ph .tbtn{min-width:84px;height:44px;border:0;background:transparent;font-size:16px;color:#1F2328;padding:0 12px;text-align:left}' +
    '.ph .tbtn.g{color:#0F766E;font-weight:700;text-align:right}' +
    '.ph .tsp{min-width:84px;display:block}' +
    '.tcard{margin:8px 16px 0;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 1px 2px rgba(30,60,40,.08)}' +
    '.tcard .ti{width:100%;margin:0;border:0;border-radius:0;background:transparent;padding:0 20px;font-weight:500;height:58px}' +
    '.tcard .ta{display:block;border:0;border-top:1px solid #EAEFE8;border-radius:0;background:transparent;padding:12px 20px;min-height:84px;resize:none}' +
    '.rowc{margin:12px 16px 0;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 1px 2px rgba(30,60,40,.08)}' +
    '.rowc .sr2{border-top:1px solid #EAEFE8;min-height:56px;gap:12px;padding:0 16px}' +
    '.rowc .sr2:first-child{border-top:0}' +
    '.rowc .ri{display:flex;color:#5B636B}' +
    '.rowc .sr2 .v{font-weight:500;color:#5B636B}' +
    '.rowc .sr2 .v.on{color:#0F766E;font-weight:700}' +
    '.rowc .sw3{padding:0}' +
    '.gcard{margin:12px 16px 0;background:#fff;border-radius:18px;padding:14px 16px;box-shadow:0 1px 2px rgba(30,60,40,.08)}' +
    '.delb{display:block;width:calc(100% - 32px);margin:16px 16px 0;height:48px;border:0;border-radius:14px;background:#FBEDEA;color:#B42318;font-size:15px;font-weight:700}' +
    '.pg .card.pad{margin:12px 16px 0;border-radius:18px;border:0}';
  document.head.appendChild(st);
  if (window.__skinReg) window.__skinReg(st);

  function svg(p) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var RI = {
    due: '<rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    rep: '<path d="M4 11V9a3 3 0 013-3h11M15 3l3 3-3 3M20 13v2a3 3 0 01-3 3H6M9 21l-3-3 3-3"/>',
    who: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.7 3.5-5.5 7-5.5s6.2 1.8 7 5.5"/>',
    bell: '<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15zM10 21h4"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    to: '<path d="M4 6h16v12H4zM4 7l8 6 8-6"/>'
  };
  function rowI(ico, label, value, act, v, extra, on) {
    return '<div class="sr2"><span class="ri">' + svg(RI[ico]) + '</span><span class="k">' + label + '</span><span class="v' + (on ? ' on' : '') + '">' + value + '</span>' + ic('chev', 18) +
      (act ? '<button class="ov" data-u="' + act + '"' + (v ? ' data-v="' + v + '"' : '') + ' aria-label="' + label + '"></button>' : '') + (extra || '') + '</div>';
  }

  taskPage = function () {
    var s = S.sheet, t = s.t, isNew = s.isNew;
    var body = '<div class="tcard"><input id="f-title" class="ti" type="text" value="' + esc(t.title) + '" placeholder="タスク名" aria-label="タスク名">' +
      '<textarea id="f-memo" class="ta" rows="3" maxlength="2000" placeholder="メモ（任意）" aria-label="メモ">\n' + esc(t.memo || '') + '</textarea></div>';
    var mem = S.members.map(function (m) { return '<option value="' + esc(m.id) + '"' + (m.id === (t.assignee || S.me.id) ? ' selected' : '') + '>' + esc(m.id === S.me.id ? '自分' : m.name) + '</option>'; }).join('');
    var asg = member(t.assignee || S.me.id), hasN = t.notify && t.notify.length;
    body += '<div class="rowc">' +
      rowI('due', '期限', dueLabel(t), 'subp', 'due', '', !!t.due) +
      rowI('rep', '繰り返し', t.repeat ? esc(repText(t.repeat)) : 'しない', 'subp', 'repeat', '', !!t.repeat) +
      rowI('who', '担当', esc((t.assignee || S.me.id) === S.me.id ? '自分' : (asg ? asg.name : '')), '', '', '<select class="ovs" data-uchg="assignee" aria-label="担当者"' + (t.private ? ' disabled' : '') + '>' + mem + '</select>') +
      rowI('bell', '通知（メール）', hasN ? esc(notifyLabels(t)) : 'なし', 'subp', 'notify', '', !!hasN) +
      (hasN ? rowI('to', '通知の宛先', t.notifyTo === 'all' ? '全員' : '担当者', '', '', '<select class="ovs" data-uchg="nto" aria-label="通知の宛先"><option value="assignee"' + (t.notifyTo !== 'all' ? ' selected' : '') + '>担当者</option><option value="all"' + (t.notifyTo === 'all' ? ' selected' : '') + '>全員</option></select>') : '') +
      '<div class="sr2"><span class="ri">' + svg(RI.lock) + '</span><span class="sw3" style="flex:1;font-size:16px"><span>自分だけに表示</span>' + toggleSw(!!t.private, 'ptog') + '</span></div>' +
      '</div>';
    body += '<div class="gcard"><div class="ch"><b>グループ</b><span class="cn3">複数選べます</span></div><div class="chs">' + S.groups.map(function (g) {
      var on = (t.groups || []).indexOf(g.id) >= 0;
      return '<button class="gch' + (on ? ' on' : '') + '" data-u="gt" data-id="' + esc(g.id) + '" aria-pressed="' + on + '">' + (on ? ic('check', 16, 2.5) : '') + '<i class="dot" style="background:' + GC[g.color] + '"></i>' + esc(g.name) + '</button>';
    }).join('') + '<button class="gch dashc" data-u="gnewt">' + ic('plus', 16, 2.5) + ' 新しいグループ</button></div></div>';
    var subs = t.subtasks || [];
    if (!isNew) {
      var sd = subs.filter(function (x) { return x.done; }).length;
      body += '<div class="card pad"><div class="ch"><b>サブタスク</b><span class="cn3">' + (subs.length ? sd + ' / ' + subs.length + ' 完了' : '') + '</span></div>';
      if (subs.length) body += '<div class="bar"><i style="width:' + Math.round(sd * 100 / subs.length) + '%"></i></div>';
      subs.forEach(function (x, i) {
        body += '<div class="se"><button class="sc" data-u="dsub" data-v="' + i + '" aria-label="完了を切り替え">' + (x.done ? '<span class="cs on">' + ic('check', 12, 3.5) + '</span>' : '<span class="cs"></span>') + '</button>' +
          '<input id="sub-' + i + '" type="text" value="' + esc(x.title) + '"><button class="si" data-u="promote" data-v="' + i + '" aria-label="独立したタスクに格上げ">↑</button><button class="si" data-u="delsub" data-v="' + i + '" aria-label="削除">' + ic('close', 18) + '</button></div>';
      });
      body += '<div class="sadd"><input id="f-newsub" type="text" placeholder="サブタスクを追加" value="' + esc(s.newsub || '') + '" enterkeyhint="done"><button class="plus sm" data-u="addsub" aria-label="追加">' + ic('plus', 22, 2.5) + '</button></div>' +
        '<div class="hint ni">すべて完了すると、このタスクも自動で完了します。↑で独立したタスクにできます。</div></div>';
      body += '<button class="delb" data-u="del">このタスクを削除</button>';
    } else {
      body += '<div class="hint">サブタスクは、追加したあとの詳細画面から入れられます。</div>';
    }
    var left = '<button class="tbtn" data-u="cancel">キャンセル</button>';
    var right = isNew ? '<span class="tsp"></span>' : '<button class="tbtn g" data-u="save">保存</button>';
    var foot = isNew ? '<button class="btn" data-u="save">追加する</button>' : '';
    return pg(isNew ? '新しいタスク' : 'タスクの詳細', left, right, body, foot);
  };

  var _ua = uact;
  uact = function (a, id, v, b) {
    if (a === 'ptog' && S.sheet && S.sheet.type === 'task') { usync(); var t = S.sheet.t; t.private = !t.private; if (t.private) t.assignee = S.me.id; render(); return; }
    return _ua(a, id, v, b);
  };
})();

(function(){var st=document.createElement('style');st.textContent='*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html{-webkit-text-size-adjust:100%}body{margin:0;background:#F7F6F2;color:#1F2328;font-family:"Noto Sans JP","Hiragino Sans","Hiragino Kaku Gothic ProN",system-ui,sans-serif;line-height:1.5}#app{max-width:520px;margin:0 auto;min-height:100vh;padding-bottom:40px}button{font-family:inherit;cursor:pointer;color:inherit}input,select{font-family:inherit}h1{margin:0}.hd{display:flex;align-items:center;justify-content:space-between;padding:16px 8px 4px 20px}.hd h1{font-size:28px;line-height:1.3;font-weight:700}.hi{display:flex}.hi button,.ci{width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:#5B636B;border:0;background:transparent;padding:0}.sg3{margin:4px 16px 0;padding:3px;border-radius:12px;background:#E8E6DE;display:flex;gap:3px}.sg3 button{flex:1;height:44px;border-radius:10px;border:0;background:transparent;color:#4A525A;font-weight:500;font-size:14px}.sg3 button.on{background:#fff;color:#1F2328;font-weight:700}.addw{padding:8px 16px 0}.addr{display:flex;gap:8px;align-items:center}.addr input{flex:1;min-width:0;height:52px;border:1px solid #CFCCC2;border-radius:12px;padding:0 16px;font-size:17px;background:#fff;color:#1F2328}.plus{width:52px;height:52px;flex:none;border:0;border-radius:12px;background:#0F766E;color:#fff;display:flex;align-items:center;justify-content:center;padding:0}.plus.sm{width:44px;height:44px}.lnk{display:flex;align-items:center;min-height:40px;font-size:14px;font-weight:500;color:#0F766E;background:none;border:0;padding:0;text-align:left}.lnk.c{justify-content:center;min-height:44px}.lnk.red{color:#B42318;width:100%;margin-top:6px}.fr{padding:0 16px;display:flex;align-items:center;gap:8px;min-height:48px}.fr span{font-size:13px;color:#5B636B}.pill{height:44px;padding:0 16px;border-radius:22px;font-size:14px;border:1px solid #CFCCC2;background:#fff;color:#1F2328}.pill.on{border-color:#0F766E;background:#0F766E;color:#fff;font-weight:700}.sc2{padding:16px 16px 6px;font-size:13px;font-weight:700;color:#5B636B}.sc2.red{color:#B42318}.sc2.b{color:#1F2328;font-size:14px;padding-top:8px}.ls{background:#fff;border-top:1px solid #E4E2DA;border-bottom:1px solid #E4E2DA}.tk{border-bottom:1px solid #EFEDE6}.tk:last-child{border-bottom:0}.r{display:flex;align-items:center;gap:4px;padding:0 8px 0 4px;min-height:62px;background:#fff}.rc{width:44px;height:44px;flex:none;border:0;background:transparent;padding:0;display:flex;align-items:center;justify-content:center}.cc{width:24px;height:24px;border-radius:50%;border:2px solid #8A929A;display:flex;align-items:center;justify-content:center;color:#fff}.cc.on{background:#0F766E;border-color:#0F766E}.rb{flex:1;min-width:0;padding:10px 0;border:0;background:transparent;text-align:left;display:block}.rt{font-size:17px;line-height:1.4;color:#1F2328;word-break:break-word}.rm{font-size:13px;line-height:1.4;color:#5B636B}.rm.over{color:#B42318}.ra{display:flex;align-items:center;gap:6px;flex:none;padding:0 4px 0 2px}.av2,.av3{border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;flex:none;border:1.5px solid #5B636B;color:#3E454C}.av2{width:28px;height:28px;font-size:13px}.av3{width:36px;height:36px;font-size:15px}.lk{color:#5B636B;display:flex}.undo{border:0;background:transparent;color:#0F766E;font-weight:700;font-size:14px;min-height:44px;padding:0 8px}.sr{display:flex;align-items:center;gap:4px;padding:0 8px 0 40px;min-height:44px;border-top:1px solid #EFEDE6}.sc{width:44px;height:44px;flex:none;border:0;background:transparent;padding:0;display:flex;align-items:center;justify-content:center}.cs{width:20px;height:20px;border-radius:50%;border:2px solid #8A929A;display:flex;align-items:center;justify-content:center;color:#fff}.cs.on{background:#0F766E;border-color:#0F766E}.st{flex:1;font-size:15px;line-height:1.4}.st.dn{color:#5B636B}.foot{display:flex;justify-content:center;padding:12px 16px}.foot.l{display:block}.dash{width:100%;min-height:48px;border:1px dashed #8A929A;border-radius:12px;background:transparent;font-size:15px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:8px;color:#1F2328}.empty{padding:32px 16px;text-align:center;color:#5B636B;font-size:14px}.gh{display:flex;align-items:center;padding:12px 8px 6px 16px}.ghb{flex:1;display:flex;align-items:center;gap:8px;min-height:44px;border:0;background:transparent;padding:0;text-align:left;font-size:15px}.dot{width:10px;height:10px;border-radius:50%;display:inline-block;flex:none}.cn{color:#5B636B;font-size:14px}.gi{width:44px;height:44px;border:0;background:transparent;color:#5B636B;display:flex;align-items:center;justify-content:center;padding:0}.cn2{display:flex;align-items:center;gap:0;padding:8px 8px 0 12px}.cn2 b{font-size:17px;margin:0 4px}.sp{flex:1}.mw{display:flex;padding:3px;border-radius:12px;background:#E8E6DE;gap:3px}.mw button{width:44px;height:38px;border:0;border-radius:10px;background:transparent;font-size:14px;font-weight:500}.mw button.on{background:#fff;font-weight:700}.cg{display:grid;grid-template-columns:repeat(7,1fr);padding:4px 8px 0}.cwd{text-align:center;font-size:12px;color:#5B636B;padding:4px 0}.cwd.su{color:#B42318}.cwd.sat{color:#1D5FBF}.cdy{border:0;background:transparent;min-height:52px;padding:2px 0;display:flex;flex-direction:column;align-items:center}.dnum{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px}.cdy.dim .dnum{color:#8A929A}.dnum.td{border:1.5px solid #0F766E;color:#0F766E;font-weight:700}.dnum.sel{background:#0F766E;color:#fff;font-weight:700}.dts{display:flex;gap:3px;height:6px;margin-top:2px}.dts i{width:5px;height:5px;border-radius:50%;display:block}.lg{display:flex;gap:14px;padding:12px 16px 4px;font-size:12px;color:#5B636B;flex-wrap:wrap}.lg span{display:flex;align-items:center;gap:6px}.nthg{padding:16px;color:#5B636B;font-size:14px}.nt{padding:12px 20px;font-size:13px;color:#5B636B}.wd{display:flex;justify-content:space-between;padding:16px 16px 6px;font-size:13px;font-weight:700;color:#5B636B}.wd.td{color:#0F766E}.wc{font-weight:400}.hd2{display:flex;align-items:center;padding:16px 16px 4px 8px}.hd2 h1{font-size:22px;font-weight:700;flex:1;margin-left:4px}.cnt2{font-size:14px;color:#5B636B}.info{margin:16px;padding:14px 16px;border-radius:12px;background:#E1F0ED;color:#0B4F4A;font-size:14px;line-height:1.7}.info.warn{background:#FBEDEA;color:#8A1F14}.card{margin:12px 16px 0;background:#fff;border:1px solid #E4E2DA;border-radius:12px}.card.pad{padding:14px 16px}.card.nm{overflow:hidden}.mr{display:flex;align-items:center;gap:12px;padding:10px 16px;border-top:1px solid #E4E2DA}.mr:first-child{border-top:0}.mi{flex:1;min-width:0}.mn{font-size:16px}.me{font-size:13px;color:#5B636B;word-break:break-all}.mrole{font-size:13px;color:#5B636B}.rm2.tl{color:#0F766E}.rm2{border:0;background:transparent;color:#B42318;font-size:13px;min-height:44px}.lb{display:block;font-size:13px;font-weight:700;margin:12px 0 6px;color:#1F2328}.lb.b{margin:12px 16px 6px;font-size:14px}.in{width:100%;height:48px;border:1px solid #CFCCC2;border-radius:12px;padding:0 14px;font-size:16px;background:#fff;color:#1F2328}.in.big{margin:0 16px;width:calc(100% - 32px);height:52px;font-size:17px}.btn{width:100%;height:52px;border-radius:12px;border:0;background:#0F766E;color:#fff;font-size:16px;font-weight:700}.btn.ghost{background:#fff;color:#0F766E;border:1.5px solid #0F766E}.pg{position:fixed;inset:0;background:#F7F6F2;z-index:50;display:flex;flex-direction:column;max-width:520px;margin:0 auto}.ph{display:flex;align-items:center;padding:12px 8px 4px}.pt{flex:1;text-align:center;font-size:16px;font-weight:700}.sp44{width:44px;height:44px;display:block}.done2{border:0;background:transparent;color:#0F766E;font-weight:700;font-size:16px;min-width:44px;min-height:44px;padding:0 8px}.pb{flex:1;overflow-y:auto;padding-bottom:24px;-webkit-overflow-scrolling:touch}.pf{padding:12px 16px calc(16px + env(safe-area-inset-bottom));background:#F7F6F2}.ti{display:block;width:calc(100% - 32px);margin:8px 16px 0;height:56px;border:1.5px solid #0F766E;border-radius:12px;padding:0 14px;font-size:18px;font-weight:700;background:#fff;color:#1F2328}.hint{padding:8px 20px;font-size:13px;color:#5B636B;line-height:1.6}.hint.ni{padding:8px 0 0}.ch{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:15px}.cn3{font-size:13px;color:#5B636B}.bar{height:6px;border-radius:3px;background:#E8E6DE;margin-bottom:8px;overflow:hidden}.bar i{display:block;height:100%;background:#0F766E}.se{display:flex;align-items:center;gap:2px;border-top:1px solid #EFEDE6;min-height:48px}.se input{flex:1;min-width:0;border:0;background:transparent;font-size:16px;height:44px;color:#1F2328}.si{width:40px;height:44px;border:0;background:transparent;color:#5B636B;font-size:18px;display:flex;align-items:center;justify-content:center;padding:0}.sadd{display:flex;gap:8px;align-items:center;margin-top:8px}.sadd input{flex:1;min-width:0;height:44px;border:1px solid #CFCCC2;border-radius:12px;padding:0 14px;font-size:16px;background:#fff}.chs{display:flex;flex-wrap:wrap;gap:8px}.chs.sub,.wds.sub{margin:8px 0 8px 32px}.gch{display:inline-flex;align-items:center;gap:6px;height:44px;padding:0 14px;border-radius:22px;border:1px solid #CFCCC2;background:#fff;font-size:14px}.gch.on{background:#E1F0ED;border-color:#0F766E;font-weight:700;color:#0B4F4A}.gch.dashc{border-style:dashed;border-color:#8A929A;background:transparent}.sr2{position:relative;display:flex;align-items:center;gap:6px;min-height:56px;padding:0 14px 0 16px;border-top:1px solid #E4E2DA;color:#5B636B}.sr2:first-child{border-top:0}.sr2 .k{flex:1;color:#1F2328;font-size:16px}.sr2 .v{color:#0F766E;font-weight:700;font-size:15px;text-align:right}.ov,.ovs{position:absolute;inset:0;width:100%;height:100%;opacity:0;border:0;font-size:16px}.units{display:flex;gap:8px;padding:8px 16px 4px;justify-content:space-between}.units .pill{padding:0;flex:1}.step{display:flex;align-items:center;gap:12px;font-size:16px}.step button{width:44px;height:44px;border:1px solid #CFCCC2;border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center;padding:0}.step .n{font-size:22px;font-weight:700;min-width:32px;text-align:center}.wds{display:flex;gap:4px;justify-content:space-between}.wb{width:44px;height:44px;border-radius:50%;border:1px solid #CFCCC2;background:#fff;font-size:15px;padding:0}.wb.sq{width:40px;border-radius:8px}.wb.on{background:#0F766E;border-color:#0F766E;color:#fff;font-weight:700}.wb:disabled{opacity:.5}.dis{opacity:.55}.rad{display:flex;align-items:center;gap:12px;min-height:48px;border:0;background:transparent;width:100%;text-align:left;font-size:16px;padding:0}.rad i{width:22px;height:22px;border-radius:50%;border:2px solid #8A929A;display:block;flex:none}.rad.on i{border-color:#0F766E;background:radial-gradient(#0F766E 0 45%,transparent 50%)}.rad.on span{font-weight:700}.sw3{display:flex;align-items:center;justify-content:space-between;font-size:16px}.sw2{width:56px;height:32px;border-radius:16px;border:0;background:#8A929A;position:relative;padding:0}.sw2 i{position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:left .15s}.sw2.on{background:#0F766E}.sw2.on i{left:27px}.sg2{display:flex;padding:3px;border-radius:12px;background:#E8E6DE;gap:3px}.sg2 button{flex:1;height:44px;border:0;border-radius:10px;background:transparent;font-weight:700;color:#4A525A}.sg2 button.on{background:#fff;color:#1F2328}.cust{display:flex;gap:8px;margin-top:12px;align-items:center}.cust input,.cust select{height:44px;border:1px solid #CFCCC2;border-radius:10px;padding:0 10px;font-size:16px;background:#fff;min-width:0}.cust input{flex:1}.meta2{color:#5B636B;font-size:14px}.swg{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;padding:0 16px}.swg button{aspect-ratio:1;border-radius:12px;border:0;color:#fff;display:flex;align-items:center;justify-content:center;padding:0}.swg button.on{box-shadow:0 0 0 2px #fff,0 0 0 4px #1F2328}.ls.pv{margin:0 16px;border:1px solid #E4E2DA;border-radius:12px;overflow:hidden}.tok2{margin:12px 16px;padding:18px;border:1px dashed #0F766E;border-radius:12px;background:#fff;font-family:ui-monospace,Menlo,monospace;font-size:18px;word-break:break-all;user-select:all}.login2{padding:80px 24px 24px;max-width:420px;margin:0 auto}.login2 h1{font-size:32px;margin-bottom:8px}.login2 p{color:#5B636B;margin:0 0 16px}.login2 .in{margin-bottom:12px}.login2 .err{color:#B42318}.toast{position:fixed;left:50%;bottom:32px;transform:translateX(-50%);background:#1F2328;color:#fff;padding:12px 18px;border-radius:12px;font-size:14px;z-index:100;max-width:90%}';document.head.appendChild(st);})();
/* ui.js : 画面案どおりの表示（app.js の後に読み込み、表示まわりを上書きする） */
var IC = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 010 6.8M18 14.8c2 .6 3.2 2.3 3.5 5.2"/>',
  done: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  chev: '<path d="M9 5l7 7-7 7"/>',
  down: '<path d="M5 9l7 7 7-7"/>',
  up: '<path d="M5 15l7-7 7 7"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16l-1 4z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  prev: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>'
};
function ic(n, s, w) { return '<svg width="' + (s || 24) + '" height="' + (s || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + '</svg>'; }
function pdate(k) { return new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10)); }
function fmtMD(d) { return (d.getMonth() + 1) + '月' + d.getDate() + '日'; }
function fmtMDW(d) { return fmtMD(d) + '(' + WD[d.getDay()] + ')'; }
function hm(s) { return parseInt(s.slice(0, 2), 10) + ':' + s.slice(3, 5); }
S.gcol = S.gcol || {};
S.gsheet = null; S.sub = null; S.memForm = false; S.medit = null; S.meIcon = ''; S.meEmail = '';

function repText(r) {
  if (!r) return '';
  var n = r.interval || 1, s = '';
  if (r.unit === 'day') s = n === 1 ? '毎日' : n + '日ごと';
  else if (r.unit === 'week') {
    var w = (r.weekdays || []).slice().sort(function (a, b) { return ((a + 6) % 7) - ((b + 6) % 7); }).map(function (x) { return WD[x]; }).join('・');
    s = (n === 1 ? '毎週' : n + '週間ごと') + (w ? '(' + w + ')' : '');
  } else if (r.unit === 'month') {
    if (r.monthMode === 'last') s = (n === 1 ? '毎月' : n + 'か月ごと') + '末';
    else if (r.monthMode === 'nth') s = (n === 1 ? '毎月' : n + 'か月ごと') + (r.nth === -1 ? '最終' : '第' + r.nth) + WD[r.weekday] + '曜日';
    else s = n === 1 ? '毎月' + r.monthDay + '日' : n + 'か月ごと';
  } else s = n === 1 ? '毎年' : n + '年ごと';
  return s + (r.fromCompletion ? '（完了日から）' : '');
}

function barStyle(t) {
  var cs = (t.groups || []).map(grp).filter(Boolean).map(function (g) { return GC[g.color]; });
  if (!cs.length) return '';
  if (cs.length === 1) return 'background:linear-gradient(' + cs[0] + ',' + cs[0] + ') left/4px 100% no-repeat,#fff';
  var st = cs.map(function (c, i) { return c + ' ' + (i * 100 / cs.length) + '% ' + ((i + 1) * 100 / cs.length) + '%'; }).join(',');
  return 'background:linear-gradient(to bottom,' + st + ') left/4px 100% no-repeat,#fff';
}
function selfInitial(id) { var m = member(id); if (m && m.icon) return m.icon; return id === S.me.id ? '自' : initial(id); }
function dueText(t, hideToday) {
  if (!t.due) return '';
  var k = t.due.slice(0, 10), tm = t.due.length > 10 ? hm(t.due.slice(11, 16)) : '';
  if (k === ymd(new Date())) return hideToday ? tm : '今日' + (tm ? ' ' + tm : '');
  return fmtMD(pdate(k)) + (tm ? ' ' + tm : '');
}

function rowU(t, o) {
  o = o || {};
  var over = !t.done && t.due && dueDate(t) < new Date();
  var parts = [];
  if (o.showDone) {
    var x = t.doneAt ? new Date(t.doneAt) : null;
    if (x) parts.push('完了 ' + (ymd(x) === ymd(new Date()) ? '' : (x.getMonth() + 1) + '/' + x.getDate() + ' ') + x.getHours() + ':' + pad(x.getMinutes()));
    var orig = t.repeatOf ? findTask(t.repeatOf) : null;
    if (orig && orig.repeat) parts.push(repText(orig.repeat));
  } else {
    var dt = dueText(t, o.hideToday); if (dt) parts.push(dt);
    if (t.repeat) parts.push(repText(t.repeat));
    var subs = t.subtasks || [];
    if (subs.length) parts.push('サブタスク ' + subs.filter(function (s) { return s.done; }).length + '/' + subs.length);
    if (t.notify && t.notify.length) parts.push('通知' + t.notify.length + '件');
    if (t.memo) parts.push('メモあり');
    if (o.gid) {
      var others = (t.groups || []).filter(function (id) { return id !== o.gid; }).map(grp).filter(Boolean).map(function (g) { return g.name; });
      if (others.length) parts.push('他のグループ: ' + others.join('・'));
    }
  }
  var meta = parts.length ? '<div class="rm' + (over ? ' over' : '') + '">' + esc(parts.join(' ・ ')) + '</div>' : '';
  var chk = t.done ? '<span class="cc on">' + ic('check', 14, 3.5) + '</span>' : '<span class="cc"></span>';
  var right = o.showDone ? '<button class="undo" data-u="done" data-id="' + esc(t.id) + '">元に戻す</button>' :
    '<span class="ra">' + (t.private ? '<span class="lk" aria-label="自分だけ">' + ic('lock', 16) + '</span>' : '') + (t.assignee ? '<span class="av2">' + esc(selfInitial(t.assignee)) + '</span>' : '') + '</span>';
  var h = '<div class="tk"><div class="r" style="' + (o.showDone ? '' : barStyle(t)) + '"><button class="rc" data-u="done" data-id="' + esc(t.id) + '" aria-label="' + (t.done ? '未完了に戻す' : '完了にする') + '">' + chk + '</button>' +
    (o.showDone ? '<div class="rb">' : '<button class="rb" data-u="open" data-id="' + esc(t.id) + '">') + '<div class="rt">' + esc(t.title) + '</div>' + meta + (o.showDone ? '</div>' : '</button>') + right + '</div>';
  if (!o.showDone && !t.done) (t.subtasks || []).forEach(function (s) {
    h += '<div class="sr"><button class="sc" data-u="sub" data-id="' + esc(t.id) + '" data-sid="' + esc(s.id) + '" aria-label="サブタスクを' + (s.done ? '未完了に戻す' : '完了にする') + '">' +
      (s.done ? '<span class="cs on">' + ic('check', 12, 3.5) + '</span>' : '<span class="cs"></span>') + '</button><div class="st' + (s.done ? ' dn' : '') + '">' + esc(s.title) + '</div></div>';
  });
  return h + '</div>';
}
function listU(arr, o) { return '<div class="ls">' + arr.map(function (t) { return rowU(t, o); }).join('') + '</div>'; }
function secU(label, cls) { return '<div class="sc2 ' + (cls || '') + '">' + label + '</div>'; }

function headMain() {
  var tabs = [['list', '期限別'], ['group', 'グループ別'], ['cal', 'カレンダー']];
  return '<div class="hd"><h1>タスク</h1><div class="hi"><button data-u="nav" data-v="members" aria-label="家族と共有の設定">' + ic('people') + '</button><button data-u="nav" data-v="done" aria-label="完了済みのタスクを見る">' + ic('done') + '</button></div></div>' +
    '<div class="sg3">' + tabs.map(function (x) { return '<button data-u="tab" data-v="' + x[0] + '"' + (S.view === x[0] ? ' class="on" aria-current="page"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>';
}
function addBlock() {
  return '<div class="addw"><div class="addr"><input id="newtitle" type="text" placeholder="タスクを追加" enterkeyhint="done" autocomplete="off"><button class="plus" data-u="add" aria-label="追加">' + ic('plus', 24, 2.5) + '</button></div>' +
    '<button class="lnk" data-u="newfull">期限・繰り返し・通知・グループを設定する（任意）</button></div>';
}
function filterRow() {
  return '<div class="fr"><span>表示</span><button class="pill' + (S.filter === 'all' ? ' on' : '') + '" data-u="filter" data-v="all" aria-pressed="' + (S.filter === 'all') + '">すべて</button><button class="pill' + (S.filter === 'mine' ? ' on' : '') + '" data-u="filter" data-v="mine" aria-pressed="' + (S.filter === 'mine') + '">自分の担当</button></div>';
}
function doneCount() { return S.tasks.filter(function (t) { return t.done && visible(t); }).length; }

function listView() {
  var now = new Date(), today = startOfDay(now);
  var g = { over: [], today: [], week: [], later: [], none: [] };
  S.tasks.filter(function (t) { return !t.done && visible(t); }).forEach(function (t) {
    var d = dueDate(t);
    if (!d) g.none.push(t);
    else if (d < now) g.over.push(t);
    else {
      var days = Math.floor((startOfDay(d) - today) / 86400000);
      if (days === 0) g.today.push(t); else if (days <= 6) g.week.push(t); else g.later.push(t);
    }
  });
  var names = [['over', '期限切れ', 'red'], ['today', '今日', ''], ['week', '今週', ''], ['later', 'それ以降', ''], ['none', '期限なし', '']];
  var h = headMain() + addBlock() + filterRow(), any = false;
  names.forEach(function (n) {
    var arr = g[n[0]]; if (!arr.length) return; any = true; arr.sort(byDue);
    h += secU(n[1] + ' ・ ' + arr.length, n[2]) + listU(arr, { hideToday: n[0] === 'today' });
  });
  if (!any) h += '<div class="empty">タスクはありません。上の欄から追加できます。</div>';
  h += '<div class="foot"><button class="lnk c" data-u="nav" data-v="done">完了済みを表示（' + doneCount() + '件）</button></div>';
  return h;
}
function groupView() {
  var items = S.tasks.filter(function (t) { return !t.done && visible(t); }), h = headMain() + addBlock() + filterRow();
  S.groups.forEach(function (g) {
    var arr = items.filter(function (t) { return (t.groups || []).indexOf(g.id) >= 0; });
    var col = !!S.gcol[g.id]; arr.sort(byDue);
    h += '<div class="gh"><button class="ghb" data-u="gcol" data-id="' + esc(g.id) + '" aria-expanded="' + !col + '"><i class="dot" style="background:' + GC[g.color] + '"></i><b>' + esc(g.name) + '</b><span class="cn">・ ' + arr.length + '</span></button>' +
      '<button class="gi" data-u="gedit" data-id="' + esc(g.id) + '" aria-label="グループを編集">' + ic('pen', 20) + '</button><button class="gi" data-u="gcol" data-id="' + esc(g.id) + '" aria-label="開閉">' + ic(col ? 'down' : 'up', 22) + '</button></div>';
    if (!col && arr.length) h += listU(arr, { gid: g.id });
  });
  var none = items.filter(function (t) { return !(t.groups || []).some(grp); });
  if (none.length) { none.sort(byDue); h += '<div class="gh"><div class="ghb"><b>グループなし</b><span class="cn">・ ' + none.length + '</span></div></div>' + listU(none); }
  h += '<div class="foot"><button class="dash" data-u="gnew">' + ic('plus', 20) + ' 新しいグループ</button></div>';
  return h;
}

function calMapU() {
  var m = {};
  S.tasks.forEach(function (t) { if (t.done || !t.due) return; var k = t.due.slice(0, 10); (m[k] = m[k] || []).push(t); });
  Object.keys(m).forEach(function (k) { m[k].sort(byDue); });
  return m;
}
function dotsU(items) {
  return items.slice(0, 3).map(function (t) { var g = (t.groups || []).map(grp).filter(Boolean)[0]; return '<i style="background:' + (g ? GC[g.color] : '#5B636B') + '"></i>'; }).join('');
}
function calView() {
  var c = S.cal, a = pdate(c.anchor), map = calMapU(), todayS = ymd(new Date());
  var h = headMain();
  var ws = new Date(a); ws.setDate(a.getDate() - ((a.getDay() + 6) % 7));
  var title;
  if (c.mode === 'month') title = a.getFullYear() + '年' + (a.getMonth() + 1) + '月';
  else { var we = new Date(ws); we.setDate(ws.getDate() + 6); title = (ws.getMonth() + 1) + '/' + ws.getDate() + '〜' + (we.getMonth() + 1) + '/' + we.getDate(); }
  h += '<div class="cn2"><button class="ci" data-u="cprev" aria-label="前へ">' + ic('prev') + '</button><b>' + title + '</b><button class="ci" data-u="cnext" aria-label="次へ">' + ic('next') + '</button><span class="sp"></span>' +
    '<div class="mw"><button data-u="cmode" data-v="month" class="' + (c.mode === 'month' ? 'on' : '') + '">月</button><button data-u="cmode" data-v="week" class="' + (c.mode === 'week' ? 'on' : '') + '">週</button></div></div>';
  var order = [1, 2, 3, 4, 5, 6, 0];
  h += '<div class="cg">' + order.map(function (i) { return '<div class="cwd' + (i === 0 ? ' su' : i === 6 ? ' sat' : '') + '">' + WD[i] + '</div>'; }).join('');
  function cell(d, dim) {
    var k = ymd(d), items = map[k] || [];
    return '<button class="cdy' + (dim ? ' dim' : '') + '" data-u="cday" data-v="' + k + '"><span class="dnum' + (k === c.sel ? ' sel' : '') + (k === todayS ? ' td' : '') + '">' + d.getDate() + '</span><span class="dts">' + dotsU(items) + '</span></button>';
  }
  if (c.mode === 'month') {
    var first = new Date(a.getFullYear(), a.getMonth(), 1), len = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate();
    var off = (first.getDay() + 6) % 7, rows = Math.ceil((off + len) / 7), start = new Date(first); start.setDate(1 - off);
    for (var i = 0; i < rows * 7; i++) { var d = new Date(start); d.setDate(start.getDate() + i); h += cell(d, d.getMonth() !== a.getMonth()); }
    h += '</div>';
    h += '<div class="lg">' + S.groups.map(function (g) { return '<span><i class="dot" style="background:' + GC[g.color] + '"></i>' + esc(g.name) + '</span>'; }).join('') + '</div>';
    var si = map[c.sel] || [];
    h += secU(fmtMDW(pdate(c.sel)) + ' ・ ' + si.length + '件');
    h += si.length ? listU(si) : '<div class="nthg">この日のタスクはありません</div>';
    h += '<div class="nt">期限のないタスクは、カレンダーには表示されません。</div>';
  } else {
    for (var j = 0; j < 7; j++) { var dd = new Date(ws); dd.setDate(ws.getDate() + j); h += cell(dd, false); }
    h += '</div>';
    for (var q = 0; q < 7; q++) {
      var d2 = new Date(ws); d2.setDate(ws.getDate() + q);
      var k2 = ymd(d2), its = map[k2] || [];
      h += '<div class="wd' + (k2 === todayS ? ' td' : '') + '"><span>' + (k2 === todayS ? '今日 ・ ' : '') + fmtMDW(d2) + '</span><span class="wc">' + (its.length ? its.length + '件' : 'タスクなし') + '</span></div>';
      if (its.length) h += listU(its);
    }
    h += '<div class="nt">期限のないタスクは、カレンダーには表示されません。</div>';
  }
  return h;
}

function doneView() {
  var now = new Date(), from = null;
  if (S.doneRange === 'week') { from = startOfDay(now); from.setDate(from.getDate() - 6); }
  if (S.doneRange === 'month') from = new Date(now.getFullYear(), now.getMonth(), 1);
  var arr = S.tasks.filter(function (t) { return t.done && visible(t) && (!from || (t.doneAt && new Date(t.doneAt) >= from)); });
  arr.sort(function (a, b) { return new Date(b.doneAt || 0) - new Date(a.doneAt || 0); });
  var h = '<div class="hd2"><button class="ci" data-u="nav" data-v="list" aria-label="戻る">' + ic('back') + '</button><h1>完了済み</h1><span class="cnt2">' + arr.length + '件</span></div>';
  h += '<div class="fr"><button class="pill' + (S.doneRange === 'all' ? ' on' : '') + '" data-u="range" data-v="all">すべて</button><button class="pill' + (S.doneRange === 'week' ? ' on' : '') + '" data-u="range" data-v="week">今週</button><button class="pill' + (S.doneRange === 'month' ? ' on' : '') + '" data-u="range" data-v="month">今月</button></div>';
  if (!arr.length) h += '<div class="empty">完了したタスクはありません。</div>';
  var last = null, buf = [];
  function flush() { if (buf.length) h += listU(buf, { showDone: true }); buf = []; }
  arr.forEach(function (t) {
    var d = t.doneAt ? new Date(t.doneAt) : null, k = d ? ymd(d) : '';
    if (k !== last) { flush(); h += secU(k === ymd(now) ? '今日' : d ? fmtMDW(d) : ''); last = k; }
    buf.push(t);
  });
  flush();
  h += '<div class="info">繰り返しのタスクは、完了するたびにここへ記録され、次回分が自動で作られます。</div>';
  return h;
}

var ICONS = ['🐢','🐱','🐶','🐰','🐻','🐼','🦊','🐸','🐧','🦉','🐝','🦋','🌸','🌻','🍀','🍎','🍊','🍓','⭐','🌙','☀️','🌈','🚗','🎈'];
function meForm(m) {
  var cur = S.meIcon || '';
  var h = '<div class="card pad"><div class="ch"><b>' + esc(m.id === S.me.id ? '自分' : m.name) + 'の設定</b></div><label class="lb">アイコン</label><div class="icg">';
  h += '<button class="ico auto' + (cur === '' ? ' on' : '') + '" data-u="mico" data-v="" aria-label="自動（頭文字）">自動</button>';
  ICONS.forEach(function (x) { h += '<button class="ico' + (cur === x ? ' on' : '') + '" data-u="mico" data-v="' + x + '">' + x + '</button>'; });
  h += '</div><label class="lb" style="margin-top:14px">メールアドレス（通知用）</label><input class="in" id="me-email" value="' + esc(S.meEmail || '') + '" placeholder="a@example.com" inputmode="email"><div class="hint ni">あとから追加・変更できます。空にすると、メール通知は届かなくなります。</div>' +
    '<button class="btn" data-u="mesave" style="margin-top:14px">保存</button><button class="btn ghost" data-u="mecancel" style="margin-top:8px">やめる</button></div>';
  return h;
}
function membersView() {
  var h = '<div class="hd2"><button class="ci" data-u="nav" data-v="list" aria-label="閉じる">' + ic('close') + '</button><h1>家族と共有</h1><span class="cnt2"></span></div>';
  h += '<div class="sc2 b">メンバー</div><div class="card nm">';
  S.members.forEach(function (m) {
    var you = m.id === S.me.id;
    h += '<div class="mr"><span class="av3">' + esc(m.icon || (you ? '自' : m.name.charAt(0))) + '</span><div class="mi"><div class="mn">' + esc(you ? '自分' : m.name) + '</div><div class="me">' + esc(m.email || 'メール未登録') + '</div></div><span class="mrole">' + (m.role === 'admin' ? '管理者' : '編集できる') + '</span>' +
      ((S.me.role === 'admin' || m.id === S.me.id) ? '<button class="rm2 tl" data-u="medit" data-id="' + esc(m.id) + '">編集</button>' : '') + (S.me.role === 'admin' && m.id !== 'owner' ? '<button class="rm2 tl" data-u="reissue" data-id="' + esc(m.id) + '">再発行</button><button class="rm2" data-u="rmmember" data-id="' + esc(m.id) + '">削除</button>' : '') + '</div>';
  });
  h += '</div>';
  if (S.medit) { var em0 = member(S.medit); if (em0) h += meForm(em0); }
  if (S.me.role === 'admin') {
    if (S.memForm) {
      h += '<div class="card pad"><label class="lb">名前</label><input class="in" id="m-name" placeholder="例: Aさん"><label class="lb">メールアドレス（通知用）</label><input class="in" id="m-email" placeholder="a@example.com" inputmode="email"><button class="btn" data-u="addmember" style="margin-top:16px">合言葉を発行</button></div>';
    } else h += '<div class="foot l"><button class="dash" data-u="memform">' + ic('plus', 20) + ' 家族の合言葉を発行する</button></div>';
  }
  h += '<div class="info"><b>共有のしくみ</b><br>・共有するタスクは、持ち主のGoogleドライブの1つのファイルに保存されます。家族は、自分の合言葉でアプリから編集できます。<br>・「自分だけに表示」のタスクは、その人専用の別ファイルに保存され、他の人には返されません。<br>・合言葉は家族ごとに別で、他の人に見せないでください。<br>・「全員」宛ての通知は、上のメールアドレスへ送られます（最大で約5分遅れます）。</div>';
  h += '<div class="foot l"><button class="btn ghost" data-u="logout">この端末からログアウト</button></div>';
  return h;
}

/* ---- タスクの詳細 / 追加 ---- */
function pg(title, left, right, body, foot) {
  return '<div class="pg"><div class="ph">' + left + '<div class="pt">' + title + '</div>' + right + '</div><div class="pb">' + body + '</div>' + (foot ? '<div class="pf">' + foot + '</div>' : '') + '</div>';
}
function hb(act, icon, label, v) { return '<button class="ci" data-u="' + act + '"' + (v ? ' data-v="' + v + '"' : '') + ' aria-label="' + label + '">' + ic(icon) + '</button>'; }
function setRow(label, value, act, v, extra) {
  return '<div class="sr2"><span class="k">' + label + '</span><span class="v">' + value + '</span>' + ic('chev', 18) + (act ? '<button class="ov" data-u="' + act + '"' + (v ? ' data-v="' + v + '"' : '') + ' aria-label="' + label + '"></button>' : '') + (extra || '') + '</div>';
}
function notifyLabels(t) { return (t.notify || []).slice().sort(function (a, b) { return b - a; }).map(nlabel).join('・'); }
function dueLabel(t) {
  if (!t.due) return 'なし';
  var k = t.due.slice(0, 10), d = pdate(k), tm = t.due.length > 10 ? ' ' + hm(t.due.slice(11, 16)) : '';
  return (k === ymd(new Date()) ? '今日' : fmtMDW(d)) + tm;
}
function taskPage() {
  var s = S.sheet, t = s.t, isNew = s.isNew;
  var body = '<input id="f-title" class="ti" type="text" value="' + esc(t.title) + '" placeholder="タスク名">';
  if (isNew) body += '<div class="hint">タスク名だけで追加できます。下の設定はすべて任意です。サブタスクは、追加後の詳細画面から入れられます。</div>';
  var subs = t.subtasks || [];
  if (!isNew) {
    var sd = subs.filter(function (x) { return x.done; }).length;
    body += '<div class="card pad"><div class="ch"><b>サブタスク</b><span class="cn3">' + (subs.length ? sd + ' / ' + subs.length : '') + '</span></div>';
    if (subs.length) body += '<div class="bar"><i style="width:' + Math.round(sd * 100 / subs.length) + '%"></i></div>';
    subs.forEach(function (x, i) {
      body += '<div class="se"><button class="sc" data-u="dsub" data-v="' + i + '" aria-label="完了を切り替え">' + (x.done ? '<span class="cs on">' + ic('check', 12, 3.5) + '</span>' : '<span class="cs"></span>') + '</button>' +
        '<input id="sub-' + i + '" type="text" value="' + esc(x.title) + '"><button class="si" data-u="promote" data-v="' + i + '" aria-label="独立したタスクに格上げ">↑</button><button class="si" data-u="delsub" data-v="' + i + '" aria-label="削除">' + ic('close', 18) + '</button></div>';
    });
    body += '<div class="sadd"><input id="f-newsub" type="text" placeholder="サブタスクを追加" value="' + esc(s.newsub || '') + '" enterkeyhint="done"><button class="plus sm" data-u="addsub" aria-label="追加">' + ic('plus', 22, 2.5) + '</button></div>' +
      '<div class="hint ni">すべて完了すると、このタスクも自動で完了します。↑で独立したタスクにできます。</div></div>';
  }
  body += '<div class="card pad"><div class="ch"><b>グループ</b><span class="cn3">複数選べます</span></div><div class="chs">' + S.groups.map(function (g) {
    var on = (t.groups || []).indexOf(g.id) >= 0;
    return '<button class="gch' + (on ? ' on' : '') + '" data-u="gt" data-id="' + esc(g.id) + '" aria-pressed="' + on + '">' + (on ? ic('check', 16, 2.5) : '') + '<i class="dot" style="background:' + GC[g.color] + '"></i>' + esc(g.name) + '</button>';
  }).join('') + '<button class="gch dashc" data-u="gnewt">' + ic('plus', 16, 2.5) + ' 新しいグループ</button></div></div>';
  body += '<div class="card pad"><div class="ch"><b>メモ</b></div><textarea id="f-memo" class="ta" rows="4" maxlength="2000" placeholder="メモを入力（任意）">\n' + esc(t.memo || '') + '</textarea></div>';
  var mem = S.members.map(function (m) { return '<option value="' + esc(m.id) + '"' + (m.id === (t.assignee || S.me.id) ? ' selected' : '') + '>' + esc(m.id === S.me.id ? '自分' : m.name) + '</option>'; }).join('');
  var asg = member(t.assignee || S.me.id);
  body += '<div class="card nm">' +
    setRow('期限', dueLabel(t), 'subp', 'due') +
    setRow('繰り返し', t.repeat ? esc(repText(t.repeat)) : 'なし', 'subp', 'repeat') +
    setRow('通知（メール）', (t.notify && t.notify.length) ? esc(notifyLabels(t)) : 'なし', 'subp', 'notify') +
    ((t.notify && t.notify.length) ? setRow('通知の宛先', t.notifyTo === 'all' ? '全員' : '担当者', '', '', '<select class="ovs" data-uchg="nto" aria-label="通知の宛先"><option value="assignee"' + (t.notifyTo !== 'all' ? ' selected' : '') + '>担当者</option><option value="all"' + (t.notifyTo === 'all' ? ' selected' : '') + '>全員</option></select>') : '') +
    setRow('担当者', esc((t.assignee || S.me.id) === S.me.id ? '自分' : (asg ? asg.name : '')), '', '', '<select class="ovs" data-uchg="assignee" aria-label="担当者"' + (t.private ? ' disabled' : '') + '>' + mem + '</select>') +
    setRow('公開範囲', t.private ? '自分だけ（非公開）' : '家族と共有', '', '', '<select class="ovs" data-uchg="priv" aria-label="公開範囲"><option value="0"' + (!t.private ? ' selected' : '') + '>家族と共有</option><option value="1"' + (t.private ? ' selected' : '') + '>自分だけ（非公開）</option></select>') +
    '</div>';
  var left = isNew ? hb('cancel', 'close', '閉じる') : hb('back', 'back', '戻る（保存）');
  var right = isNew ? '<span class="sp44"></span>' : hb('del', 'trash', '削除');
  var foot = isNew ? '<button class="btn" data-u="save">追加する</button>' : '<button class="btn" data-u="back">保存して一覧に戻る</button>';
  return pg(isNew ? 'タスクを追加' : 'タスクの詳細', left, right, body, foot);
}
function toggleSw(on, act) { return '<button class="sw2' + (on ? ' on' : '') + '" role="switch" aria-checked="' + on + '" data-u="' + act + '"><i></i></button>'; }
function repeatPage() {
  var t = S.sheet.t, r = t.repeat, u = r ? r.unit : 'none';
  var body = '<div class="units">' + [['none', 'なし'], ['day', '毎日'], ['week', '毎週'], ['month', '毎月'], ['year', '毎年']].map(function (x) { return '<button class="pill' + (u === x[0] ? ' on' : '') + '" data-u="runit" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
  if (r) {
    var unitTxt = { day: '日', week: '週間', month: 'か月', year: '年' }[r.unit];
    body += '<div class="card pad"><div class="ch"><b>間隔</b></div><div class="step"><button data-u="rint" data-v="-1" aria-label="減らす">' + ic('minus') + '</button><span class="n">' + r.interval + '</span><button data-u="rint" data-v="1" aria-label="増やす">' + ic('plus') + '</button><span>' + unitTxt + 'ごと</span></div></div>';
    var dis = r.fromCompletion ? ' dis' : '';
    if (r.unit === 'week') {
      body += '<div class="card pad' + dis + '"><div class="ch"><b>曜日（複数選べます）</b></div><div class="wds">' + [1, 2, 3, 4, 5, 6, 0].map(function (w) {
        return '<button class="wb' + ((r.weekdays || []).indexOf(w) >= 0 ? ' on' : '') + '" data-u="rwd" data-v="' + w + '"' + (r.fromCompletion ? ' disabled' : '') + '>' + WD[w] + '</button>';
      }).join('') + '</div>' + (r.fromCompletion ? '<div class="hint ni">数え直しがオンのため、曜日の指定は使われません。</div>' : '') + '</div>';
    }
    if (r.unit === 'month') {
      var dd = t.due ? parseInt(t.due.slice(8, 10), 10) : r.monthDay;
      function radio(v, label) { return '<button class="rad' + (r.monthMode === v ? ' on' : '') + '" data-u="rmode" data-v="' + v + '"' + (r.fromCompletion ? ' disabled' : '') + '><i></i><span>' + label + '</span></button>'; }
      body += '<div class="card pad' + dis + '"><div class="ch"><b>日の決め方</b></div>' + radio('date', '毎月 ' + dd + '日');
      body += radio('nth', '第' + (r.nth === -1 ? '最終' : r.nth) + WD[r.weekday] + '曜日などの曜日で指定');
      if (r.monthMode === 'nth') {
        body += '<div class="chs sub">' + [1, 2, 3, 4, -1].map(function (n) { return '<button class="pill' + (r.nth === n ? ' on' : '') + '" data-u="rnth" data-v="' + n + '">' + (n === -1 ? '最終' : '第' + n) + '</button>'; }).join('') + '</div>' +
          '<div class="wds sub">' + [1, 2, 3, 4, 5, 6, 0].map(function (w) { return '<button class="wb sq' + (r.weekday === w ? ' on' : '') + '" data-u="rnwd" data-v="' + w + '">' + WD[w] + '</button>'; }).join('') + '</div>';
      }
      body += radio('last', '月末') + '</div>';
    }
    body += '<div class="card pad"><div class="sw3"><b>完了日から数え直す</b>' + toggleSw(r.fromCompletion, 'rfromc') + '</div><div class="hint ni">オンにすると、曜日や日付の指定は使わず、完了した日から間隔を数えて次の期限を決めます。</div></div>';
    var today = ymd(new Date()), nd = '';
    try { nd = nextDue(t.due || today, r, today).slice(0, 10); } catch (e) {}
    body += '<div class="info"><b>次の期限の例</b><br>' + fmtMD(pdate(today)) + 'に完了すると、次の期限は <b>' + (nd ? fmtMDW(pdate(nd)) : '') + '</b> です。' +
      (r.fromCompletion ? '期限より遅れて完了しても、完了日から数え直します。' : '期限に遅れて完了した場合は、完了日より後で最初の該当日になります。') + '</div>';
    if (!t.due) body += '<div class="info warn">繰り返しには期限の日付が必要です。期限を入れてください。</div>';
  } else body += '<div class="hint">繰り返しなし</div>';
  return pg('繰り返し', hb('subclose', 'close', '閉じる'), '<button class="done2" data-u="subclose">完了</button>', body);
}
function notifyPage() {
  var t = S.sheet.t, sel = (t.notify || []).slice().sort(function (a, b) { return b - a; });
  var body = '<div class="hint">期限の何分・何時間・何日前かを、複数設定できます。' + (t.due ? '' : '<br>期限を入れると通知できます。') + (t.due && t.due.length <= 10 ? '<br>時刻がないときは、朝9:00を期限として計算します。' : '') + '</div>';
  body += '<div class="card pad"><div class="ch"><b>設定中の通知</b></div><div class="chs">' + (sel.length ? sel.map(function (m) { return '<button class="gch on" data-u="ntog" data-v="' + m + '">' + nlabel(m) + ' ' + ic('close', 14, 2.5) + '</button>'; }).join('') : '<span class="meta2">まだありません</span>') + '</div></div>';
  var rest = NP.filter(function (m) { return (t.notify || []).indexOf(m) < 0; });
  body += '<div class="card pad"><div class="ch"><b>通知を追加</b></div><div class="chs">' + rest.map(function (m) { return '<button class="gch dashc" data-u="ntog" data-v="' + m + '">' + ic('plus', 14, 2.5) + ' ' + nlabel(m) + '</button>'; }).join('') + '</div>' +
    '<div class="cust"><input id="u-ncount" type="number" min="1" max="999" inputmode="numeric" placeholder="数"><select id="u-nunit"><option value="1">分前</option><option value="60">時間前</option><option value="1440">日前</option></select><button class="plus sm" data-u="nadd2" aria-label="追加">' + ic('plus', 22, 2.5) + '</button></div></div>';
  body += '<div class="card pad"><div class="ch"><b>通知の宛先</b></div><div class="sg2"><button class="' + (t.notifyTo !== 'all' ? 'on' : '') + '" data-u="nto" data-v="assignee">担当者</button><button class="' + (t.notifyTo === 'all' ? 'on' : '') + '" data-u="nto" data-v="all">全員</button></div><div class="hint ni">自分だけに表示のタスクは、自分にだけ届きます。</div></div>';
  return pg('通知（メール）', hb('subclose', 'close', '閉じる'), '<button class="done2" data-u="subclose">完了</button>', body);
}
function duePage() {
  var t = S.sheet.t, d = t.due ? t.due.slice(0, 10) : '', tm = t.due && t.due.length > 10 ? t.due.slice(11, 16) : '';
  var body = '<div class="card pad"><label class="lb">日付</label><input class="in" type="date" id="f-date" value="' + esc(d) + '"><label class="lb">時刻（なしでも構いません）</label><input class="in" type="time" id="f-time" value="' + esc(tm) + '"></div>' +
    '<div class="foot l"><button class="btn ghost" data-u="dueclear">期限をなしにする</button></div>' + (t.repeat ? '<div class="hint">期限をなしにすると、繰り返しも解除されます。</div>' : '');
  return pg('期限', hb('subclose', 'close', '閉じる'), '<button class="done2" data-u="subclose">完了</button>', body);
}
function groupPage() {
  var g = S.gsheet.g;
  var sample = '<div class="r" style="background:linear-gradient(' + GC[g.color] + ',' + GC[g.color] + ') left/4px 100% no-repeat,#fff"><span class="rc"><span class="cc"></span></span><div class="rb"><div class="rt">洗濯機の槽洗浄</div><div class="rm">今日 9:00 ・ 1か月ごと</div></div></div>';
  var body = '<label class="lb b">グループ名</label><input class="in big" id="ug-name" type="text" value="' + esc(g.name) + '" placeholder="例: 家事">' +
    '<label class="lb b" style="margin-top:20px">色</label><div class="swg">' + GC.map(function (c, i) { return '<button data-u="gcolor2" data-v="' + i + '" class="' + (g.color === i ? 'on' : '') + '" style="background:' + c + '" aria-label="' + GN[i] + '">' + (g.color === i ? ic('check', 22, 3) : '') + '</button>'; }).join('') + '</div>' +
    '<div class="hint">12色から選べます。色は一覧の左端の帯と、カレンダーの点に使われます。</div><label class="lb b" style="margin-top:16px">表示例</label><div class="ls pv">' + sample + '</div>';
  var foot = '<button class="btn" data-u="gsave2">保存</button>' + (g.isNew ? '' : '<button class="lnk c red" data-u="gdel2">グループを削除（タスクは残ります）</button>');
  return pg(g.isNew ? 'グループを追加' : 'グループを編集', hb('gcancel', 'close', '閉じる'), '<span class="sp44"></span>', body, foot);
}
function tokenPage() {
  var s = S.sheet;
  return pg(esc(s.name) + 'さんの合言葉', '<span class="sp44"></span>', '<span class="sp44"></span>', '<div class="hint">この画面を閉じると、二度と表示できません。家族に伝えてください。</div><div class="tok2">' + esc(s.token) + '</div>', '<button class="btn" data-u="tokclose">閉じる</button>');
}
function overlayHtml() {
  var h = '';
  if (S.sheet) {
    if (S.sheet.type === 'token') h += tokenPage();
    else if (S.sub === 'repeat') h += repeatPage();
    else if (S.sub === 'notify') h += notifyPage();
    else if (S.sub === 'due') h += duePage();
    else h += taskPage();
  }
  if (S.gsheet) h += groupPage();
  return h;
}

function loginHtml() {
  return '<div class="login2"><h1>ToDo</h1><p>管理者から受け取った合言葉を入力してください。</p><input class="in" id="tok" type="password" autocomplete="off" placeholder="合言葉" value="' + (S.busy ? '' : esc(S.token)) + '">' +
    (S.loginErr ? '<p class="err">' + esc(S.loginErr) + '</p>' : '') + '<button class="btn" data-act="login">' + (S.busy ? '確認中…' : 'はじめる') + '</button></div>';
}

function usync() {
  if (!S.sheet || S.sheet.type !== 'task') return;
  var t = S.sheet.t, g = function (id) { return document.getElementById(id); };
  if (g('f-title')) t.title = g('f-title').value;
  if (g('f-memo')) t.memo = g('f-memo').value;
  (t.subtasks || []).forEach(function (s, i) { var e = g('sub-' + i); if (e) s.title = e.value; });
  if (g('f-newsub')) S.sheet.newsub = g('f-newsub').value;
  if (g('f-date')) {
    var d = g('f-date').value, tm = g('f-time') ? g('f-time').value : '';
    t.due = d ? (tm ? d + 'T' + tm : d) : null;
    if (!t.due) t.repeat = null;
  }
}
function syncSheet() { usync(); }
function ugsync() { var e = document.getElementById('ug-name'); if (e && S.gsheet) S.gsheet.g.name = e.value; }

function render() {
  var app = document.getElementById('app'); if (!app) return;
  var nt = document.getElementById('newtitle'), keep = nt ? nt.value : null;
  var pb = document.querySelector('.pb'), pbTop = pb ? pb.scrollTop : 0;
  var scrollY = window.scrollY;
  usync(); ugsync();
  var hadOverlay = !!document.querySelector('.pg');
  if (!S.me) { app.innerHTML = loginHtml() + (S.toast ? '<div class="toast">' + esc(S.toast) + '</div>' : ''); document.body.style.overflow = ''; return; }
  if (['list', 'group', 'cal', 'done', 'members'].indexOf(S.view) < 0) S.view = 'list';
  var body = S.view === 'list' ? listView() : S.view === 'group' ? groupView() : S.view === 'cal' ? calView() : S.view === 'done' ? doneView() : membersView();
  var ov = overlayHtml();
  app.innerHTML = body + ov + (S.toast ? '<div class="toast">' + esc(S.toast) + '</div>' : '');
  document.body.style.overflow = ov ? 'hidden' : '';
  var n2 = document.getElementById('newtitle'); if (n2 && keep) n2.value = keep;
  var pb2 = document.querySelector('.pb'); if (pb2 && hadOverlay) pb2.scrollTop = pbTop;
  if (!ov && scrollY) window.scrollTo(0, scrollY);
}

/* ---- グループの編集 ---- */
function ugOpen(id, forTask) {
  var g = id ? grp(id) : null;
  S.gsheet = { forTask: !!forTask, g: g ? { id: g.id, name: g.name, color: g.color, isNew: false } : { id: uuid(), name: '', color: 4, isNew: true } };
  render();
  var e = document.getElementById('ug-name'); if (e && !g) e.focus();
}
function ugSave() {
  ugsync();
  var g = S.gsheet.g, name = g.name.trim();
  if (!name) { toast('グループ名を入れてください'); return; }
  var ex = grp(g.id);
  if (ex) { ex.name = name; ex.color = g.color; } else S.groups.push({ id: g.id, name: name, color: g.color });
  if (S.gsheet.forTask && S.sheet && S.sheet.t) { S.sheet.t.groups = S.sheet.t.groups || []; if (S.sheet.t.groups.indexOf(g.id) < 0) S.sheet.t.groups.push(g.id); }
  S.gsheet = null; render(); saveCache();
  enqueue('group_save', { group: { id: g.id, name: name, color: g.color } }).catch(failOp('保存できませんでした'));
}
function ugDel() {
  var id = S.gsheet.g.id;
  if (!confirm('このグループを削除します。タスクは残ります。よろしいですか。')) return;
  S.gsheet = null;
  S.groups = S.groups.filter(function (x) { return x.id !== id; });
  S.tasks.forEach(function (t) { t.groups = (t.groups || []).filter(function (x) { return x !== id; }); });
  render(); saveCache();
  enqueue('group_remove', { id: id }).catch(failOp('削除できませんでした'));
}

/* ---- タスクの保存 ---- */
function newDraft(title) {
  return { id: uuid(), title: title || '', due: null, assignee: S.me.id, private: false, repeat: null, groups: [], subtasks: [], notify: [], notifyTo: 'assignee', memo: '' };
}
function openSheet(id) {
  var t = findTask(id); if (!t) return;
  S.sub = null; S.sheet = { type: 'task', isNew: false, t: JSON.parse(JSON.stringify(t)) }; render();
}
function saveSheet() { return usave(); }
function usave() {
  usync();
  var s = S.sheet, t = s.t;
  t.title = (t.title || '').trim();
  if (!t.title) { toast('タスク名を入れてください'); return false; }
  if (t.repeat && !t.due) t.repeat = null;
  var ns = (s.newsub || '').trim();
  if (ns) t.subtasks = (t.subtasks || []).concat([{ id: uuid(), title: ns, done: false }]);
  t.subtasks = (t.subtasks || []).map(function (x) { return { id: x.id, title: x.title.trim(), done: !!x.done }; }).filter(function (x) { return x.title; });
  t.groups = (t.groups || []).filter(function (id) { return grp(id); });
  if (t.private) t.assignee = S.me.id;
  var payload = { id: t.id, title: t.title, due: t.due, assignee: t.assignee, private: t.private, repeat: t.repeat || null, groups: t.groups, subtasks: t.subtasks, notify: t.notify || [], notifyTo: t.notifyTo || 'assignee', memo: t.memo || '' };
  var local = findTask(t.id);
  if (!local) { local = Object.assign({ done: false, doneAt: null, createdAt: new Date().toISOString(), createdBy: S.me.id }, payload); S.tasks.push(local); }
  else Object.assign(local, payload);
  S.sheet = null; S.sub = null; render(); saveCache();
  enqueue('upsert', { task: payload }).catch(failOp('保存できませんでした'));
  if (t.subtasks.length && t.subtasks.every(function (x) { return x.done; }) && !local.done) toggleDone(local.id);
  return true;
}
function setRepUnit(u) {
  var t = S.sheet.t;
  if (u === 'none') { t.repeat = null; return; }
  if (!t.due) t.due = ymd(new Date());
  if (t.repeat && t.repeat.unit === u) return;
  var keep = t.repeat ? t.repeat.fromCompletion : false;
  t.repeat = defRep(u, t.due); t.repeat.fromCompletion = keep;
}

function addSub() {
  usync();
  var t = S.sheet.t, n = (S.sheet.newsub || '').trim();
  if (!n) return;
  t.subtasks = (t.subtasks || []).concat([{ id: uuid(), title: n, done: false }]);
  S.sheet.newsub = '';
  var e = document.getElementById('f-newsub'); if (e) e.value = '';
  render();
  e = document.getElementById('f-newsub'); if (e) { e.value = ''; e.focus(); }
}

function reissueMember(id) {
  var m = member(id);
  if (!confirm((m ? m.name : '') + 'さんの合言葉を新しくします。今の合言葉は使えなくなります。よろしいですか。')) return;
  enqueue('member_reissue', { id: id }).then(function (j) {
    S.sheet = { type: 'token', name: j.member.name, token: j.token }; render();
  }).catch(function (e) { toast('再発行できませんでした: ' + e.message); });
}

/* ---- 操作 ---- */
function uact(a, id, v, b) {
  var t = S.sheet && S.sheet.type === 'task' ? S.sheet.t : null;
  if (a === 'done') toggleDone(id);
  else if (a === 'open') openSheet(id);
  else if (a === 'sub') toggleSub(id, b.getAttribute('data-sid'));
  else if (a === 'add') addTask();
  else if (a === 'newfull') {
    var e = document.getElementById('newtitle'), ttl = e ? e.value.trim() : '';
    if (e) e.value = '';
    S.sub = null; S.sheet = { type: 'task', isNew: true, t: newDraft(ttl) }; render();
  }
  else if (a === 'nav') { S.medit = null; S.view = v; window.scrollTo(0, 0); render(); }
  else if (a === 'tab') { S.view = v; render(); }
  else if (a === 'filter') { S.filter = v; render(); }
  else if (a === 'range') { S.doneRange = v; render(); }
  else if (a === 'gcol') { S.gcol[id] = !S.gcol[id]; render(); }
  else if (a === 'gnew') ugOpen(null, false);
  else if (a === 'gedit') ugOpen(id, false);
  else if (a === 'gnewt') { usync(); ugOpen(null, true); }
  else if (a === 'gcolor2') { ugsync(); S.gsheet.g.color = parseInt(v, 10); render(); }
  else if (a === 'gsave2') ugSave();
  else if (a === 'gdel2') ugDel();
  else if (a === 'gcancel') { S.gsheet = null; render(); }
  else if (a === 'cmode') { S.cal.mode = v; S.cal.anchor = S.cal.sel; render(); }
  else if (a === 'cprev') calMove(-1);
  else if (a === 'cnext') calMove(1);
  else if (a === 'cday') { S.cal.sel = v; S.cal.anchor = v; render(); }
  else if (a === 'memform') { S.memForm = true; render(); }
  else if (a === 'addmember') { addMember(); S.memForm = false; }
  else if (a === 'rmmember') removeMember(id);
  else if (a === 'reissue') reissueMember(id);
  else if (a === 'medit') { var mm = member(id); S.medit = id; S.meIcon = (mm && mm.icon) || ''; S.meEmail = (mm && mm.email) || ''; S.memForm = false; render(); var fe = document.getElementById('me-email'); if (fe && fe.scrollIntoView) fe.scrollIntoView({ block: 'center' }); }
  else if (a === 'mico') { var ie = document.getElementById('me-email'); if (ie) S.meEmail = ie.value; S.meIcon = v || ''; render(); }
  else if (a === 'mecancel') { S.medit = null; render(); }
  else if (a === 'mesave') {
    var ee = document.getElementById('me-email'), em = ee ? ee.value.trim() : (S.meEmail || '');
    if (em && !/^[^\s@,;<>"']+@[^\s@,;<>"']+\.[^\s@,;<>"']+$/.test(em)) { toast('メールアドレスの形式を確認してください'); return; }
    enqueue('member_update', { id: S.medit, email: em, icon: S.meIcon || '' }).then(function () { S.medit = null; return load(true, true); }).then(function () { toast('保存しました'); }).catch(function (er) { toast('保存できませんでした: ' + er.message); });
  }
  else if (a === 'logout') logout();
  else if (a === 'tokclose') { S.sheet = null; render(); }
  else if (!t) return;
  else if (a === 'save') usave();
  else if (a === 'cancel') { S.sheet = null; S.sub = null; render(); }
  else if (a === 'back') { if (!usave()) return; }
  else if (a === 'del') { usync(); if (confirm('このタスクを削除します。よろしいですか。')) deleteTask(); }
  else if (a === 'finish') { var tid = t.id; if (usave() && !findTask(tid).done) toggleDone(tid); }
  else if (a === 'subp') { usync(); S.sub = v; render(); }
  else if (a === 'subclose') { usync(); S.sub = null; render(); }
  else if (a === 'dsub') { usync(); var sx = t.subtasks[parseInt(v, 10)]; if (sx) sx.done = !sx.done; render(); }
  else if (a === 'addsub') addSub();
  else if (a === 'delsub') { usync(); t.subtasks.splice(parseInt(v, 10), 1); render(); }
  else if (a === 'promote') { var pi = parseInt(v, 10); promoteSub(pi); }
  else if (a === 'gt') { usync(); var gl = t.groups = t.groups || [], gi = gl.indexOf(id); if (gi >= 0) gl.splice(gi, 1); else gl.push(id); render(); }
  else if (a === 'dueclear') { t.due = null; t.repeat = null; S.sub = null; render(); }
  else if (a === 'runit') { usync(); setRepUnit(v); render(); }
  else if (a === 'rint') { var r = t.repeat; r.interval = Math.max(1, Math.min(99, r.interval + parseInt(v, 10))); render(); }
  else if (a === 'rwd') { var r2 = t.repeat, w = parseInt(v, 10), wi = r2.weekdays.indexOf(w); if (wi >= 0) r2.weekdays.splice(wi, 1); else r2.weekdays.push(w); render(); }
  else if (a === 'rmode') { var r3 = t.repeat; r3.monthMode = v; if (v === 'date' && t.due) r3.monthDay = parseInt(t.due.slice(8, 10), 10); render(); }
  else if (a === 'rnth') { t.repeat.nth = parseInt(v, 10); render(); }
  else if (a === 'rnwd') { t.repeat.weekday = parseInt(v, 10); render(); }
  else if (a === 'rfromc') { t.repeat.fromCompletion = !t.repeat.fromCompletion; render(); }
  else if (a === 'ntog') {
    var nl = t.notify = t.notify || [], nm = parseInt(v, 10), ni = nl.indexOf(nm);
    if (ni >= 0) nl.splice(ni, 1); else nl.push(nm);
    nl.sort(function (x, y) { return x - y; }); render();
  }
  else if (a === 'nadd2') {
    var cnt = parseInt(document.getElementById('u-ncount').value, 10), unit = parseInt(document.getElementById('u-nunit').value, 10);
    if (!(cnt >= 1)) { toast('数を入れてください'); return; }
    var mins = cnt * unit;
    if (mins > 525600) { toast('長すぎます'); return; }
    var nl2 = t.notify = t.notify || [];
    if (nl2.indexOf(mins) < 0) nl2.push(mins);
    nl2.sort(function (x, y) { return x - y; }); render();
  }
  else if (a === 'nto') { t.notifyTo = v; render(); }
}
/* ---- 複数選択してグループに入れる ---- */
(function () {
  var st = document.createElement('style');
  st.textContent = '.hi button.selb{width:auto;padding:0 12px;font-size:15px;font-weight:700;color:#0F766E}.r.sel{background:#E6F2EF}.selbar{position:fixed;left:0;right:0;bottom:0;max-width:520px;margin:0 auto;display:flex;gap:8px;align-items:center;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #CFCCC2;z-index:30}.selbar span{flex:1;font-weight:600;font-size:15px}.selbar button{height:48px;border-radius:12px;border:0;padding:0 16px;font-size:15px;font-weight:700}.selbar .p{background:#0F766E;color:#fff}.selbar .p:disabled{opacity:.4}.selbar .s{background:#E8E6DE;color:#1F2328}.selov{position:fixed;left:0;right:0;top:0;bottom:0;background:rgba(0,0,0,.4);z-index:40;display:flex;align-items:flex-end;justify-content:center}.selsh{width:100%;max-width:520px;background:#fff;border-radius:16px 16px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));max-height:70vh;overflow:auto}.selsh h2{font-size:17px;margin:0 0 8px}.selsh p{color:#5B636B;font-size:14px}.selg{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;border:0;background:transparent;text-align:left;font-size:16px;border-bottom:1px solid #EEECE4;padding:0 4px}.selg i{width:14px;height:14px;border-radius:50%;display:inline-block;flex:none}';
  document.head.appendChild(st);
  var _hm = headMain;
  headMain = function () {
    var h = _hm();
    if (S.view !== 'list' && S.view !== 'group') return h;
    if (S.sel) {
      var n = Object.keys(S.sel).length;
      return '<div class="hd"><h1>' + n + '件選択中</h1><div class="hi"><button class="selb" data-u="selcancel">キャンセル</button></div></div>' + h.slice(h.indexOf('<div class="sg3">'));
    }
    return h.replace('<div class="hi">', '<div class="hi"><button class="selb" data-u="selmode">選択</button>');
  };
  var _ab = addBlock;
  addBlock = function () { return S.sel ? '' : _ab(); };
  var _rw = rowU;
  rowU = function (t, o) {
    if (!S.sel || (o && o.showDone)) return _rw(t, o);
    var on = !!S.sel[t.id];
    var h = _rw(Object.assign({}, t, { subtasks: [] }), o);
    h = h.split('data-u="done"').join('data-u="selt"').split('data-u="open"').join('data-u="selt"');
    h = h.replace('<span class="cc"></span>', on ? '<span class="cc on">' + ic('check', 14, 3.5) + '</span>' : '<span class="cc"></span>');
    if (on) h = h.replace('<div class="r" ', '<div class="r sel" ');
    return h;
  };
  function selExtra() {
    if (!S.me || !S.sel || (S.view !== 'list' && S.view !== 'group')) return;
    var app = document.getElementById('app'); if (!app) return;
    var n = Object.keys(S.sel).length;
    var h = '<div style="height:88px"></div><div class="selbar"><span>' + n + '件選択中</span><button class="s" data-u="selall">すべて</button><button class="p" data-u="selgroup"' + (n ? '' : ' disabled') + '>グループに入れる</button></div>';
    if (S.gpick) {
      h += '<div class="selov" data-u="selclose"><div class="selsh" data-u="selnop"><h2>' + n + '件をグループに入れる</h2>' +
        (S.groups.length ? S.groups.map(function (g) { return '<button class="selg" data-u="selpick" data-id="' + esc(g.id) + '"><i style="background:' + GC[g.color] + '"></i>' + esc(g.name) + '</button>'; }).join('') : '<p>グループがありません。「グループ別」画面で作成できます。</p>') +
        '<button class="selg" data-u="selclose" style="justify-content:center;color:#5B636B">キャンセル</button></div></div>';
    }
    app.insertAdjacentHTML('beforeend', h);
  }
  var _rd = render;
  render = function () { _rd(); selExtra(); };
  function selApply(gid) {
    var g = grp(gid); if (!g || !S.sel) return;
    var ids = Object.keys(S.sel), added = 0;
    ids.forEach(function (id) {
      var t = findTask(id);
      if (!t || t.done) return;
      t.groups = t.groups || [];
      if (t.groups.indexOf(gid) >= 0) return;
      t.groups = t.groups.concat([gid]); added++;
      enqueue('upsert', { task: { id: t.id, title: t.title, due: t.due, assignee: t.assignee, private: t.private, repeat: t.repeat || null, groups: t.groups, subtasks: t.subtasks || [], notify: t.notify || [], notifyTo: t.notifyTo || 'assignee' } }).catch(failOp('保存できませんでした'));
    });
    S.sel = null; S.gpick = false; saveCache(); render();
    toast(added + '件を「' + g.name + '」に入れました' + (ids.length > added ? '（' + (ids.length - added) + '件は追加済み）' : ''));
  }
  var _ua = uact;
  uact = function (a, id, v, b) {
    if (a === 'selmode') { S.sel = {}; S.gpick = false; render(); return; }
    if (a === 'selcancel') { S.sel = null; S.gpick = false; render(); return; }
    if (a === 'selt') { if (S.sel) { if (S.sel[id]) delete S.sel[id]; else S.sel[id] = true; render(); } return; }
    if (a === 'selall') {
      if (!S.sel) return;
      var vis = S.tasks.filter(function (t) { return !t.done && visible(t); });
      var all = vis.length && vis.every(function (t) { return S.sel[t.id]; });
      S.sel = {}; if (!all) vis.forEach(function (t) { S.sel[t.id] = true; });
      render(); return;
    }
    if (a === 'selgroup') { if (S.sel && Object.keys(S.sel).length) { S.gpick = true; render(); } return; }
    if (a === 'selclose') { S.gpick = false; render(); return; }
    if (a === 'selnop') return;
    if (a === 'selpick') { selApply(id); return; }
    if (a === 'nav' || (a === 'tab' && v === 'cal')) { S.sel = null; S.gpick = false; }
    return _ua(a, id, v, b);
  };
})();
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-u]'); if (!b) return;
  uact(b.getAttribute('data-u'), b.getAttribute('data-id'), b.getAttribute('data-v'), b);
});
document.addEventListener('change', function (e) {
  var el = e.target, k = el.getAttribute && el.getAttribute('data-uchg');
  if (!k || !S.sheet || S.sheet.type !== 'task') return;
  var t = S.sheet.t; usync();
  if (k === 'nto') t.notifyTo = el.value;
  else if (k === 'assignee') t.assignee = el.value;
  else if (k === 'priv') { t.private = el.value === '1'; if (t.private) t.assignee = S.me.id; }
  render();
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && e.target.id === 'ug-name') { e.preventDefault(); ugSave(); }
});
render();

(function(){var st=document.createElement('style');st.textContent='.ta{display:block;width:100%;min-height:96px;border:1px solid #CFCCC2;border-radius:12px;padding:10px 14px;font-size:16px;font-family:inherit;line-height:1.5;resize:vertical;background:#fff;color:#1F2328}.icg{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}.ico{height:44px;border:1px solid #CFCCC2;border-radius:12px;background:#fff;font-size:22px;padding:0}.ico.auto{font-size:12px;color:#3E454C}.ico.on{border:2px solid #0F766E;background:#E6F3F1}.av2,.av3{overflow:hidden;line-height:1}.av2{font-size:15px}.av3{font-size:18px}';document.head.appendChild(st);})();
(function(){var st=document.createElement('style');st.textContent='*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html{-webkit-text-size-adjust:100%}body{margin:0;background:#F7F6F2;color:#1F2328;font-family:"Noto Sans JP","Hiragino Sans","Hiragino Kaku Gothic ProN",system-ui,sans-serif;line-height:1.5}#app{max-width:520px;margin:0 auto;min-height:100vh;padding-bottom:40px}button{font-family:inherit;cursor:pointer;color:inherit}input,select{font-family:inherit}h1{margin:0}.hd{display:flex;align-items:center;justify-content:space-between;padding:16px 8px 4px 20px}.hd h1{font-size:28px;line-height:1.3;font-weight:700}.hi{display:flex}.hi button,.ci{width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:#5B636B;border:0;background:transparent;padding:0}.sg3{margin:4px 16px 0;padding:3px;border-radius:12px;background:#E8E6DE;display:flex;gap:3px}.sg3 button{flex:1;height:44px;border-radius:10px;border:0;background:transparent;color:#4A525A;font-weight:500;font-size:14px}.sg3 button.on{background:#fff;color:#1F2328;font-weight:700}.addw{padding:8px 16px 0}.addr{display:flex;gap:8px;align-items:center}.addr input{flex:1;min-width:0;height:52px;border:1px solid #CFCCC2;border-radius:12px;padding:0 16px;font-size:17px;background:#fff;color:#1F2328}.plus{width:52px;height:52px;flex:none;border:0;border-radius:12px;background:#0F766E;color:#fff;display:flex;align-items:center;justify-content:center;padding:0}.plus.sm{width:44px;height:44px}.lnk{display:flex;align-items:center;min-height:40px;font-size:14px;font-weight:500;color:#0F766E;background:none;border:0;padding:0;text-align:left}.lnk.c{justify-content:center;min-height:44px}.lnk.red{color:#B42318;width:100%;margin-top:6px}.fr{padding:0 16px;display:flex;align-items:center;gap:8px;min-height:48px}.fr span{font-size:13px;color:#5B636B}.pill{height:44px;padding:0 16px;border-radius:22px;font-size:14px;border:1px solid #CFCCC2;background:#fff;color:#1F2328}.pill.on{border-color:#0F766E;background:#0F766E;color:#fff;font-weight:700}.sc2{padding:16px 16px 6px;font-size:13px;font-weight:700;color:#5B636B}.sc2.red{color:#B42318}.sc2.b{color:#1F2328;font-size:14px;padding-top:8px}.ls{background:#fff;border-top:1px solid #E4E2DA;border-bottom:1px solid #E4E2DA}.tk{border-bottom:1px solid #EFEDE6}.tk:last-child{border-bottom:0}.r{display:flex;align-items:center;gap:4px;padding:0 8px 0 4px;min-height:62px;background:#fff}.rc{width:44px;height:44px;flex:none;border:0;background:transparent;padding:0;display:flex;align-items:center;justify-content:center}.cc{width:24px;height:24px;border-radius:50%;border:2px solid #8A929A;display:flex;align-items:center;justify-content:center;color:#fff}.cc.on{background:#0F766E;border-color:#0F766E}.rb{flex:1;min-width:0;padding:10px 0;border:0;background:transparent;text-align:left;display:block}.rt{font-size:17px;line-height:1.4;color:#1F2328;word-break:break-word}.rm{font-size:13px;line-height:1.4;color:#5B636B}.rm.over{color:#B42318}.ra{display:flex;align-items:center;gap:6px;flex:none;padding:0 4px 0 2px}.av2,.av3{border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;flex:none;border:1.5px solid #5B636B;color:#3E454C}.av2{width:28px;height:28px;font-size:13px}.av3{width:36px;height:36px;font-size:15px}.lk{color:#5B636B;display:flex}.undo{border:0;background:transparent;color:#0F766E;font-weight:700;font-size:14px;min-height:44px;padding:0 8px}.sr{display:flex;align-items:center;gap:4px;padding:0 8px 0 40px;min-height:44px;border-top:1px solid #EFEDE6}.sc{width:44px;height:44px;flex:none;border:0;background:transparent;padding:0;display:flex;align-items:center;justify-content:center}.cs{width:20px;height:20px;border-radius:50%;border:2px solid #8A929A;display:flex;align-items:center;justify-content:center;color:#fff}.cs.on{background:#0F766E;border-color:#0F766E}.st{flex:1;font-size:15px;line-height:1.4}.st.dn{color:#5B636B}.foot{display:flex;justify-content:center;padding:12px 16px}.foot.l{display:block}.dash{width:100%;min-height:48px;border:1px dashed #8A929A;border-radius:12px;background:transparent;font-size:15px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:8px;color:#1F2328}.empty{padding:32px 16px;text-align:center;color:#5B636B;font-size:14px}.gh{display:flex;align-items:center;padding:12px 8px 6px 16px}.ghb{flex:1;display:flex;align-items:center;gap:8px;min-height:44px;border:0;background:transparent;padding:0;text-align:left;font-size:15px}.dot{width:10px;height:10px;border-radius:50%;display:inline-block;flex:none}.cn{color:#5B636B;font-size:14px}.gi{width:44px;height:44px;border:0;background:transparent;color:#5B636B;display:flex;align-items:center;justify-content:center;padding:0}.cn2{display:flex;align-items:center;gap:0;padding:8px 8px 0 12px}.cn2 b{font-size:17px;margin:0 4px}.sp{flex:1}.mw{display:flex;padding:3px;border-radius:12px;background:#E8E6DE;gap:3px}.mw button{width:44px;height:38px;border:0;border-radius:10px;background:transparent;font-size:14px;font-weight:500}.mw button.on{background:#fff;font-weight:700}.cg{display:grid;grid-template-columns:repeat(7,1fr);padding:4px 8px 0}.cwd{text-align:center;font-size:12px;color:#5B636B;padding:4px 0}.cwd.su{color:#B42318}.cwd.sat{color:#1D5FBF}.cdy{border:0;background:transparent;min-height:52px;padding:2px 0;display:flex;flex-direction:column;align-items:center}.dnum{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px}.cdy.dim .dnum{color:#8A929A}.dnum.td{border:1.5px solid #0F766E;color:#0F766E;font-weight:700}.dnum.sel{background:#0F766E;color:#fff;font-weight:700}.dts{display:flex;gap:3px;height:6px;margin-top:2px}.dts i{width:5px;height:5px;border-radius:50%;display:block}.lg{display:flex;gap:14px;padding:12px 16px 4px;font-size:12px;color:#5B636B;flex-wrap:wrap}.lg span{display:flex;align-items:center;gap:6px}.nthg{padding:16px;color:#5B636B;font-size:14px}.nt{padding:12px 20px;font-size:13px;color:#5B636B}.wd{display:flex;justify-content:space-between;padding:16px 16px 6px;font-size:13px;font-weight:700;color:#5B636B}.wd.td{color:#0F766E}.wc{font-weight:400}.hd2{display:flex;align-items:center;padding:16px 16px 4px 8px}.hd2 h1{font-size:22px;font-weight:700;flex:1;margin-left:4px}.cnt2{font-size:14px;color:#5B636B}.info{margin:16px;padding:14px 16px;border-radius:12px;background:#E1F0ED;color:#0B4F4A;font-size:14px;line-height:1.7}.info.warn{background:#FBEDEA;color:#8A1F14}.card{margin:12px 16px 0;background:#fff;border:1px solid #E4E2DA;border-radius:12px}.card.pad{padding:14px 16px}.card.nm{overflow:hidden}.mr{display:flex;align-items:center;gap:12px;padding:10px 16px;border-top:1px solid #E4E2DA}.mr:first-child{border-top:0}.mi{flex:1;min-width:0}.mn{font-size:16px}.me{font-size:13px;color:#5B636B;word-break:break-all}.mrole{font-size:13px;color:#5B636B}.rm2.tl{color:#0F766E}.rm2{border:0;background:transparent;color:#B42318;font-size:13px;min-height:44px}.lb{display:block;font-size:13px;font-weight:700;margin:12px 0 6px;color:#1F2328}.lb.b{margin:12px 16px 6px;font-size:14px}.in{width:100%;height:48px;border:1px solid #CFCCC2;border-radius:12px;padding:0 14px;font-size:16px;background:#fff;color:#1F2328}.in.big{margin:0 16px;width:calc(100% - 32px);height:52px;font-size:17px}.btn{width:100%;height:52px;border-radius:12px;border:0;background:#0F766E;color:#fff;font-size:16px;font-weight:700}.btn.ghost{background:#fff;color:#0F766E;border:1.5px solid #0F766E}.pg{position:fixed;inset:0;background:#F7F6F2;z-index:50;display:flex;flex-direction:column;max-width:520px;margin:0 auto}.ph{display:flex;align-items:center;padding:12px 8px 4px}.pt{flex:1;text-align:center;font-size:16px;font-weight:700}.sp44{width:44px;height:44px;display:block}.done2{border:0;background:transparent;color:#0F766E;font-weight:700;font-size:16px;min-width:44px;min-height:44px;padding:0 8px}.pb{flex:1;overflow-y:auto;padding-bottom:24px;-webkit-overflow-scrolling:touch}.pf{padding:12px 16px calc(16px + env(safe-area-inset-bottom));background:#F7F6F2}.ti{display:block;width:calc(100% - 32px);margin:8px 16px 0;height:56px;border:1.5px solid #0F766E;border-radius:12px;padding:0 14px;font-size:18px;font-weight:700;background:#fff;color:#1F2328}.hint{padding:8px 20px;font-size:13px;color:#5B636B;line-height:1.6}.hint.ni{padding:8px 0 0}.ch{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:15px}.cn3{font-size:13px;color:#5B636B}.bar{height:6px;border-radius:3px;background:#E8E6DE;margin-bottom:8px;overflow:hidden}.bar i{display:block;height:100%;background:#0F766E}.se{display:flex;align-items:center;gap:2px;border-top:1px solid #EFEDE6;min-height:48px}.se input{flex:1;min-width:0;border:0;background:transparent;font-size:16px;height:44px;color:#1F2328}.si{width:40px;height:44px;border:0;background:transparent;color:#5B636B;font-size:18px;display:flex;align-items:center;justify-content:center;padding:0}.sadd{display:flex;gap:8px;align-items:center;margin-top:8px}.sadd input{flex:1;min-width:0;height:44px;border:1px solid #CFCCC2;border-radius:12px;padding:0 14px;font-size:16px;background:#fff}.chs{display:flex;flex-wrap:wrap;gap:8px}.chs.sub,.wds.sub{margin:8px 0 8px 32px}.gch{display:inline-flex;align-items:center;gap:6px;height:44px;padding:0 14px;border-radius:22px;border:1px solid #CFCCC2;background:#fff;font-size:14px}.gch.on{background:#E1F0ED;border-color:#0F766E;font-weight:700;color:#0B4F4A}.gch.dashc{border-style:dashed;border-color:#8A929A;background:transparent}.sr2{position:relative;display:flex;align-items:center;gap:6px;min-height:56px;padding:0 14px 0 16px;border-top:1px solid #E4E2DA;color:#5B636B}.sr2:first-child{border-top:0}.sr2 .k{flex:1;color:#1F2328;font-size:16px}.sr2 .v{color:#0F766E;font-weight:700;font-size:15px;text-align:right}.ov,.ovs{position:absolute;inset:0;width:100%;height:100%;opacity:0;border:0;font-size:16px}.units{display:flex;gap:8px;padding:8px 16px 4px;justify-content:space-between}.units .pill{padding:0;flex:1}.step{display:flex;align-items:center;gap:12px;font-size:16px}.step button{width:44px;height:44px;border:1px solid #CFCCC2;border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center;padding:0}.step .n{font-size:22px;font-weight:700;min-width:32px;text-align:center}.wds{display:flex;gap:4px;justify-content:space-between}.wb{width:44px;height:44px;border-radius:50%;border:1px solid #CFCCC2;background:#fff;font-size:15px;padding:0}.wb.sq{width:40px;border-radius:8px}.wb.on{background:#0F766E;border-color:#0F766E;color:#fff;font-weight:700}.wb:disabled{opacity:.5}.dis{opacity:.55}.rad{display:flex;align-items:center;gap:12px;min-height:48px;border:0;background:transparent;width:100%;text-align:left;font-size:16px;padding:0}.rad i{width:22px;height:22px;border-radius:50%;border:2px solid #8A929A;display:block;flex:none}.rad.on i{border-color:#0F766E;background:radial-gradient(#0F766E 0 45%,transparent 50%)}.rad.on span{font-weight:700}.sw3{display:flex;align-items:center;justify-content:space-between;font-size:16px}.sw2{width:56px;height:32px;border-radius:16px;border:0;background:#8A929A;position:relative;padding:0}.sw2 i{position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:left .15s}.sw2.on{background:#0F766E}.sw2.on i{left:27px}.sg2{display:flex;padding:3px;border-radius:12px;background:#E8E6DE;gap:3px}.sg2 button{flex:1;height:44px;border:0;border-radius:10px;background:transparent;font-weight:700;color:#4A525A}.sg2 button.on{background:#fff;color:#1F2328}.cust{display:flex;gap:8px;margin-top:12px;align-items:center}.cust input,.cust select{height:44px;border:1px solid #CFCCC2;border-radius:10px;padding:0 10px;font-size:16px;background:#fff;min-width:0}.cust input{flex:1}.meta2{color:#5B636B;font-size:14px}.swg{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;padding:0 16px}.swg button{aspect-ratio:1;border-radius:12px;border:0;color:#fff;display:flex;align-items:center;justify-content:center;padding:0}.swg button.on{box-shadow:0 0 0 2px #fff,0 0 0 4px #1F2328}.ls.pv{margin:0 16px;border:1px solid #E4E2DA;border-radius:12px;overflow:hidden}.tok2{margin:12px 16px;padding:18px;border:1px dashed #0F766E;border-radius:12px;background:#fff;font-family:ui-monospace,Menlo,monospace;font-size:18px;word-break:break-all;user-select:all}.login2{padding:80px 24px 24px;max-width:420px;margin:0 auto}.login2 h1{font-size:32px;margin-bottom:8px}.login2 p{color:#5B636B;margin:0 0 16px}.login2 .in{margin-bottom:12px}.login2 .err{color:#B42318}.toast{position:fixed;left:50%;bottom:32px;transform:translateX(-50%);background:#1F2328;color:#fff;padding:12px 18px;border-radius:12px;font-size:14px;z-index:100;max-width:90%}';document.head.appendChild(st);})();
/* ui.js : 画面案どおりの表示（app.js の後に読み込み、表示まわりを上書きする） */
var IC = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 010 6.8M18 14.8c2 .6 3.2 2.3 3.5 5.2"/>',
  done: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  chev: '<path d="M9 5l7 7-7 7"/>',
  down: '<path d="M5 9l7 7 7-7"/>',
  up: '<path d="M5 15l7-7 7 7"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16l-1 4z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  prev: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>'
};
function ic(n, s, w) { return '<svg width="' + (s || 24) + '" height="' + (s || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + '</svg>'; }
function pdate(k) { return new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10)); }
function fmtMD(d) { return (d.getMonth() + 1) + '月' + d.getDate() + '日'; }
function fmtMDW(d) { return fmtMD(d) + '(' + WD[d.getDay()] + ')'; }
function hm(s) { return parseInt(s.slice(0, 2), 10) + ':' + s.slice(3, 5); }
S.gcol = S.gcol || {};
S.gsheet = null; S.sub = null; S.memForm = false;

function repText(r) {
  if (!r) return '';
  var n = r.interval || 1, s = '';
  if (r.unit === 'day') s = n === 1 ? '毎日' : n + '日ごと';
  else if (r.unit === 'week') {
    var w = (r.weekdays || []).slice().sort(function (a, b) { return ((a + 6) % 7) - ((b + 6) % 7); }).map(function (x) { return WD[x]; }).join('・');
    s = (n === 1 ? '毎週' : n + '週間ごと') + (w ? '(' + w + ')' : '');
  } else if (r.unit === 'month') {
    if (r.monthMode === 'last') s = (n === 1 ? '毎月' : n + 'か月ごと') + '末';
    else if (r.monthMode === 'nth') s = (n === 1 ? '毎月' : n + 'か月ごと') + (r.nth === -1 ? '最終' : '第' + r.nth) + WD[r.weekday] + '曜日';
    else s = n === 1 ? '毎月' + r.monthDay + '日' : n + 'か月ごと';
  } else s = n === 1 ? '毎年' : n + '年ごと';
  return s + (r.fromCompletion ? '（完了日から）' : '');
}

function barStyle(t) {
  var cs = (t.groups || []).map(grp).filter(Boolean).map(function (g) { return GC[g.color]; });
  if (!cs.length) return '';
  if (cs.length === 1) return 'background:linear-gradient(' + cs[0] + ',' + cs[0] + ') left/4px 100% no-repeat,#fff';
  var st = cs.map(function (c, i) { return c + ' ' + (i * 100 / cs.length) + '% ' + ((i + 1) * 100 / cs.length) + '%'; }).join(',');
  return 'background:linear-gradient(to bottom,' + st + ') left/4px 100% no-repeat,#fff';
}
function selfInitial(id) { return id === S.me.id ? '自' : initial(id); }
function dueText(t, hideToday) {
  if (!t.due) return '';
  var k = t.due.slice(0, 10), tm = t.due.length > 10 ? hm(t.due.slice(11, 16)) : '';
  if (k === ymd(new Date())) return hideToday ? tm : '今日' + (tm ? ' ' + tm : '');
  return fmtMD(pdate(k)) + (tm ? ' ' + tm : '');
}

function rowU(t, o) {
  o = o || {};
  var over = !t.done && t.due && dueDate(t) < new Date();
  var parts = [];
  if (o.showDone) {
    var x = t.doneAt ? new Date(t.doneAt) : null;
    if (x) parts.push('完了 ' + (ymd(x) === ymd(new Date()) ? '' : (x.getMonth() + 1) + '/' + x.getDate() + ' ') + x.getHours() + ':' + pad(x.getMinutes()));
    var orig = t.repeatOf ? findTask(t.repeatOf) : null;
    if (orig && orig.repeat) parts.push(repText(orig.repeat));
  } else {
    var dt = dueText(t, o.hideToday); if (dt) parts.push(dt);
    if (t.repeat) parts.push(repText(t.repeat));
    var subs = t.subtasks || [];
    if (subs.length) parts.push('サブタスク ' + subs.filter(function (s) { return s.done; }).length + '/' + subs.length);
    if (t.notify && t.notify.length) parts.push('通知' + t.notify.length + '件');
    if (o.gid) {
      var others = (t.groups || []).filter(function (id) { return id !== o.gid; }).map(grp).filter(Boolean).map(function (g) { return g.name; });
      if (others.length) parts.push('他のグループ: ' + others.join('・'));
    }
  }
  var meta = parts.length ? '<div class="rm' + (over ? ' over' : '') + '">' + esc(parts.join(' ・ ')) + '</div>' : '';
  var chk = t.done ? '<span class="cc on">' + ic('check', 14, 3.5) + '</span>' : '<span class="cc"></span>';
  var right = o.showDone ? '<button class="undo" data-u="done" data-id="' + esc(t.id) + '">元に戻す</button>' :
    '<span class="ra">' + (t.private ? '<span class="lk" aria-label="自分だけ">' + ic('lock', 16) + '</span>' : '') + (t.assignee ? '<span class="av2">' + esc(selfInitial(t.assignee)) + '</span>' : '') + '</span>';
  var h = '<div class="tk"><div class="r" style="' + (o.showDone ? '' : barStyle(t)) + '"><button class="rc" data-u="done" data-id="' + esc(t.id) + '" aria-label="' + (t.done ? '未完了に戻す' : '完了にする') + '">' + chk + '</button>' +
    (o.showDone ? '<div class="rb">' : '<button class="rb" data-u="open" data-id="' + esc(t.id) + '">') + '<div class="rt">' + esc(t.title) + '</div>' + meta + (o.showDone ? '</div>' : '</button>') + right + '</div>';
  if (!o.showDone && !t.done) (t.subtasks || []).forEach(function (s) {
    h += '<div class="sr"><button class="sc" data-u="sub" data-id="' + esc(t.id) + '" data-sid="' + esc(s.id) + '" aria-label="サブタスクを' + (s.done ? '未完了に戻す' : '完了にする') + '">' +
      (s.done ? '<span class="cs on">' + ic('check', 12, 3.5) + '</span>' : '<span class="cs"></span>') + '</button><div class="st' + (s.done ? ' dn' : '') + '">' + esc(s.title) + '</div></div>';
  });
  return h + '</div>';
}
function listU(arr, o) { return '<div class="ls">' + arr.map(function (t) { return rowU(t, o); }).join('') + '</div>'; }
function secU(label, cls) { return '<div class="sc2 ' + (cls || '') + '">' + label + '</div>'; }

function headMain() {
  var tabs = [['list', '期限別'], ['group', 'グループ別'], ['cal', 'カレンダー']];
  return '<div class="hd"><h1>タスク</h1><div class="hi"><button data-u="nav" data-v="members" aria-label="家族と共有の設定">' + ic('people') + '</button><button data-u="nav" data-v="done" aria-label="完了済みのタスクを見る">' + ic('done') + '</button></div></div>' +
    '<div class="sg3">' + tabs.map(function (x) { return '<button data-u="tab" data-v="' + x[0] + '"' + (S.view === x[0] ? ' class="on" aria-current="page"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>';
}
function addBlock() {
  return '<div class="addw"><div class="addr"><input id="newtitle" type="text" placeholder="タスクを追加" enterkeyhint="done" autocomplete="off"><button class="plus" data-u="add" aria-label="追加">' + ic('plus', 24, 2.5) + '</button></div>' +
    '<button class="lnk" data-u="newfull">期限・繰り返し・通知・グループを設定する（任意）</button></div>';
}
function filterRow() {
  return '<div class="fr"><span>表示</span><button class="pill' + (S.filter === 'all' ? ' on' : '') + '" data-u="filter" data-v="all" aria-pressed="' + (S.filter === 'all') + '">すべて</button><button class="pill' + (S.filter === 'mine' ? ' on' : '') + '" data-u="filter" data-v="mine" aria-pressed="' + (S.filter === 'mine') + '">自分の担当</button></div>';
}
function doneCount() { return S.tasks.filter(function (t) { return t.done && visible(t); }).length; }

function listView() {
  var now = new Date(), today = startOfDay(now);
  var g = { over: [], today: [], week: [], later: [], none: [] };
  S.tasks.filter(function (t) { return !t.done && visible(t); }).forEach(function (t) {
    var d = dueDate(t);
    if (!d) g.none.push(t);
    else if (d < now) g.over.push(t);
    else {
      var days = Math.floor((startOfDay(d) - today) / 86400000);
      if (days === 0) g.today.push(t); else if (days <= 6) g.week.push(t); else g.later.push(t);
    }
  });
  var names = [['over', '期限切れ', 'red'], ['today', '今日', ''], ['week', '今週', ''], ['later', 'それ以降', ''], ['none', '期限なし', '']];
  var h = headMain() + addBlock() + filterRow(), any = false;
  names.forEach(function (n) {
    var arr = g[n[0]]; if (!arr.length) return; any = true; arr.sort(byDue);
    h += secU(n[1] + ' ・ ' + arr.length, n[2]) + listU(arr, { hideToday: n[0] === 'today' });
  });
  if (!any) h += '<div class="empty">タスクはありません。上の欄から追加できます。</div>';
  h += '<div class="foot"><button class="lnk c" data-u="nav" data-v="done">完了済みを表示（' + doneCount() + '件）</button></div>';
  return h;
}
function groupView() {
  var items = S.tasks.filter(function (t) { return !t.done && visible(t); }), h = headMain() + addBlock() + filterRow();
  S.groups.forEach(function (g) {
    var arr = items.filter(function (t) { return (t.groups || []).indexOf(g.id) >= 0; });
    var col = !!S.gcol[g.id]; arr.sort(byDue);
    h += '<div class="gh"><button class="ghb" data-u="gcol" data-id="' + esc(g.id) + '" aria-expanded="' + !col + '"><i class="dot" style="background:' + GC[g.color] + '"></i><b>' + esc(g.name) + '</b><span class="cn">・ ' + arr.length + '</span></button>' +
      '<button class="gi" data-u="gedit" data-id="' + esc(g.id) + '" aria-label="グループを編集">' + ic('pen', 20) + '</button><button class="gi" data-u="gcol" data-id="' + esc(g.id) + '" aria-label="開閉">' + ic(col ? 'down' : 'up', 22) + '</button></div>';
    if (!col && arr.length) h += listU(arr, { gid: g.id });
  });
  var none = items.filter(function (t) { return !(t.groups || []).some(grp); });
  if (none.length) { none.sort(byDue); h += '<div class="gh"><div class="ghb"><b>グループなし</b><span class="cn">・ ' + none.length + '</span></div></div>' + listU(none); }
  h += '<div class="foot"><button class="dash" data-u="gnew">' + ic('plus', 20) + ' 新しいグループ</button></div>';
  return h;
}

function calMapU() {
  var m = {};
  S.tasks.forEach(function (t) { if (t.done || !t.due) return; var k = t.due.slice(0, 10); (m[k] = m[k] || []).push(t); });
  Object.keys(m).forEach(function (k) { m[k].sort(byDue); });
  return m;
}
function dotsU(items) {
  return items.slice(0, 3).map(function (t) { var g = (t.groups || []).map(grp).filter(Boolean)[0]; return '<i style="background:' + (g ? GC[g.color] : '#5B636B') + '"></i>'; }).join('');
}
function calView() {
  var c = S.cal, a = pdate(c.anchor), map = calMapU(), todayS = ymd(new Date());
  var h = headMain();
  var ws = new Date(a); ws.setDate(a.getDate() - ((a.getDay() + 6) % 7));
  var title;
  if (c.mode === 'month') title = a.getFullYear() + '年' + (a.getMonth() + 1) + '月';
  else { var we = new Date(ws); we.setDate(ws.getDate() + 6); title = (ws.getMonth() + 1) + '/' + ws.getDate() + '〜' + (we.getMonth() + 1) + '/' + we.getDate(); }
  h += '<div class="cn2"><button class="ci" data-u="cprev" aria-label="前へ">' + ic('prev') + '</button><b>' + title + '</b><button class="ci" data-u="cnext" aria-label="次へ">' + ic('next') + '</button><span class="sp"></span>' +
    '<div class="mw"><button data-u="cmode" data-v="month" class="' + (c.mode === 'month' ? 'on' : '') + '">月</button><button data-u="cmode" data-v="week" class="' + (c.mode === 'week' ? 'on' : '') + '">週</button></div></div>';
  var order = [1, 2, 3, 4, 5, 6, 0];
  h += '<div class="cg">' + order.map(function (i) { return '<div class="cwd' + (i === 0 ? ' su' : i === 6 ? ' sat' : '') + '">' + WD[i] + '</div>'; }).join('');
  function cell(d, dim) {
    var k = ymd(d), items = map[k] || [];
    return '<button class="cdy' + (dim ? ' dim' : '') + '" data-u="cday" data-v="' + k + '"><span class="dnum' + (k === c.sel ? ' sel' : '') + (k === todayS ? ' td' : '') + '">' + d.getDate() + '</span><span class="dts">' + dotsU(items) + '</span></button>';
  }
  if (c.mode === 'month') {
    var first = new Date(a.getFullYear(), a.getMonth(), 1), len = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate();
    var off = (first.getDay() + 6) % 7, rows = Math.ceil((off + len) / 7), start = new Date(first); start.setDate(1 - off);
    for (var i = 0; i < rows * 7; i++) { var d = new Date(start); d.setDate(start.getDate() + i); h += cell(d, d.getMonth() !== a.getMonth()); }
    h += '</div>';
    h += '<div class="lg">' + S.groups.map(function (g) { return '<span><i class="dot" style="background:' + GC[g.color] + '"></i>' + esc(g.name) + '</span>'; }).join('') + '</div>';
    var si = map[c.sel] || [];
    h += secU(fmtMDW(pdate(c.sel)) + ' ・ ' + si.length + '件');
    h += si.length ? listU(si) : '<div class="nthg">この日のタスクはありません</div>';
    h += '<div class="nt">期限のないタスクは、カレンダーには表示されません。</div>';
  } else {
    for (var j = 0; j < 7; j++) { var dd = new Date(ws); dd.setDate(ws.getDate() + j); h += cell(dd, false); }
    h += '</div>';
    for (var q = 0; q < 7; q++) {
      var d2 = new Date(ws); d2.setDate(ws.getDate() + q);
      var k2 = ymd(d2), its = map[k2] || [];
      h += '<div class="wd' + (k2 === todayS ? ' td' : '') + '"><span>' + (k2 === todayS ? '今日 ・ ' : '') + fmtMDW(d2) + '</span><span class="wc">' + (its.length ? its.length + '件' : 'タスクなし') + '</span></div>';
      if (its.length) h += listU(its);
    }
    h += '<div class="nt">期限のないタスクは、カレンダーには表示されません。</div>';
  }
  return h;
}

function doneView() {
  var now = new Date(), from = null;
  if (S.doneRange === 'week') { from = startOfDay(now); from.setDate(from.getDate() - 6); }
  if (S.doneRange === 'month') from = new Date(now.getFullYear(), now.getMonth(), 1);
  var arr = S.tasks.filter(function (t) { return t.done && visible(t) && (!from || (t.doneAt && new Date(t.doneAt) >= from)); });
  arr.sort(function (a, b) { return new Date(b.doneAt || 0) - new Date(a.doneAt || 0); });
  var h = '<div class="hd2"><button class="ci" data-u="nav" data-v="list" aria-label="戻る">' + ic('back') + '</button><h1>完了済み</h1><span class="cnt2">' + arr.length + '件</span></div>';
  h += '<div class="fr"><button class="pill' + (S.doneRange === 'all' ? ' on' : '') + '" data-u="range" data-v="all">すべて</button><button class="pill' + (S.doneRange === 'week' ? ' on' : '') + '" data-u="range" data-v="week">今週</button><button class="pill' + (S.doneRange === 'month' ? ' on' : '') + '" data-u="range" data-v="month">今月</button></div>';
  if (!arr.length) h += '<div class="empty">完了したタスクはありません。</div>';
  var last = null, buf = [];
  function flush() { if (buf.length) h += listU(buf, { showDone: true }); buf = []; }
  arr.forEach(function (t) {
    var d = t.doneAt ? new Date(t.doneAt) : null, k = d ? ymd(d) : '';
    if (k !== last) { flush(); h += secU(k === ymd(now) ? '今日' : d ? fmtMDW(d) : ''); last = k; }
    buf.push(t);
  });
  flush();
  h += '<div class="info">繰り返しのタスクは、完了するたびにここへ記録され、次回分が自動で作られます。</div>';
  return h;
}

function membersView() {
  var h = '<div class="hd2"><button class="ci" data-u="nav" data-v="list" aria-label="閉じる">' + ic('close') + '</button><h1>家族と共有</h1><span class="cnt2"></span></div>';
  h += '<div class="sc2 b">メンバー</div><div class="card nm">';
  S.members.forEach(function (m) {
    var you = m.id === S.me.id;
    h += '<div class="mr"><span class="av3">' + esc(you ? '自' : m.name.charAt(0)) + '</span><div class="mi"><div class="mn">' + esc(you ? '自分' : m.name) + '</div><div class="me">' + esc(m.email || 'メール未登録') + '</div></div><span class="mrole">' + (m.role === 'admin' ? '管理者' : '編集できる') + '</span>' +
      (S.me.role === 'admin' && m.id !== 'owner' ? '<button class="rm2 tl" data-u="reissue" data-id="' + esc(m.id) + '">再発行</button><button class="rm2" data-u="rmmember" data-id="' + esc(m.id) + '">削除</button>' : '') + '</div>';
  });
  h += '</div>';
  if (S.me.role === 'admin') {
    if (S.memForm) {
      h += '<div class="card pad"><label class="lb">名前</label><input class="in" id="m-name" placeholder="例: Aさん"><label class="lb">メールアドレス（通知用）</label><input class="in" id="m-email" placeholder="a@example.com" inputmode="email"><button class="btn" data-u="addmember" style="margin-top:16px">合言葉を発行</button></div>';
    } else h += '<div class="foot l"><button class="dash" data-u="memform">' + ic('plus', 20) + ' 家族の合言葉を発行する</button></div>';
  }
  h += '<div class="info"><b>共有のしくみ</b><br>・共有するタスクは、持ち主のGoogleドライブの1つのファイルに保存されます。家族は、自分の合言葉でアプリから編集できます。<br>・「自分だけに表示」のタスクは、その人専用の別ファイルに保存され、他の人には返されません。<br>・合言葉は家族ごとに別で、他の人に見せないでください。<br>・「全員」宛ての通知は、上のメールアドレスへ送られます（最大で約5分遅れます）。</div>';
  h += '<div class="foot l"><button class="btn ghost" data-u="logout">この端末からログアウト</button></div>';
  return h;
}

/* ---- タスクの詳細 / 追加 ---- */
function pg(title, left, right, body, foot) {
  return '<div class="pg"><div class="ph">' + left + '<div class="pt">' + title + '</div>' + right + '</div><div class="pb">' + body + '</div>' + (foot ? '<div class="pf">' + foot + '</div>' : '') + '</div>';
}
function hb(act, icon, label, v) { return '<button class="ci" data-u="' + act + '"' + (v ? ' data-v="' + v + '"' : '') + ' aria-label="' + label + '">' + ic(icon) + '</button>'; }
function setRow(label, value, act, v, extra) {
  return '<div class="sr2"><span class="k">' + label + '</span><span class="v">' + value + '</span>' + ic('chev', 18) + (act ? '<button class="ov" data-u="' + act + '"' + (v ? ' data-v="' + v + '"' : '') + ' aria-label="' + label + '"></button>' : '') + (extra || '') + '</div>';
}
function notifyLabels(t) { return (t.notify || []).slice().sort(function (a, b) { return b - a; }).map(nlabel).join('・'); }
function dueLabel(t) {
  if (!t.due) return 'なし';
  var k = t.due.slice(0, 10), d = pdate(k), tm = t.due.length > 10 ? ' ' + hm(t.due.slice(11, 16)) : '';
  return (k === ymd(new Date()) ? '今日' : fmtMDW(d)) + tm;
}
function taskPage() {
  var s = S.sheet, t = s.t, isNew = s.isNew;
  var body = '<input id="f-title" class="ti" type="text" value="' + esc(t.title) + '" placeholder="タスク名">';
  if (isNew) body += '<div class="hint">タスク名だけで追加できます。下の設定はすべて任意です。サブタスクは、追加後の詳細画面から入れられます。</div>';
  var subs = t.subtasks || [];
  if (!isNew) {
    var sd = subs.filter(function (x) { return x.done; }).length;
    body += '<div class="card pad"><div class="ch"><b>サブタスク</b><span class="cn3">' + (subs.length ? sd + ' / ' + subs.length : '') + '</span></div>';
    if (subs.length) body += '<div class="bar"><i style="width:' + Math.round(sd * 100 / subs.length) + '%"></i></div>';
    subs.forEach(function (x, i) {
      body += '<div class="se"><button class="sc" data-u="dsub" data-v="' + i + '" aria-label="完了を切り替え">' + (x.done ? '<span class="cs on">' + ic('check', 12, 3.5) + '</span>' : '<span class="cs"></span>') + '</button>' +
        '<input id="sub-' + i + '" type="text" value="' + esc(x.title) + '"><button class="si" data-u="promote" data-v="' + i + '" aria-label="独立したタスクに格上げ">↑</button><button class="si" data-u="delsub" data-v="' + i + '" aria-label="削除">' + ic('close', 18) + '</button></div>';
    });
    body += '<div class="sadd"><input id="f-newsub" type="text" placeholder="サブタスクを追加" value="' + esc(s.newsub || '') + '" enterkeyhint="done"><button class="plus sm" data-u="addsub" aria-label="追加">' + ic('plus', 22, 2.5) + '</button></div>' +
      '<div class="hint ni">すべて完了すると、このタスクも自動で完了します。↑で独立したタスクにできます。</div></div>';
  }
  body += '<div class="card pad"><div class="ch"><b>グループ</b><span class="cn3">複数選べます</span></div><div class="chs">' + S.groups.map(function (g) {
    var on = (t.groups || []).indexOf(g.id) >= 0;
    return '<button class="gch' + (on ? ' on' : '') + '" data-u="gt" data-id="' + esc(g.id) + '" aria-pressed="' + on + '">' + (on ? ic('check', 16, 2.5) : '') + '<i class="dot" style="background:' + GC[g.color] + '"></i>' + esc(g.name) + '</button>';
  }).join('') + '<button class="gch dashc" data-u="gnewt">' + ic('plus', 16, 2.5) + ' 新しいグループ</button></div></div>';
  var mem = S.members.map(function (m) { return '<option value="' + esc(m.id) + '"' + (m.id === (t.assignee || S.me.id) ? ' selected' : '') + '>' + esc(m.id === S.me.id ? '自分' : m.name) + '</option>'; }).join('');
  var asg = member(t.assignee || S.me.id);
  body += '<div class="card nm">' +
    setRow('期限', dueLabel(t), 'subp', 'due') +
    setRow('繰り返し', t.repeat ? esc(repText(t.repeat)) : 'なし', 'subp', 'repeat') +
    setRow('通知（メール）', (t.notify && t.notify.length) ? esc(notifyLabels(t)) : 'なし', 'subp', 'notify') +
    ((t.notify && t.notify.length) ? setRow('通知の宛先', t.notifyTo === 'all' ? '全員' : '担当者', '', '', '<select class="ovs" data-uchg="nto" aria-label="通知の宛先"><option value="assignee"' + (t.notifyTo !== 'all' ? ' selected' : '') + '>担当者</option><option value="all"' + (t.notifyTo === 'all' ? ' selected' : '') + '>全員</option></select>') : '') +
    setRow('担当者', esc((t.assignee || S.me.id) === S.me.id ? '自分' : (asg ? asg.name : '')), '', '', '<select class="ovs" data-uchg="assignee" aria-label="担当者"' + (t.private ? ' disabled' : '') + '>' + mem + '</select>') +
    setRow('公開範囲', t.private ? '自分だけ（非公開）' : '家族と共有', '', '', '<select class="ovs" data-uchg="priv" aria-label="公開範囲"><option value="0"' + (!t.private ? ' selected' : '') + '>家族と共有</option><option value="1"' + (t.private ? ' selected' : '') + '>自分だけ（非公開）</option></select>') +
    '</div>';
  var left = isNew ? hb('cancel', 'close', '閉じる') : hb('back', 'back', '戻る（保存）');
  var right = isNew ? '<span class="sp44"></span>' : hb('del', 'trash', '削除');
  var foot = isNew ? '<button class="btn" data-u="save">追加する</button>' : '<button class="btn" data-u="back">保存して一覧に戻る</button>';
  return pg(isNew ? 'タスクを追加' : 'タスクの詳細', left, right, body, foot);
}
function toggleSw(on, act) { return '<button class="sw2' + (on ? ' on' : '') + '" role="switch" aria-checked="' + on + '" data-u="' + act + '"><i></i></button>'; }
function repeatPage() {
  var t = S.sheet.t, r = t.repeat, u = r ? r.unit : 'none';
  var body = '<div class="units">' + [['none', 'なし'], ['day', '毎日'], ['week', '毎週'], ['month', '毎月'], ['year', '毎年']].map(function (x) { return '<button class="pill' + (u === x[0] ? ' on' : '') + '" data-u="runit" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
  if (r) {
    var unitTxt = { day: '日', week: '週間', month: 'か月', year: '年' }[r.unit];
    body += '<div class="card pad"><div class="ch"><b>間隔</b></div><div class="step"><button data-u="rint" data-v="-1" aria-label="減らす">' + ic('minus') + '</button><span class="n">' + r.interval + '</span><button data-u="rint" data-v="1" aria-label="増やす">' + ic('plus') + '</button><span>' + unitTxt + 'ごと</span></div></div>';
    var dis = r.fromCompletion ? ' dis' : '';
    if (r.unit === 'week') {
      body += '<div class="card pad' + dis + '"><div class="ch"><b>曜日（複数選べます）</b></div><div class="wds">' + [1, 2, 3, 4, 5, 6, 0].map(function (w) {
        return '<button class="wb' + ((r.weekdays || []).indexOf(w) >= 0 ? ' on' : '') + '" data-u="rwd" data-v="' + w + '"' + (r.fromCompletion ? ' disabled' : '') + '>' + WD[w] + '</button>';
      }).join('') + '</div>' + (r.fromCompletion ? '<div class="hint ni">数え直しがオンのため、曜日の指定は使われません。</div>' : '') + '</div>';
    }
    if (r.unit === 'month') {
      var dd = t.due ? parseInt(t.due.slice(8, 10), 10) : r.monthDay;
      function radio(v, label) { return '<button class="rad' + (r.monthMode === v ? ' on' : '') + '" data-u="rmode" data-v="' + v + '"' + (r.fromCompletion ? ' disabled' : '') + '><i></i><span>' + label + '</span></button>'; }
      body += '<div class="card pad' + dis + '"><div class="ch"><b>日の決め方</b></div>' + radio('date', '毎月 ' + dd + '日');
      body += radio('nth', '第' + (r.nth === -1 ? '最終' : r.nth) + WD[r.weekday] + '曜日などの曜日で指定');
      if (r.monthMode === 'nth') {
        body += '<div class="chs sub">' + [1, 2, 3, 4, -1].map(function (n) { return '<button class="pill' + (r.nth === n ? ' on' : '') + '" data-u="rnth" data-v="' + n + '">' + (n === -1 ? '最終' : '第' + n) + '</button>'; }).join('') + '</div>' +
          '<div class="wds sub">' + [1, 2, 3, 4, 5, 6, 0].map(function (w) { return '<button class="wb sq' + (r.weekday === w ? ' on' : '') + '" data-u="rnwd" data-v="' + w + '">' + WD[w] + '</button>'; }).join('') + '</div>';
      }
      body += radio('last', '月末') + '</div>';
    }
    body += '<div class="card pad"><div class="sw3"><b>完了日から数え直す</b>' + toggleSw(r.fromCompletion, 'rfromc') + '</div><div class="hint ni">オンにすると、曜日や日付の指定は使わず、完了した日から間隔を数えて次の期限を決めます。</div></div>';
    var today = ymd(new Date()), nd = '';
    try { nd = nextDue(t.due || today, r, today).slice(0, 10); } catch (e) {}
    body += '<div class="info"><b>次の期限の例</b><br>' + fmtMD(pdate(today)) + 'に完了すると、次の期限は <b>' + (nd ? fmtMDW(pdate(nd)) : '') + '</b> です。' +
      (r.fromCompletion ? '期限より遅れて完了しても、完了日から数え直します。' : '期限に遅れて完了した場合は、完了日より後で最初の該当日になります。') + '</div>';
    if (!t.due) body += '<div class="info warn">繰り返しには期限の日付が必要です。期限を入れてください。</div>';
  } else body += '<div class="hint">繰り返しなし</div>';
  return pg('繰り返し', hb('subclose', 'close', '閉じる'), '<button class="done2" data-u="subclose">完了</button>', body);
}
function notifyPage() {
  var t = S.sheet.t, sel = (t.notify || []).slice().sort(function (a, b) { return b - a; });
  var body = '<div class="hint">期限の何分・何時間・何日前かを、複数設定できます。' + (t.due ? '' : '<br>期限を入れると通知できます。') + (t.due && t.due.length <= 10 ? '<br>時刻がないときは、朝9:00を期限として計算します。' : '') + '</div>';
  body += '<div class="card pad"><div class="ch"><b>設定中の通知</b></div><div class="chs">' + (sel.length ? sel.map(function (m) { return '<button class="gch on" data-u="ntog" data-v="' + m + '">' + nlabel(m) + ' ' + ic('close', 14, 2.5) + '</button>'; }).join('') : '<span class="meta2">まだありません</span>') + '</div></div>';
  var rest = NP.filter(function (m) { return (t.notify || []).indexOf(m) < 0; });
  body += '<div class="card pad"><div class="ch"><b>通知を追加</b></div><div class="chs">' + rest.map(function (m) { return '<button class="gch dashc" data-u="ntog" data-v="' + m + '">' + ic('plus', 14, 2.5) + ' ' + nlabel(m) + '</button>'; }).join('') + '</div>' +
    '<div class="cust"><input id="u-ncount" type="number" min="1" max="999" inputmode="numeric" placeholder="数"><select id="u-nunit"><option value="1">分前</option><option value="60">時間前</option><option value="1440">日前</option></select><button class="plus sm" data-u="nadd2" aria-label="追加">' + ic('plus', 22, 2.5) + '</button></div></div>';
  body += '<div class="card pad"><div class="ch"><b>通知の宛先</b></div><div class="sg2"><button class="' + (t.notifyTo !== 'all' ? 'on' : '') + '" data-u="nto" data-v="assignee">担当者</button><button class="' + (t.notifyTo === 'all' ? 'on' : '') + '" data-u="nto" data-v="all">全員</button></div><div class="hint ni">自分だけに表示のタスクは、自分にだけ届きます。</div></div>';
  return pg('通知（メール）', hb('subclose', 'close', '閉じる'), '<button class="done2" data-u="subclose">完了</button>', body);
}
function duePage() {
  var t = S.sheet.t, d = t.due ? t.due.slice(0, 10) : '', tm = t.due && t.due.length > 10 ? t.due.slice(11, 16) : '';
  var body = '<div class="card pad"><label class="lb">日付</label><input class="in" type="date" id="f-date" value="' + esc(d) + '"><label class="lb">時刻（なしでも構いません）</label><input class="in" type="time" id="f-time" value="' + esc(tm) + '"></div>' +
    '<div class="foot l"><button class="btn ghost" data-u="dueclear">期限をなしにする</button></div>' + (t.repeat ? '<div class="hint">期限をなしにすると、繰り返しも解除されます。</div>' : '');
  return pg('期限', hb('subclose', 'close', '閉じる'), '<button class="done2" data-u="subclose">完了</button>', body);
}
function groupPage() {
  var g = S.gsheet.g;
  var sample = '<div class="r" style="background:linear-gradient(' + GC[g.color] + ',' + GC[g.color] + ') left/4px 100% no-repeat,#fff"><span class="rc"><span class="cc"></span></span><div class="rb"><div class="rt">洗濯機の槽洗浄</div><div class="rm">今日 9:00 ・ 1か月ごと</div></div></div>';
  var body = '<label class="lb b">グループ名</label><input class="in big" id="ug-name" type="text" value="' + esc(g.name) + '" placeholder="例: 家事">' +
    '<label class="lb b" style="margin-top:20px">色</label><div class="swg">' + GC.map(function (c, i) { return '<button data-u="gcolor2" data-v="' + i + '" class="' + (g.color === i ? 'on' : '') + '" style="background:' + c + '" aria-label="' + GN[i] + '">' + (g.color === i ? ic('check', 22, 3) : '') + '</button>'; }).join('') + '</div>' +
    '<div class="hint">12色から選べます。色は一覧の左端の帯と、カレンダーの点に使われます。</div><label class="lb b" style="margin-top:16px">表示例</label><div class="ls pv">' + sample + '</div>';
  var foot = '<button class="btn" data-u="gsave2">保存</button>' + (g.isNew ? '' : '<button class="lnk c red" data-u="gdel2">グループを削除（タスクは残ります）</button>');
  return pg(g.isNew ? 'グループを追加' : 'グループを編集', hb('gcancel', 'close', '閉じる'), '<span class="sp44"></span>', body, foot);
}
function tokenPage() {
  var s = S.sheet;
  return pg(esc(s.name) + 'さんの合言葉', '<span class="sp44"></span>', '<span class="sp44"></span>', '<div class="hint">この画面を閉じると、二度と表示できません。家族に伝えてください。</div><div class="tok2">' + esc(s.token) + '</div>', '<button class="btn" data-u="tokclose">閉じる</button>');
}
function overlayHtml() {
  var h = '';
  if (S.sheet) {
    if (S.sheet.type === 'token') h += tokenPage();
    else if (S.sub === 'repeat') h += repeatPage();
    else if (S.sub === 'notify') h += notifyPage();
    else if (S.sub === 'due') h += duePage();
    else h += taskPage();
  }
  if (S.gsheet) h += groupPage();
  return h;
}

function loginHtml() {
  return '<div class="login2"><h1>ToDo</h1><p>管理者から受け取った合言葉を入力してください。</p><input class="in" id="tok" type="password" autocomplete="off" placeholder="合言葉" value="' + (S.busy ? '' : esc(S.token)) + '">' +
    (S.loginErr ? '<p class="err">' + esc(S.loginErr) + '</p>' : '') + '<button class="btn" data-act="login">' + (S.busy ? '確認中…' : 'はじめる') + '</button></div>';
}

function usync() {
  if (!S.sheet || S.sheet.type !== 'task') return;
  var t = S.sheet.t, g = function (id) { return document.getElementById(id); };
  if (g('f-title')) t.title = g('f-title').value;
  (t.subtasks || []).forEach(function (s, i) { var e = g('sub-' + i); if (e) s.title = e.value; });
  if (g('f-newsub')) S.sheet.newsub = g('f-newsub').value;
  if (g('f-date')) {
    var d = g('f-date').value, tm = g('f-time') ? g('f-time').value : '';
    t.due = d ? (tm ? d + 'T' + tm : d) : null;
    if (!t.due) t.repeat = null;
  }
}
function syncSheet() { usync(); }
function ugsync() { var e = document.getElementById('ug-name'); if (e && S.gsheet) S.gsheet.g.name = e.value; }

function render() {
  var app = document.getElementById('app'); if (!app) return;
  var nt = document.getElementById('newtitle'), keep = nt ? nt.value : null;
  var pb = document.querySelector('.pb'), pbTop = pb ? pb.scrollTop : 0;
  var scrollY = window.scrollY;
  usync(); ugsync();
  var hadOverlay = !!document.querySelector('.pg');
  if (!S.me) { app.innerHTML = loginHtml() + (S.toast ? '<div class="toast">' + esc(S.toast) + '</div>' : ''); document.body.style.overflow = ''; return; }
  if (['list', 'group', 'cal', 'done', 'members'].indexOf(S.view) < 0) S.view = 'list';
  var body = S.view === 'list' ? listView() : S.view === 'group' ? groupView() : S.view === 'cal' ? calView() : S.view === 'done' ? doneView() : membersView();
  var ov = overlayHtml();
  app.innerHTML = body + ov + (S.toast ? '<div class="toast">' + esc(S.toast) + '</div>' : '');
  document.body.style.overflow = ov ? 'hidden' : '';
  var n2 = document.getElementById('newtitle'); if (n2 && keep) n2.value = keep;
  var pb2 = document.querySelector('.pb'); if (pb2 && hadOverlay) pb2.scrollTop = pbTop;
  if (!ov && scrollY) window.scrollTo(0, scrollY);
}

/* ---- グループの編集 ---- */
function ugOpen(id, forTask) {
  var g = id ? grp(id) : null;
  S.gsheet = { forTask: !!forTask, g: g ? { id: g.id, name: g.name, color: g.color, isNew: false } : { id: uuid(), name: '', color: 4, isNew: true } };
  render();
  var e = document.getElementById('ug-name'); if (e && !g) e.focus();
}
function ugSave() {
  ugsync();
  var g = S.gsheet.g, name = g.name.trim();
  if (!name) { toast('グループ名を入れてください'); return; }
  var ex = grp(g.id);
  if (ex) { ex.name = name; ex.color = g.color; } else S.groups.push({ id: g.id, name: name, color: g.color });
  if (S.gsheet.forTask && S.sheet && S.sheet.t) { S.sheet.t.groups = S.sheet.t.groups || []; if (S.sheet.t.groups.indexOf(g.id) < 0) S.sheet.t.groups.push(g.id); }
  S.gsheet = null; render(); saveCache();
  enqueue('group_save', { group: { id: g.id, name: name, color: g.color } }).catch(failOp('保存できませんでした'));
}
function ugDel() {
  var id = S.gsheet.g.id;
  if (!confirm('このグループを削除します。タスクは残ります。よろしいですか。')) return;
  S.gsheet = null;
  S.groups = S.groups.filter(function (x) { return x.id !== id; });
  S.tasks.forEach(function (t) { t.groups = (t.groups || []).filter(function (x) { return x !== id; }); });
  render(); saveCache();
  enqueue('group_remove', { id: id }).catch(failOp('削除できませんでした'));
}

/* ---- タスクの保存 ---- */
function newDraft(title) {
  return { id: uuid(), title: title || '', due: null, assignee: S.me.id, private: false, repeat: null, groups: [], subtasks: [], notify: [], notifyTo: 'assignee' };
}
function openSheet(id) {
  var t = findTask(id); if (!t) return;
  S.sub = null; S.sheet = { type: 'task', isNew: false, t: JSON.parse(JSON.stringify(t)) }; render();
}
function saveSheet() { return usave(); }
function usave() {
  usync();
  var s = S.sheet, t = s.t;
  t.title = (t.title || '').trim();
  if (!t.title) { toast('タスク名を入れてください'); return false; }
  if (t.repeat && !t.due) t.repeat = null;
  var ns = (s.newsub || '').trim();
  if (ns) t.subtasks = (t.subtasks || []).concat([{ id: uuid(), title: ns, done: false }]);
  t.subtasks = (t.subtasks || []).map(function (x) { return { id: x.id, title: x.title.trim(), done: !!x.done }; }).filter(function (x) { return x.title; });
  t.groups = (t.groups || []).filter(function (id) { return grp(id); });
  if (t.private) t.assignee = S.me.id;
  var payload = { id: t.id, title: t.title, due: t.due, assignee: t.assignee, private: t.private, repeat: t.repeat || null, groups: t.groups, subtasks: t.subtasks, notify: t.notify || [], notifyTo: t.notifyTo || 'assignee' };
  var local = findTask(t.id);
  if (!local) { local = Object.assign({ done: false, doneAt: null, createdAt: new Date().toISOString(), createdBy: S.me.id }, payload); S.tasks.push(local); }
  else Object.assign(local, payload);
  S.sheet = null; S.sub = null; render(); saveCache();
  enqueue('upsert', { task: payload }).catch(failOp('保存できませんでした'));
  if (t.subtasks.length && t.subtasks.every(function (x) { return x.done; }) && !local.done) toggleDone(local.id);
  return true;
}
function setRepUnit(u) {
  var t = S.sheet.t;
  if (u === 'none') { t.repeat = null; return; }
  if (!t.due) t.due = ymd(new Date());
  if (t.repeat && t.repeat.unit === u) return;
  var keep = t.repeat ? t.repeat.fromCompletion : false;
  t.repeat = defRep(u, t.due); t.repeat.fromCompletion = keep;
}

function addSub() {
  usync();
  var t = S.sheet.t, n = (S.sheet.newsub || '').trim();
  if (!n) return;
  t.subtasks = (t.subtasks || []).concat([{ id: uuid(), title: n, done: false }]);
  S.sheet.newsub = '';
  var e = document.getElementById('f-newsub'); if (e) e.value = '';
  render();
  e = document.getElementById('f-newsub'); if (e) { e.value = ''; e.focus(); }
}

function reissueMember(id) {
  var m = member(id);
  if (!confirm((m ? m.name : '') + 'さんの合言葉を新しくします。今の合言葉は使えなくなります。よろしいですか。')) return;
  enqueue('member_reissue', { id: id }).then(function (j) {
    S.sheet = { type: 'token', name: j.member.name, token: j.token }; render();
  }).catch(function (e) { toast('再発行できませんでした: ' + e.message); });
}

/* ---- 操作 ---- */
function uact(a, id, v, b) {
  var t = S.sheet && S.sheet.type === 'task' ? S.sheet.t : null;
  if (a === 'done') toggleDone(id);
  else if (a === 'open') openSheet(id);
  else if (a === 'sub') toggleSub(id, b.getAttribute('data-sid'));
  else if (a === 'add') addTask();
  else if (a === 'newfull') {
    var e = document.getElementById('newtitle'), ttl = e ? e.value.trim() : '';
    if (e) e.value = '';
    S.sub = null; S.sheet = { type: 'task', isNew: true, t: newDraft(ttl) }; render();
  }
  else if (a === 'nav') { S.view = v; window.scrollTo(0, 0); render(); }
  else if (a === 'tab') { S.view = v; render(); }
  else if (a === 'filter') { S.filter = v; render(); }
  else if (a === 'range') { S.doneRange = v; render(); }
  else if (a === 'gcol') { S.gcol[id] = !S.gcol[id]; render(); }
  else if (a === 'gnew') ugOpen(null, false);
  else if (a === 'gedit') ugOpen(id, false);
  else if (a === 'gnewt') { usync(); ugOpen(null, true); }
  else if (a === 'gcolor2') { ugsync(); S.gsheet.g.color = parseInt(v, 10); render(); }
  else if (a === 'gsave2') ugSave();
  else if (a === 'gdel2') ugDel();
  else if (a === 'gcancel') { S.gsheet = null; render(); }
  else if (a === 'cmode') { S.cal.mode = v; S.cal.anchor = S.cal.sel; render(); }
  else if (a === 'cprev') calMove(-1);
  else if (a === 'cnext') calMove(1);
  else if (a === 'cday') { S.cal.sel = v; S.cal.anchor = v; render(); }
  else if (a === 'memform') { S.memForm = true; render(); }
  else if (a === 'addmember') { addMember(); S.memForm = false; }
  else if (a === 'rmmember') removeMember(id);
  else if (a === 'reissue') reissueMember(id);
  else if (a === 'logout') logout();
  else if (a === 'tokclose') { S.sheet = null; render(); }
  else if (!t) return;
  else if (a === 'save') usave();
  else if (a === 'cancel') { S.sheet = null; S.sub = null; render(); }
  else if (a === 'back') { if (!usave()) return; }
  else if (a === 'del') { usync(); if (confirm('このタスクを削除します。よろしいですか。')) deleteTask(); }
  else if (a === 'finish') { var tid = t.id; if (usave() && !findTask(tid).done) toggleDone(tid); }
  else if (a === 'subp') { usync(); S.sub = v; render(); }
  else if (a === 'subclose') { usync(); S.sub = null; render(); }
  else if (a === 'dsub') { usync(); var sx = t.subtasks[parseInt(v, 10)]; if (sx) sx.done = !sx.done; render(); }
  else if (a === 'addsub') addSub();
  else if (a === 'delsub') { usync(); t.subtasks.splice(parseInt(v, 10), 1); render(); }
  else if (a === 'promote') { var pi = parseInt(v, 10); promoteSub(pi); }
  else if (a === 'gt') { usync(); var gl = t.groups = t.groups || [], gi = gl.indexOf(id); if (gi >= 0) gl.splice(gi, 1); else gl.push(id); render(); }
  else if (a === 'dueclear') { t.due = null; t.repeat = null; S.sub = null; render(); }
  else if (a === 'runit') { usync(); setRepUnit(v); render(); }
  else if (a === 'rint') { var r = t.repeat; r.interval = Math.max(1, Math.min(99, r.interval + parseInt(v, 10))); render(); }
  else if (a === 'rwd') { var r2 = t.repeat, w = parseInt(v, 10), wi = r2.weekdays.indexOf(w); if (wi >= 0) r2.weekdays.splice(wi, 1); else r2.weekdays.push(w); render(); }
  else if (a === 'rmode') { var r3 = t.repeat; r3.monthMode = v; if (v === 'date' && t.due) r3.monthDay = parseInt(t.due.slice(8, 10), 10); render(); }
  else if (a === 'rnth') { t.repeat.nth = parseInt(v, 10); render(); }
  else if (a === 'rnwd') { t.repeat.weekday = parseInt(v, 10); render(); }
  else if (a === 'rfromc') { t.repeat.fromCompletion = !t.repeat.fromCompletion; render(); }
  else if (a === 'ntog') {
    var nl = t.notify = t.notify || [], nm = parseInt(v, 10), ni = nl.indexOf(nm);
    if (ni >= 0) nl.splice(ni, 1); else nl.push(nm);
    nl.sort(function (x, y) { return x - y; }); render();
  }
  else if (a === 'nadd2') {
    var cnt = parseInt(document.getElementById('u-ncount').value, 10), unit = parseInt(document.getElementById('u-nunit').value, 10);
    if (!(cnt >= 1)) { toast('数を入れてください'); return; }
    var mins = cnt * unit;
    if (mins > 525600) { toast('長すぎます'); return; }
    var nl2 = t.notify = t.notify || [];
    if (nl2.indexOf(mins) < 0) nl2.push(mins);
    nl2.sort(function (x, y) { return x - y; }); render();
  }
  else if (a === 'nto') { t.notifyTo = v; render(); }
}
/* ---- 複数選択してグループに入れる ---- */
(function () {
  var st = document.createElement('style');
  st.textContent = '.hi button.selb{width:auto;padding:0 12px;font-size:15px;font-weight:700;color:#0F766E}.r.sel{background:#E6F2EF}.selbar{position:fixed;left:0;right:0;bottom:0;max-width:520px;margin:0 auto;display:flex;gap:8px;align-items:center;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #CFCCC2;z-index:30}.selbar span{flex:1;font-weight:600;font-size:15px}.selbar button{height:48px;border-radius:12px;border:0;padding:0 16px;font-size:15px;font-weight:700}.selbar .p{background:#0F766E;color:#fff}.selbar .p:disabled{opacity:.4}.selbar .s{background:#E8E6DE;color:#1F2328}.selov{position:fixed;left:0;right:0;top:0;bottom:0;background:rgba(0,0,0,.4);z-index:40;display:flex;align-items:flex-end;justify-content:center}.selsh{width:100%;max-width:520px;background:#fff;border-radius:16px 16px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));max-height:70vh;overflow:auto}.selsh h2{font-size:17px;margin:0 0 8px}.selsh p{color:#5B636B;font-size:14px}.selg{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;border:0;background:transparent;text-align:left;font-size:16px;border-bottom:1px solid #EEECE4;padding:0 4px}.selg i{width:14px;height:14px;border-radius:50%;display:inline-block;flex:none}';
  document.head.appendChild(st);
  var _hm = headMain;
  headMain = function () {
    var h = _hm();
    if (S.view !== 'list' && S.view !== 'group') return h;
    if (S.sel) {
      var n = Object.keys(S.sel).length;
      return '<div class="hd"><h1>' + n + '件選択中</h1><div class="hi"><button class="selb" data-u="selcancel">キャンセル</button></div></div>' + h.slice(h.indexOf('<div class="sg3">'));
    }
    return h.replace('<div class="hi">', '<div class="hi"><button class="selb" data-u="selmode">選択</button>');
  };
  var _ab = addBlock;
  addBlock = function () { return S.sel ? '' : _ab(); };
  var _rw = rowU;
  rowU = function (t, o) {
    if (!S.sel || (o && o.showDone)) return _rw(t, o);
    var on = !!S.sel[t.id];
    var h = _rw(Object.assign({}, t, { subtasks: [] }), o);
    h = h.split('data-u="done"').join('data-u="selt"').split('data-u="open"').join('data-u="selt"');
    h = h.replace('<span class="cc"></span>', on ? '<span class="cc on">' + ic('check', 14, 3.5) + '</span>' : '<span class="cc"></span>');
    if (on) h = h.replace('<div class="r" ', '<div class="r sel" ');
    return h;
  };
  function selExtra() {
    if (!S.me || !S.sel || (S.view !== 'list' && S.view !== 'group')) return;
    var app = document.getElementById('app'); if (!app) return;
    var n = Object.keys(S.sel).length;
    var h = '<div style="height:88px"></div><div class="selbar"><span>' + n + '件選択中</span><button class="s" data-u="selall">すべて</button><button class="p" data-u="selgroup"' + (n ? '' : ' disabled') + '>グループに入れる</button></div>';
    if (S.gpick) {
      h += '<div class="selov" data-u="selclose"><div class="selsh" data-u="selnop"><h2>' + n + '件をグループに入れる</h2>' +
        (S.groups.length ? S.groups.map(function (g) { return '<button class="selg" data-u="selpick" data-id="' + esc(g.id) + '"><i style="background:' + GC[g.color] + '"></i>' + esc(g.name) + '</button>'; }).join('') : '<p>グループがありません。「グループ別」画面で作成できます。</p>') +
        '<button class="selg" data-u="selclose" style="justify-content:center;color:#5B636B">キャンセル</button></div></div>';
    }
    app.insertAdjacentHTML('beforeend', h);
  }
  var _rd = render;
  render = function () { _rd(); selExtra(); };
  function selApply(gid) {
    var g = grp(gid); if (!g || !S.sel) return;
    var ids = Object.keys(S.sel), added = 0;
    ids.forEach(function (id) {
      var t = findTask(id);
      if (!t || t.done) return;
      t.groups = t.groups || [];
      if (t.groups.indexOf(gid) >= 0) return;
      t.groups = t.groups.concat([gid]); added++;
      enqueue('upsert', { task: { id: t.id, title: t.title, due: t.due, assignee: t.assignee, private: t.private, repeat: t.repeat || null, groups: t.groups, subtasks: t.subtasks || [], notify: t.notify || [], notifyTo: t.notifyTo || 'assignee' } }).catch(failOp('保存できませんでした'));
    });
    S.sel = null; S.gpick = false; saveCache(); render();
    toast(added + '件を「' + g.name + '」に入れました' + (ids.length > added ? '（' + (ids.length - added) + '件は追加済み）' : ''));
  }
  var _ua = uact;
  uact = function (a, id, v, b) {
    if (a === 'selmode') { S.sel = {}; S.gpick = false; render(); return; }
    if (a === 'selcancel') { S.sel = null; S.gpick = false; render(); return; }
    if (a === 'selt') { if (S.sel) { if (S.sel[id]) delete S.sel[id]; else S.sel[id] = true; render(); } return; }
    if (a === 'selall') {
      if (!S.sel) return;
      var vis = S.tasks.filter(function (t) { return !t.done && visible(t); });
      var all = vis.length && vis.every(function (t) { return S.sel[t.id]; });
      S.sel = {}; if (!all) vis.forEach(function (t) { S.sel[t.id] = true; });
      render(); return;
    }
    if (a === 'selgroup') { if (S.sel && Object.keys(S.sel).length) { S.gpick = true; render(); } return; }
    if (a === 'selclose') { S.gpick = false; render(); return; }
    if (a === 'selnop') return;
    if (a === 'selpick') { selApply(id); return; }
    if (a === 'nav' || (a === 'tab' && v === 'cal')) { S.sel = null; S.gpick = false; }
    return _ua(a, id, v, b);
  };
})();
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-u]'); if (!b) return;
  uact(b.getAttribute('data-u'), b.getAttribute('data-id'), b.getAttribute('data-v'), b);
});
document.addEventListener('change', function (e) {
  var el = e.target, k = el.getAttribute && el.getAttribute('data-uchg');
  if (!k || !S.sheet || S.sheet.type !== 'task') return;
  var t = S.sheet.t; usync();
  if (k === 'nto') t.notifyTo = el.value;
  else if (k === 'assignee') t.assignee = el.value;
  else if (k === 'priv') { t.private = el.value === '1'; if (t.private) t.assignee = S.me.id; }
  render();
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && e.target.id === 'ug-name') { e.preventDefault(); ugSave(); }
});
render();

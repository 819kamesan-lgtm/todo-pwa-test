var API = 'https://script.google.com/macros/s/AKfycbwbLA48XbVexc7t7C1JdutFPpu26H6A7RWu_Fqzkv4Ch-lsjrVxFFbXKjJTWmxveLTH/exec';
var S = { token: '', me: null, tasks: [], members: [], groups: [], gview: 'due', view: 'list', filter: 'all', doneRange: 'all', sheet: null, toast: '', busy: false, loginErr: '' };
try { S.token = localStorage.getItem('todo_token') || ''; } catch (e) {}

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function dueDate(t) { if (!t.due) return null; return t.due.length > 10 ? new Date(t.due) : new Date(t.due + 'T23:59:00'); }
function hasTime(t) { return t.due && t.due.length > 10; }
function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
var WD = ['日', '月', '火', '水', '木', '金', '土'];
function fmtDue(t) {
  var d = dueDate(t); if (!d) return '';
  var s = (d.getMonth() + 1) + '/' + d.getDate() + '(' + WD[d.getDay()] + ')';
  if (hasTime(t)) s += ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  return s;
}
var GC = ['#C62828', '#C2410C', '#A16207', '#5F7F0E', '#2E7D4F', '#0F766E', '#0E7490', '#1D5FBF', '#4338CA', '#7E3FBF', '#BE185D', '#5B636B'];
var GN = ['レッド', 'オレンジ', 'アンバー', 'ライム', 'グリーン', 'ティール', 'シアン', 'ブルー', 'インディゴ', 'パープル', 'ピンク', 'グレー'];
function grp(id) { for (var i = 0; i < S.groups.length; i++) if (S.groups[i].id === id) return S.groups[i]; return null; }
function gdot(c) { return '<i class="gdot" style="background:' + (GC[c] || GC[11]) + '"></i>'; }
function byDue(a, b) { var x = dueDate(a), y = dueDate(b); return (x ? x.getTime() : 9e15) - (y ? y.getTime() : 9e15); }
(function () {
  var st = document.createElement('style');
  st.textContent = '.tg{border-bottom:1px solid var(--line)}.tg:last-child{border-bottom:0}.tg .row{border-bottom:0}' +
    '.srow{display:flex;align-items:center;gap:8px;padding:0 12px 6px 60px;font-size:15px}' +
    '.schk{width:40px;height:36px;margin-left:-8px;flex:none;border:0;background:transparent;display:flex;align-items:center;justify-content:center}' +
    '.schk i{width:20px;height:20px;border-radius:50%;border:2px solid var(--sub);display:flex;align-items:center;justify-content:center;font-style:normal;color:#fff;font-size:12px}' +
    '.schk.done i{background:var(--green);border-color:var(--green)}.sdone{color:var(--sub);text-decoration:line-through}' +
    '.gdot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:baseline}' +
    '.gc{display:inline-block;margin-left:8px;white-space:nowrap}' +
    '.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.chips button{height:36px;padding:0 12px;border:1px solid var(--line);border-radius:18px;background:#fff;font-size:14px}.chips button.on{border-color:var(--ink);background:#EFEDE6;font-weight:700}' +
    '.swatch{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-top:6px}.swatch button{height:44px;border-radius:50%;border:3px solid transparent;padding:0;color:#fff;font-size:18px}.swatch button.on{border-color:var(--ink);box-shadow:inset 0 0 0 2px #fff}' +
    '.subedit{display:flex;gap:6px;margin-top:6px}.subedit input{flex:1;min-width:0}.subedit button{width:48px;height:48px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--red)}' +
    '.link{height:44px;border:0;background:transparent;color:var(--blue);font-weight:700;padding:0}';
  document.head.appendChild(st);
})();
function member(id) { for (var i = 0; i < S.members.length; i++) if (S.members[i].id === id) return S.members[i]; return null; }
function initial(id) { var m = member(id); return m ? m.name.charAt(0) : '?'; }
function toast(msg) { S.toast = msg; render(); setTimeout(function () { if (S.toast === msg) { S.toast = ''; render(); } }, 3000); }

function api(action, extra) {
  var body = JSON.stringify(Object.assign({ token: S.token, action: action }, extra || {}));
  return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body })
    .then(function (r) { return r.json(); })
    .then(function (j) { if (!j.ok) { var e = new Error(j.error || 'error'); e.code = j.error; throw e; } return j; });
}
var Q = Promise.resolve(), pendingN = 0;
function enqueue(action, extra) {
  pendingN++;
  var p = Q.then(function () { return api(action, extra); });
  Q = p.catch(function () {}).then(function () { pendingN--; });
  return p;
}
function uuid() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
}
function saveCache() {
  try { localStorage.setItem('todo_cache', JSON.stringify({ me: S.me, tasks: S.tasks, members: S.members, groups: S.groups })); } catch (e) {}
}
function load(silent, force) {
  if (silent && !force && pendingN > 0) return Promise.resolve();
  return enqueue('load').then(function (j) {
    if (pendingN > 1 && !force) return;
    S.me = j.me; S.tasks = j.tasks; S.members = j.members; S.groups = j.groups || []; S.loginErr = '';
    saveCache(); render();
  }).catch(function (e) {
    if (e.code === 'auth') { S.me = null; S.loginErr = '合言葉が正しくありません。'; try { localStorage.removeItem('todo_cache'); } catch (x) {} render(); }
    else if (!silent) { toast('読み込めませんでした: ' + e.message); }
  });
}
function login() {
  var v = document.getElementById('tok').value.trim();
  if (!v) return;
  S.token = v;
  try { localStorage.setItem('todo_token', v); } catch (e) {}
  S.busy = true; render();
  load().then(function () { S.busy = false; render(); });
}
function logout() { S.token = ''; S.me = null; try { localStorage.removeItem('todo_token'); localStorage.removeItem('todo_cache'); } catch (e) {} render(); }

function parseD(s) { return Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)); }
function fmtD(ms) { var d = new Date(ms); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
function dim(y, m) { return new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); }
function addMon(ms, n) {
  var d = new Date(ms), mm = d.getUTCMonth() + n;
  var y = d.getUTCFullYear() + Math.floor(mm / 12), m = ((mm % 12) + 12) % 12;
  return Date.UTC(y, m, Math.min(d.getUTCDate(), dim(y, m)));
}
function cands(D, r, n, k) {
  var DAY = 86400000, d = new Date(D);
  if (r.unit === 'day') return [D + k * n * DAY];
  if (r.unit === 'week') {
    var start = D - ((d.getUTCDay() + 6) % 7) * DAY;
    var wds = r.weekdays.length ? r.weekdays : [d.getUTCDay()];
    return wds.map(function (w) { return (w + 6) % 7; }).sort(function (a, b) { return a - b; })
      .map(function (o) { return start + (k * n * 7 + o) * DAY; });
  }
  if (r.unit === 'year') return [addMon(D, 12 * n * k)];
  var b = new Date(addMon(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1), n * k));
  var y = b.getUTCFullYear(), m = b.getUTCMonth(), len = dim(y, m);
  if (r.monthMode === 'last') return [Date.UTC(y, m, len)];
  if (r.monthMode === 'nth') {
    if (r.nth === -1) {
      var lastDow = new Date(Date.UTC(y, m, len)).getUTCDay();
      return [Date.UTC(y, m, len - ((lastDow - r.weekday + 7) % 7))];
    }
    var firstDow = new Date(Date.UTC(y, m, 1)).getUTCDay();
    return [Date.UTC(y, m, 1 + ((r.weekday - firstDow + 7) % 7) + 7 * (r.nth - 1))];
  }
  return [Date.UTC(y, m, Math.min(r.monthDay, len))];
}
function nextDue(due, r, today) {
  var DAY = 86400000, date = due.slice(0, 10), time = due.length > 10 ? due.slice(10) : '';
  var D = parseD(date), T = parseD(today), n = r.interval, out = null;
  if (r.fromCompletion) {
    out = r.unit === 'day' ? T + n * DAY : r.unit === 'week' ? T + 7 * n * DAY : addMon(T, r.unit === 'month' ? n : 12 * n);
  } else {
    var ref = Math.max(D, T);
    for (var k = 0; k < 3000 && out === null; k++) {
      var cs = cands(D, r, n, k);
      for (var i = 0; i < cs.length; i++) if (cs[i] > ref) { out = cs[i]; break; }
    }
  }
  return out === null ? due : fmtD(out) + time;
}
function findTask(id) { for (var i = 0; i < S.tasks.length; i++) if (S.tasks[i].id === id) return S.tasks[i]; return null; }
function failOp(msg) { return function (e) { toast(msg + ': ' + e.message); load(true, true); }; }
function addTask() {
  var inp = document.getElementById('newtitle');
  var title = inp.value.trim(); if (!title) return;
  var now = new Date().toISOString();
  var t = { id: uuid(), title: title, due: null, assignee: S.me.id, private: false, done: false, doneAt: null, createdAt: now, createdBy: S.me.id, repeat: null };
  S.tasks.push(t); inp.value = ''; render(); saveCache();
  enqueue('upsert', { task: { id: t.id, title: title, assignee: S.me.id, private: false } }).catch(failOp('追加できませんでした'));
}
function toggleDone(id) {
  var t = findTask(id); if (!t) return;
  var now = new Date();
  if (!t.done && t.repeat && t.due) {
    var hist = Object.assign({}, t, { id: uuid(), repeat: null, done: true, doneAt: now.toISOString(), repeatOf: t.id, subtasks: (t.subtasks || []).map(function (s) { return { id: s.id, title: s.title, done: true }; }) });
    S.tasks.push(hist);
    t.due = nextDue(t.due, t.repeat, ymd(now));
    t.subtasks = (t.subtasks || []).map(function (s) { return { id: s.id, title: s.title, done: false }; });
    render(); saveCache();
    toast('完了しました。次は ' + fmtDue(t) + ' です');
    enqueue('complete', { id: id, done: true, today: ymd(now), histId: hist.id }).catch(failOp('更新できませんでした'));
    return;
  }
  if (t.done && t.repeatOf) {
    var o = findTask(t.repeatOf);
    if (o && o.repeat) {
      o.due = t.due;
      S.tasks = S.tasks.filter(function (x) { return x.id !== t.id; });
      render(); saveCache(); toast('元に戻しました');
      enqueue('complete', { id: id, done: false }).catch(failOp('更新できませんでした'));
      return;
    }
  }
  t.done = !t.done; t.doneAt = t.done ? now.toISOString() : null;
  (t.subtasks || []).forEach(function (s) { s.done = t.done; });
  render(); saveCache();
  enqueue('complete', { id: id, done: t.done, today: ymd(now) }).catch(failOp('更新できませんでした'));
}
var NP = [0, 10, 30, 60, 180, 1440, 2880, 10080];
function nlabel(m) {
  if (m === 0) return '期限の時刻';
  if (m % 1440 === 0) return (m / 1440) + '日前';
  if (m % 60 === 0) return (m / 60) + '時間前';
  return m + '分前';
}
function notifyHtml(t) {
  var sel = t.notify || [];
  var all = NP.concat(sel.filter(function (x) { return NP.indexOf(x) < 0; })).sort(function (a, b) { return a - b; });
  var h = '<label class="f">通知（メール）</label>';
  if (!t.due) h += '<div class="meta" style="margin-bottom:4px">期限を入れると通知できます</div>';
  h += '<div class="chips">' + all.map(function (m) {
    return '<button type="button" data-act="ntoggle" data-v="' + m + '" class="' + (sel.indexOf(m) >= 0 ? 'on' : '') + '">' + nlabel(m) + '</button>';
  }).join('') + '</div>';
  h += '<div class="subedit"><input type="number" id="f-ncount" min="1" max="999" placeholder="数" style="flex:none;width:80px;height:48px;padding:0 12px;border:1px solid var(--line);border-radius:10px;font:inherit">' +
    '<select id="f-nunit"><option value="1">分前</option><option value="60">時間前</option><option value="1440">日前</option></select>' +
    '<button type="button" data-act="nadd" style="color:var(--blue);font-size:22px" aria-label="通知を追加">＋</button></div>';
  if (sel.length) {
    h += '<label class="f">通知の宛先</label><select id="f-nto"><option value="assignee"' + (t.notifyTo !== 'all' ? ' selected' : '') + '>担当者</option><option value="all"' + (t.notifyTo === 'all' ? ' selected' : '') + '>家族全員</option></select>';
    h += '<div class="meta" style="margin-top:4px">自分だけに表示のタスクは、自分にだけ届きます。' + (t.due && t.due.length <= 10 ? '時刻がないときは、朝9:00を期限として計算します。' : '') + '</div>';
  }
  return h;
}
function toggleSub(id, sid) {
  var t = findTask(id); if (!t || t.done) return;
  var s = (t.subtasks || []).filter(function (x) { return x.id === sid; })[0]; if (!s) return;
  s.done = !s.done; render(); saveCache();
  enqueue('subtask', { id: id, sid: sid, done: s.done }).catch(failOp('更新できませんでした'));
  if (s.done && t.subtasks.every(function (x) { return x.done; })) toggleDone(id);
}
function openGroup(id) {
  var g = id ? grp(id) : null;
  S.sheet = { type: 'group', g: g ? { id: g.id, name: g.name, color: g.color, isNew: false } : { id: uuid(), name: '', color: 7, isNew: true } };
  render();
}
function syncGroup() { var e = document.getElementById('g-name'); if (e && S.sheet && S.sheet.type === 'group') S.sheet.g.name = e.value; }
function saveGroup() {
  syncGroup();
  var g = S.sheet.g, name = g.name.trim();
  if (!name) { toast('グループ名を入れてください'); return; }
  var ex = grp(g.id);
  if (ex) { ex.name = name; ex.color = g.color; } else S.groups.push({ id: g.id, name: name, color: g.color });
  S.sheet = null; render(); saveCache();
  enqueue('group_save', { group: { id: g.id, name: name, color: g.color } }).catch(failOp('保存できませんでした'));
}
function deleteGroup() {
  var id = S.sheet.g.id;
  if (!confirm('このグループを削除します。タスクは残ります。よろしいですか。')) return;
  S.sheet = null;
  S.groups = S.groups.filter(function (x) { return x.id !== id; });
  S.tasks.forEach(function (t) { t.groups = (t.groups || []).filter(function (x) { return x !== id; }); });
  render(); saveCache();
  enqueue('group_remove', { id: id }).catch(failOp('削除できませんでした'));
}
function addSub() {
  syncSheet();
  var t = S.sheet.t, n = (S.sheet.newsub || '').trim();
  if (!n) return;
  t.subtasks = (t.subtasks || []).concat([{ id: uuid(), title: n, done: false }]);
  S.sheet.newsub = ''; render();
  var e = document.getElementById('f-newsub'); if (e) e.focus();
}
function promoteSub(i) {
  syncSheet();
  var t = S.sheet.t, s = (t.subtasks || [])[i], real = findTask(t.id);
  if (!s || !real || !s.title.trim()) return;
  var nt = { id: uuid(), title: s.title.trim(), due: null, assignee: real.assignee || S.me.id, private: !!real.private, done: false, doneAt: null, createdAt: new Date().toISOString(), createdBy: S.me.id, repeat: null, groups: (real.groups || []).slice(), subtasks: [] };
  S.tasks.push(nt);
  t.subtasks.splice(i, 1);
  real.subtasks = (real.subtasks || []).filter(function (x) { return x.id !== s.id; });
  saveCache(); toast('タスクに格上げしました');
  enqueue('upsert', { task: { id: nt.id, title: nt.title, assignee: nt.assignee, private: nt.private, groups: nt.groups, subtasks: [] } }).catch(failOp('格上げできませんでした'));
  enqueue('upsert', { task: { id: real.id, title: real.title, due: real.due, assignee: real.assignee, private: real.private, repeat: real.repeat || null, groups: real.groups || [], subtasks: real.subtasks } }).catch(failOp('格上げできませんでした'));
}
function openSheet(id) {
  var t = null; for (var i = 0; i < S.tasks.length; i++) if (S.tasks[i].id === id) t = S.tasks[i];
  if (!t) return;
  S.sheet = { type: 'task', t: JSON.parse(JSON.stringify(t)) }; render();
}
function defRep(u, due) {
  var dd = due ? parseInt(due.slice(8, 10), 10) : 1;
  var wd = due ? new Date(due.slice(0, 10) + 'T00:00:00').getDay() : 0;
  return { unit: u, interval: 1, weekdays: [], monthMode: 'date', monthDay: dd, nth: 1, weekday: wd, fromCompletion: false };
}
function syncSheet() {
  var g = function (id) { return document.getElementById(id); };
  if (!S.sheet || S.sheet.type !== 'task' || !g('f-title')) return;
  var t = S.sheet.t;
  t.title = g('f-title').value;
  var d = g('f-date').value, tm = g('f-time').value;
  t.due = d ? (tm ? d + 'T' + tm : d) : null;
  t.assignee = g('f-assignee').value;
  t.private = g('f-private').checked;
  (t.subtasks || []).forEach(function (s, i) { var e = g('sub-' + i); if (e) s.title = e.value; });
  if (g('f-newsub')) S.sheet.newsub = g('f-newsub').value;
  if (g('f-nto')) t.notifyTo = g('f-nto').value;
  var u = g('f-rep').value;
  if (u === 'none') { t.repeat = null; return; }
  var same = t.repeat && t.repeat.unit === u;
  var r = same ? t.repeat : defRep(u, t.due);
  if (g('f-int')) r.interval = Math.max(1, Math.min(99, parseInt(g('f-int').value, 10) || 1));
  if (same) {
    if (g('f-mmode')) r.monthMode = g('f-mmode').value;
    if (g('f-mday')) r.monthDay = Math.max(1, Math.min(31, parseInt(g('f-mday').value, 10) || 1));
    if (g('f-nth')) r.nth = parseInt(g('f-nth').value, 10);
    if (g('f-nwd')) r.weekday = parseInt(g('f-nwd').value, 10);
    if (g('f-fromc')) r.fromCompletion = g('f-fromc').checked;
  }
  t.repeat = r;
}
function repText(r) {
  if (!r) return '';
  var n = r.interval || 1, s = '';
  if (r.unit === 'day') s = n === 1 ? '毎日' : n + '日ごと';
  else if (r.unit === 'week') {
    var w = (r.weekdays || []).slice().sort(function (a, b) { return a - b; }).map(function (x) { return WD[x]; }).join('・');
    s = (n === 1 ? '毎週' : n + '週ごと') + (w ? '(' + w + ')' : '');
  } else if (r.unit === 'month') {
    s = n === 1 ? '毎月' : n + 'か月ごと';
    if (r.monthMode === 'last') s += '末';
    else if (r.monthMode === 'nth') s += (r.nth === -1 ? '最終' : '第' + r.nth) + WD[r.weekday] + '曜日';
    else s += r.monthDay + '日';
  } else s = n === 1 ? '毎年' : n + '年ごと';
  return s + (r.fromCompletion ? '・完了日から' : '');
}
function saveSheet() {
  syncSheet();
  var t = S.sheet.t;
  t.title = t.title.trim();
  if (!t.title) { toast('タスク名を入れてください'); return; }
  if (t.repeat && !t.due) { toast('繰り返しには期限の日付が必要です'); return; }
  var ns = (S.sheet.newsub || '').trim();
  if (ns) t.subtasks = (t.subtasks || []).concat([{ id: uuid(), title: ns, done: false }]);
  t.subtasks = (t.subtasks || []).map(function (s) { return { id: s.id, title: s.title.trim(), done: !!s.done }; }).filter(function (s) { return s.title; });
  t.groups = (t.groups || []).filter(function (id) { return grp(id); });
  var payload = { id: t.id, title: t.title, due: t.due, assignee: t.assignee, private: t.private, repeat: t.repeat || null, groups: t.groups, subtasks: t.subtasks, notify: t.notify || [], notifyTo: t.notifyTo || 'assignee' };
  var local = findTask(t.id);
  if (local) Object.assign(local, { title: t.title, due: t.due, assignee: t.private ? S.me.id : t.assignee, private: t.private, repeat: t.repeat || null, groups: t.groups, subtasks: t.subtasks, notify: t.notify || [], notifyTo: t.notifyTo || 'assignee' });
  S.sheet = null; render(); saveCache();
  enqueue('upsert', { task: payload }).catch(failOp('保存できませんでした'));
}
function deleteTask() {
  var id = S.sheet.t.id; S.sheet = null;
  S.tasks = S.tasks.filter(function (x) { return x.id !== id; }); render(); saveCache();
  enqueue('remove', { id: id }).catch(failOp('削除できませんでした'));
}
function addMember() {
  var name = document.getElementById('m-name').value.trim();
  var email = document.getElementById('m-email').value.trim();
  if (!name) { toast('名前を入れてください'); return; }
  enqueue('member_add', { name: name, email: email }).then(function (j) {
    S.sheet = { type: 'token', name: j.member.name, token: j.token }; return load(true, true);
  }).catch(function (e) { toast('発行できませんでした: ' + e.message); });
}
function removeMember(id) {
  if (!confirm('このメンバーの合言葉を無効にします。よろしいですか。')) return;
  enqueue('member_remove', { id: id }).then(function () { return load(true, true); }).catch(function (e) { toast(e.message); });
}

function rowHtml(t, showDone) {
  var d = dueDate(t), over = !t.done && d && d < new Date();
  var m = '';
  if (t.private) m += '<span class="av" title="自分だけ">🔒</span>';
  else if (t.assignee) m += '<span class="av">' + esc(initial(t.assignee)) + '</span>';
  var due = fmtDue(t);
  if (t.repeat) due += (due ? ' ・' : '') + '🔁 ' + repText(t.repeat);
  if (t.notify && t.notify.length && !t.done) due += ' 🔔';
  if (showDone && t.doneAt) due = '完了 ' + (function (x) { return (x.getMonth() + 1) + '/' + x.getDate() + ' ' + pad(x.getHours()) + ':' + pad(x.getMinutes()); })(new Date(t.doneAt));
  var subs = t.subtasks || [], sd = subs.filter(function (s) { return s.done; }).length;
  var extra = (t.groups || []).map(function (id) { var g = grp(id); return g ? '<span class="gc">' + gdot(g.color) + esc(g.name) + '</span>' : ''; }).join('') +
    (subs.length ? '<span class="gc">☑ ' + sd + '/' + subs.length + '</span>' : '');
  var h = '<div class="tg"><div class="row"><button class="chk' + (t.done ? ' done' : '') + '" data-act="done" data-id="' + esc(t.id) + '" aria-label="' + (t.done ? '未完了に戻す' : '完了にする') + '"><i>' + (t.done ? '✓' : '') + '</i></button>' +
    '<button class="body" data-act="open" data-id="' + esc(t.id) + '"><span class="title">' + esc(t.title) + '</span>' +
    '<span class="meta' + (over ? ' over' : '') + '">' + m + esc(due) + extra + '</span></button></div>';
  if (!showDone && !t.done) subs.forEach(function (s) {
    h += '<div class="srow"><button class="schk' + (s.done ? ' done' : '') + '" data-act="sub" data-id="' + esc(t.id) + '" data-sid="' + esc(s.id) + '" aria-label="サブタスク"><i>' + (s.done ? '✓' : '') + '</i></button><span class="' + (s.done ? 'sdone' : '') + '">' + esc(s.title) + '</span></div>';
  });
  return h + '</div>';
}
function visible(t) { return S.filter === 'all' || t.assignee === S.me.id || t.private; }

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
  function by(a, b) { var x = dueDate(a), y = dueDate(b); return (x ? x.getTime() : 0) - (y ? y.getTime() : 0); }
  var names = [['over', '期限切れ', 'over'], ['today', '今日', ''], ['week', '今週', ''], ['later', 'それ以降', ''], ['none', '期限なし', '']];
  var h = '<div class="add"><input id="newtitle" placeholder="タスクを追加" enterkeyhint="done" autocomplete="off"><button class="btn" data-act="add">追加</button></div>';
  h += '<div class="seg"><button data-act="filter" data-v="all" class="' + (S.filter === 'all' ? 'on' : '') + '">すべて</button><button data-act="filter" data-v="mine" class="' + (S.filter === 'mine' ? 'on' : '') + '">自分の担当</button></div>';
  h += '<div class="seg"><button data-act="gview" data-v="due" class="' + (S.gview === 'due' ? 'on' : '') + '">期限別</button><button data-act="gview" data-v="group" class="' + (S.gview === 'group' ? 'on' : '') + '">グループ別</button></div>';
  if (S.gview === 'group') return h + groupedHtml();
  var any = false;
  names.forEach(function (n) {
    var arr = g[n[0]]; if (!arr.length) return; any = true;
    arr.sort(by);
    h += '<div class="sec ' + n[2] + '">' + n[1] + '（' + arr.length + '）</div><div class="list">' + arr.map(function (t) { return rowHtml(t); }).join('') + '</div>';
  });
  if (!any) h += '<div class="empty">タスクはありません。上の欄から追加できます。</div>';
  return h;
}
function groupedHtml() {
  var items = S.tasks.filter(function (t) { return !t.done && visible(t); }), h = '', any = false;
  function sec(label, dot, arr) {
    arr.sort(byDue);
    return '<div class="sec">' + dot + esc(label) + '（' + arr.length + '）</div><div class="list">' + arr.map(function (t) { return rowHtml(t); }).join('') + '</div>';
  }
  S.groups.forEach(function (g) {
    var arr = items.filter(function (t) { return (t.groups || []).indexOf(g.id) >= 0; });
    if (arr.length) { any = true; h += sec(g.name, gdot(g.color), arr); }
  });
  var none = items.filter(function (t) { return !(t.groups || []).some(function (id) { return grp(id); }); });
  if (none.length) { any = true; h += sec('グループなし', '', none); }
  return any ? h : h + '<div class="empty">タスクはありません。</div>';
}
S.cal = { mode: 'month', anchor: ymd(new Date()), sel: ymd(new Date()) };
(function () {
  var st = document.createElement('style');
  st.textContent = '.calnav{display:flex;align-items:center;gap:6px;padding:0 16px 8px}.calnav b{flex:1;text-align:center;font-size:17px}.calnav button{height:40px;min-width:44px;padding:0 10px;border:1px solid var(--line);border-radius:10px;background:#fff;font-size:18px}.calnav button.t{font-size:14px}' +
    '.cgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;padding:0 12px}.cw{text-align:center;font-size:12px;color:var(--sub);padding:2px 0}.cw.su{color:var(--red)}.cw.sa{color:var(--blue)}' +
    '.cd{height:54px;border:1px solid transparent;border-radius:8px;background:#fff;padding:3px 0 0;display:flex;flex-direction:column;align-items:center;font-size:14px}.cd.dim{opacity:.4}.cd.sel{border-color:var(--ink)}' +
    '.cd .dn{width:24px;height:24px;line-height:24px;border-radius:50%}.cd.today .dn{background:var(--blue);color:#fff;font-weight:700}' +
    '.cd .dots{display:flex;gap:2px;margin-top:3px;height:7px}.cd .dots i{width:6px;height:6px;border-radius:50%}' +
    '.nothing{padding:10px 16px;color:var(--sub);font-size:14px}';
  document.head.appendChild(st);
})();
function pd(s) { return new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)); }
function calMap() {
  var m = {};
  S.tasks.forEach(function (t) { if (t.done || !t.due || !visible(t)) return; var k = t.due.slice(0, 10); (m[k] = m[k] || []).push(t); });
  Object.keys(m).forEach(function (k) { m[k].sort(byDue); });
  return m;
}
function dayLabel(d) { return (d.getMonth() + 1) + '/' + d.getDate() + '(' + WD[d.getDay()] + ')'; }
function calView() {
  var c = S.cal, a = pd(c.anchor), map = calMap(), todayS = ymd(new Date()), h = '', title;
  h += '<div class="seg"><button data-act="cmode" data-v="month" class="' + (c.mode === 'month' ? 'on' : '') + '">月</button><button data-act="cmode" data-v="week" class="' + (c.mode === 'week' ? 'on' : '') + '">週</button>' +
    '<span style="flex:1"></span><button data-act="filter" data-v="all" class="' + (S.filter === 'all' ? 'on' : '') + '">すべて</button><button data-act="filter" data-v="mine" class="' + (S.filter === 'mine' ? 'on' : '') + '">自分の担当</button></div>';
  var ws = new Date(a); ws.setDate(a.getDate() - ((a.getDay() + 6) % 7));
  if (c.mode === 'month') title = a.getFullYear() + '年' + (a.getMonth() + 1) + '月';
  else { var we = new Date(ws); we.setDate(ws.getDate() + 6); title = dayLabel(ws) + ' 〜 ' + dayLabel(we); }
  h += '<div class="calnav"><button data-act="cprev" aria-label="前">‹</button><b>' + title + '</b><button data-act="cnext" aria-label="次">›</button><button class="t" data-act="ctoday">今日</button></div>';
  if (c.mode === 'month') {
    var first = new Date(a.getFullYear(), a.getMonth(), 1), len = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate();
    var off = (first.getDay() + 6) % 7, rows = Math.ceil((off + len) / 7), start = new Date(first); start.setDate(1 - off);
    h += '<div class="cgrid">' + [1, 2, 3, 4, 5, 6, 0].map(function (i) { return '<div class="cw' + (i === 0 ? ' su' : i === 6 ? ' sa' : '') + '">' + WD[i] + '</div>'; }).join('');
    for (var i = 0; i < rows * 7; i++) {
      var d = new Date(start); d.setDate(start.getDate() + i);
      var k = ymd(d), items = map[k] || [];
      var dots = items.slice(0, 4).map(function (t) { var g = (t.groups || []).map(grp).filter(Boolean)[0]; return '<i style="background:' + (g ? GC[g.color] : '#5B636B') + '"></i>'; }).join('');
      h += '<button class="cd' + (d.getMonth() !== a.getMonth() ? ' dim' : '') + (k === todayS ? ' today' : '') + (k === c.sel ? ' sel' : '') + '" data-act="cday" data-v="' + k + '"><span class="dn">' + d.getDate() + '</span><span class="dots">' + dots + '</span></button>';
    }
    h += '</div>';
    var si = map[c.sel] || [];
    h += '<div class="sec">' + dayLabel(pd(c.sel)) + '（' + si.length + '件）</div>';
    h += si.length ? '<div class="list">' + si.map(function (t) { return rowHtml(t); }).join('') + '</div>' : '<div class="nothing">この日の予定はありません</div>';
  } else {
    for (var j = 0; j < 7; j++) {
      var dd = new Date(ws); dd.setDate(ws.getDate() + j);
      var kk = ymd(dd), its = map[kk] || [];
      h += '<div class="sec' + (kk === todayS ? '" style="color:var(--blue)' : '') + '">' + dayLabel(dd) + (kk === todayS ? ' ・今日' : '') + '</div>';
      h += its.length ? '<div class="list">' + its.map(function (t) { return rowHtml(t); }).join('') + '</div>' : '<div class="nothing">予定なし</div>';
    }
  }
  return h;
}
function calMove(dir) {
  var c = S.cal, a = pd(c.anchor);
  if (c.mode === 'month') {
    var n = new Date(a.getFullYear(), a.getMonth() + dir, 1), now = new Date();
    c.anchor = ymd(n);
    c.sel = (n.getFullYear() === now.getFullYear() && n.getMonth() === now.getMonth()) ? ymd(now) : ymd(n);
  } else { a.setDate(a.getDate() + 7 * dir); c.anchor = ymd(a); c.sel = c.anchor; }
  render();
}
function groupsView() {
  var h = '<div class="sec">グループ</div>';
  if (!S.groups.length) h += '<div class="empty">グループはまだありません。</div>';
  else {
    h += '<div class="list">';
    S.groups.forEach(function (g) {
      var n = S.tasks.filter(function (t) { return !t.done && visible(t) && (t.groups || []).indexOf(g.id) >= 0; }).length;
      h += '<div class="row"><button class="body" style="padding:14px 16px" data-act="gedit" data-id="' + esc(g.id) + '"><span class="title">' + gdot(g.color) + esc(g.name) + '</span><span class="meta">未完了 ' + n + '件</span></button></div>';
    });
    h += '</div>';
  }
  h += '<div style="padding:16px"><button class="btn" style="width:100%" data-act="gnew">グループを追加</button></div>';
  h += '<div class="note">1つのタスクを複数のグループに入れられます。タスクの編集画面でグループを選びます。</div>';
  return h;
}
function doneView() {
  var now = new Date(), from = null;
  if (S.doneRange === 'week') { from = startOfDay(now); from.setDate(from.getDate() - 6); }
  if (S.doneRange === 'month') { from = new Date(now.getFullYear(), now.getMonth(), 1); }
  var arr = S.tasks.filter(function (t) { return t.done && visible(t) && (!from || (t.doneAt && new Date(t.doneAt) >= from)); });
  arr.sort(function (a, b) { return new Date(b.doneAt || 0) - new Date(a.doneAt || 0); });
  var h = '<div class="seg">' + [['all', 'すべて'], ['week', '今週'], ['month', '今月']].map(function (r) {
    return '<button data-act="range" data-v="' + r[0] + '" class="' + (S.doneRange === r[0] ? 'on' : '') + '">' + r[1] + '</button>';
  }).join('') + '</div>';
  if (!arr.length) return h + '<div class="empty">完了したタスクはありません。</div>';
  var last = '';
  arr.forEach(function (t) {
    var k = t.doneAt ? ymd(new Date(t.doneAt)) : '';
    if (k !== last) { if (last) h += '</div>'; h += '<div class="sec">' + esc(k) + '</div><div class="list">'; last = k; }
    h += rowHtml(t, true);
  });
  return h + '</div>';
}
function membersView() {
  var h = '<div class="sec">メンバー</div><div class="list">';
  S.members.forEach(function (m) {
    var you = m.id === S.me.id;
    h += '<div class="row"><div class="body" style="padding:10px 12px 10px 16px"><span class="title"><span class="av">' + esc(m.name.charAt(0)) + '</span>' + esc(m.name) + (you ? '（自分）' : '') + '</span><span class="meta">' + esc(m.email || 'メール未登録') + ' ・ ' + (m.role === 'admin' ? '管理者' : '編集できる') + '</span></div>' +
      (S.me.role === 'admin' && m.id !== 'owner' ? '<button class="chk" style="width:64px;font-size:13px;color:var(--red)" data-act="rmmember" data-id="' + esc(m.id) + '">削除</button>' : '') + '</div>';
  });
  h += '</div>';
  if (S.me.role === 'admin') {
    h += '<div class="sec">家族の合言葉を発行する</div><div class="list" style="padding:12px 16px">' +
      '<label class="f" style="margin-top:0">名前</label><div class="login" style="padding:0"><input id="m-name" placeholder="例: Aさん"></div>' +
      '<label class="f">メールアドレス（通知用・任意）</label><div class="login" style="padding:0"><input id="m-email" placeholder="a@example.com" inputmode="email"></div>' +
      '<button class="btn" style="width:100%;margin-top:14px" data-act="addmember">合言葉を発行</button></div>';
  }
  h += '<div class="note"><b>共有のしくみ</b><br>・共有するタスクは、持ち主のGoogleドライブに保存されます。<br>・「自分だけに表示」のタスクは、その人専用のファイルに入り、他の人には返されません。<br>・合言葉は家族ごとに別です。他の人に見せないでください。</div>';
  h += '<div style="padding:0 16px"><button class="btn ghost" style="width:100%" data-act="logout">この端末からログアウト</button></div>';
  return h;
}
function repeatHtml(t) {
  var r = t.repeat, u = r ? r.unit : 'none';
  var opt = function (v, l) { return '<option value="' + v + '"' + (u === v ? ' selected' : '') + '>' + l + '</option>'; };
  var h = '<label class="f">繰り返し</label><select id="f-rep" data-chg="1">' + opt('none', 'なし') + opt('day', '毎日') + opt('week', '毎週') + opt('month', '毎月') + opt('year', '毎年') + '</select>';
  if (!r) return h;
  var unitTxt = { day: '日', week: '週', month: 'か月', year: '年' }[r.unit];
  h += '<div class="two" style="align-items:center;margin-top:8px"><input type="number" id="f-int" min="1" max="99" value="' + r.interval + '" style="width:80px;height:48px;padding:0 12px;border:1px solid var(--line);border-radius:10px;font:inherit"><span>' + unitTxt + 'ごと</span></div>';
  if (r.unit === 'week') {
    h += '<div class="seg" style="padding:8px 0 0;flex-wrap:wrap">' + [1, 2, 3, 4, 5, 6, 0].map(function (w) {
      return '<button type="button" data-act="wd" data-v="' + w + '" class="' + ((r.weekdays || []).indexOf(w) >= 0 ? 'on' : '') + '">' + WD[w] + '</button>';
    }).join('') + '</div><div class="meta" style="margin-top:4px">選ばないときは、期限と同じ曜日です</div>';
  }
  if (r.unit === 'month') {
    var mo = function (v, l) { return '<option value="' + v + '"' + (r.monthMode === v ? ' selected' : '') + '>' + l + '</option>'; };
    h += '<select id="f-mmode" data-chg="1" style="margin-top:8px">' + mo('date', '日付で決める（毎月○日）') + mo('nth', '曜日で決める（第○△曜日）') + mo('last', '月末') + '</select>';
    if (r.monthMode === 'date') h += '<div class="two" style="align-items:center;margin-top:8px"><input type="number" id="f-mday" min="1" max="31" value="' + r.monthDay + '" style="width:80px;height:48px;padding:0 12px;border:1px solid var(--line);border-radius:10px;font:inherit"><span>日</span></div><div class="meta" style="margin-top:4px">その日がない月は、月末になります</div>';
    if (r.monthMode === 'nth') {
      var no = function (v, l) { return '<option value="' + v + '"' + (r.nth === v ? ' selected' : '') + '>' + l + '</option>'; };
      h += '<div class="two" style="margin-top:8px"><select id="f-nth">' + no(1, '第1') + no(2, '第2') + no(3, '第3') + no(4, '第4') + no(-1, '最終') + '</select><select id="f-nwd">' +
        WD.map(function (n, i) { return '<option value="' + i + '"' + (r.weekday === i ? ' selected' : '') + '>' + n + '曜日</option>'; }).join('') + '</select></div>';
    }
  }
  h += '<label class="sw"><input type="checkbox" id="f-fromc"' + (r.fromCompletion ? ' checked' : '') + '>完了日から数え直す</label>';
  if (!t.due) h += '<div class="meta" style="color:var(--red)">繰り返しには、期限の日付が必要です</div>';
  return h;
}
function sheetHtml() {
  var s = S.sheet; if (!s) return '';
  if (s.type === 'token') {
    return '<div class="sheet-bg"><div class="sheet"><h2>' + esc(s.name) + 'さんの合言葉</h2><p style="font-size:14px;color:var(--sub);margin:0">この画面を閉じると、二度と表示できません。家族に伝えてください。</p><div class="tok">' + esc(s.token) + '</div><div class="acts"><button class="btn" data-act="closesheet">閉じる</button></div></div></div>';
  }
  if (s.type === 'group') {
    var g = s.g;
    return '<div class="sheet-bg" data-act="bg"><div class="sheet"><h2>' + (g.isNew ? 'グループを追加' : 'グループの編集') + '</h2>' +
      '<label class="f">グループ名</label><input type="text" id="g-name" value="' + esc(g.name) + '" placeholder="例: 家事">' +
      '<label class="f">色（' + GN[g.color] + '）</label><div class="swatch">' + GC.map(function (c, i) {
        return '<button type="button" data-act="gcolor" data-v="' + i + '" class="' + (g.color === i ? 'on' : '') + '" style="background:' + c + '" aria-label="' + GN[i] + '">' + (g.color === i ? '✓' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="acts"><button class="btn ghost" data-act="closesheet">キャンセル</button><button class="btn" data-act="gsave">保存</button></div>' +
      (g.isNew ? '' : '<div class="acts"><button class="btn danger" data-act="gdel">グループを削除（タスクは残ります）</button></div>') + '</div></div>';
  }
  var t = s.t, d = '', tm = '';
  if (t.due) { d = t.due.slice(0, 10); tm = t.due.length > 10 ? t.due.slice(11, 16) : ''; }
  var opts = S.members.map(function (m) { return '<option value="' + esc(m.id) + '"' + (m.id === (t.assignee || S.me.id) ? ' selected' : '') + '>' + esc(m.name) + '</option>'; }).join('');
  return '<div class="sheet-bg" data-act="bg"><div class="sheet"><h2>タスクの編集</h2>' +
    '<label class="f">タスク名</label><input type="text" id="f-title" value="' + esc(t.title) + '">' +
    '<label class="f">期限（日付と時刻。どちらも空にできます）</label><div class="two"><input type="date" id="f-date" value="' + esc(d) + '"><input type="time" id="f-time" value="' + esc(tm) + '"></div>' +
    repeatHtml(t) + notifyHtml(t) +
    '<label class="f">サブタスク（↑で独立したタスクに格上げ）</label>' + (t.subtasks || []).map(function (x, i) {
      return '<div class="subedit"><input type="text" id="sub-' + i + '" value="' + esc(x.title) + '"><button type="button" data-act="promote" data-v="' + i + '" aria-label="タスクに格上げ" style="color:var(--blue);font-size:20px">↑</button><button type="button" data-act="delsub" data-v="' + i + '" aria-label="削除">✕</button></div>';
    }).join('') + '<div class="subedit"><input type="text" id="f-newsub" placeholder="サブタスクを追加" value="' + esc(s.newsub || '') + '"><button type="button" data-act="addsub" style="color:var(--blue);font-size:22px" aria-label="追加">＋</button></div>' +
    '<label class="f">グループ</label>' + (S.groups.length ? '<div class="chips">' + S.groups.map(function (g) {
      var on = (t.groups || []).indexOf(g.id) >= 0;
      return '<button type="button" data-act="gtoggle" data-id="' + esc(g.id) + '" class="' + (on ? 'on' : '') + '">' + gdot(g.color) + esc(g.name) + '</button>';
    }).join('') + '</div>' : '<div class="meta">グループは「グループ」タブで作れます</div>') +
    '<label class="f">担当者</label><select id="f-assignee">' + opts + '</select>' +
    '<label class="sw"><input type="checkbox" id="f-private"' + (t.private ? ' checked' : '') + '>自分だけに表示（非公開）</label>' +
    '<div class="acts"><button class="btn ghost" data-act="closesheet">キャンセル</button><button class="btn" data-act="save">保存</button></div>' +
    '<div class="acts"><button class="btn danger" data-act="delete">このタスクを削除</button></div></div></div>';
}
function render() {
  var app = document.getElementById('app');
  var keep = null, el = document.getElementById('newtitle');
  if (el) keep = el.value;
  if (!S.me) {
    app.innerHTML = '<div class="login"><h1>ToDo</h1><p>管理者から受け取った合言葉を入力してください。</p>' +
      '<input id="tok" type="password" autocomplete="off" placeholder="合言葉" value="' + (S.busy ? '' : esc(S.token)) + '">' +
      (S.loginErr ? '<p style="color:var(--red)">' + esc(S.loginErr) + '</p>' : '') +
      '<button class="btn" data-act="login">' + (S.busy ? '確認中…' : 'はじめる') + '</button></div>' + (S.toast ? '<div class="toast">' + esc(S.toast) + '</div>' : '');
    return;
  }
  var titles = { list: 'ToDo', cal: 'カレンダー', groups: 'グループ', done: '完了済み', members: '家族と共有' };
  var body = S.view === 'list' ? listView() : S.view === 'cal' ? calView() : S.view === 'groups' ? groupsView() : S.view === 'done' ? doneView() : membersView();
  app.innerHTML = '<header><h1>' + titles[S.view] + '</h1></header>' + body +
    '<nav>' + [['list', '一覧'], ['cal', 'カレンダー'], ['groups', 'グループ'], ['done', '完了済み'], ['members', '家族']].map(function (n) {
      return '<button data-act="nav" data-v="' + n[0] + '" class="' + (S.view === n[0] ? 'on' : '') + '">' + n[1] + '</button>';
    }).join('') + '</nav>' + sheetHtml() + (S.toast ? '<div class="toast">' + esc(S.toast) + '</div>' : '');
  var el2 = document.getElementById('newtitle'); if (el2 && keep) el2.value = keep;
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-act]'); if (!b) return;
  var a = b.getAttribute('data-act'), id = b.getAttribute('data-id'), v = b.getAttribute('data-v');
  if (a === 'bg') { if (e.target === b) { S.sheet = null; render(); } return; }
  if (a === 'login') login();
  else if (a === 'add') addTask();
  else if (a === 'done') toggleDone(id);
  else if (a === 'open') openSheet(id);
  else if (a === 'filter') { S.filter = v; render(); }
  else if (a === 'range') { S.doneRange = v; render(); }
  else if (a === 'nav') { S.view = v; render(); window.scrollTo(0, 0); }
  else if (a === 'save') saveSheet();
  else if (a === 'delete') deleteTask();
  else if (a === 'closesheet') { S.sheet = null; render(); }
  else if (a === 'addmember') addMember();
  else if (a === 'rmmember') removeMember(id);
  else if (a === 'logout') logout();
  else if (a === 'gview') { S.gview = v; render(); }
  else if (a === 'cmode') { S.cal.mode = v; S.cal.anchor = S.cal.sel; render(); }
  else if (a === 'cprev') calMove(-1);
  else if (a === 'cnext') calMove(1);
  else if (a === 'ctoday') { S.cal.anchor = S.cal.sel = ymd(new Date()); render(); }
  else if (a === 'cday') { S.cal.sel = v; S.cal.anchor = v; render(); }
  else if (a === 'sub') toggleSub(id, b.getAttribute('data-sid'));
  else if (a === 'addsub') addSub();
  else if (a === 'ntoggle') {
    syncSheet();
    var nl = S.sheet.t.notify = S.sheet.t.notify || [], nm = parseInt(v, 10), ni = nl.indexOf(nm);
    if (ni >= 0) nl.splice(ni, 1); else nl.push(nm);
    nl.sort(function (x, y) { return x - y; }); render();
  }
  else if (a === 'nadd') {
    syncSheet();
    var cnt = parseInt(document.getElementById('f-ncount').value, 10), unit = parseInt(document.getElementById('f-nunit').value, 10);
    if (!(cnt >= 1)) { toast('数を入れてください'); return; }
    var mins = cnt * unit;
    if (mins > 525600) { toast('長すぎます'); return; }
    var nl2 = S.sheet.t.notify = S.sheet.t.notify || [];
    if (nl2.indexOf(mins) < 0) nl2.push(mins);
    nl2.sort(function (x, y) { return x - y; }); render();
  }
  else if (a === 'promote') promoteSub(parseInt(v, 10));
  else if (a === 'delsub') { syncSheet(); S.sheet.t.subtasks.splice(parseInt(v, 10), 1); render(); }
  else if (a === 'gtoggle') {
    syncSheet();
    var gl = S.sheet.t.groups = S.sheet.t.groups || [], gi = gl.indexOf(id);
    if (gi >= 0) gl.splice(gi, 1); else gl.push(id);
    render();
  }
  else if (a === 'gnew') openGroup(null);
  else if (a === 'gedit') openGroup(id);
  else if (a === 'gcolor') { syncGroup(); S.sheet.g.color = parseInt(v, 10); render(); }
  else if (a === 'gsave') saveGroup();
  else if (a === 'gdel') deleteGroup();
  else if (a === 'wd') {
    syncSheet();
    var r = S.sheet.t.repeat, w = parseInt(v, 10), i = r.weekdays.indexOf(w);
    if (i >= 0) r.weekdays.splice(i, 1); else r.weekdays.push(w);
    render();
  }
});
document.addEventListener('change', function (e) {
  if (e.target.getAttribute && e.target.getAttribute('data-chg')) { syncSheet(); render(); }
});
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Enter') return;
  if (e.target.id === 'newtitle') addTask();
  if (e.target.id === 'tok') login();
  if (e.target.id === 'f-newsub') { e.preventDefault(); addSub(); }
  if (e.target.id === 'g-name') saveGroup();
});
document.addEventListener('visibilitychange', function () { if (!document.hidden && S.me && !S.sheet) load(true); });
setInterval(function () { if (!document.hidden && S.me && !S.sheet) load(true); }, 60000);
render();
if (S.token) {
  try {
    var c = JSON.parse(localStorage.getItem('todo_cache') || 'null');
    if (c && c.me) { S.me = c.me; S.tasks = c.tasks || []; S.members = c.members || []; S.groups = c.groups || []; }
  } catch (e) {}
  if (!S.me) S.busy = true;
  render();
  load().then(function () { S.busy = false; render(); });
}

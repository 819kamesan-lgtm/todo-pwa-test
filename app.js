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

function byDue(a, b) { var x = dueDate(a), y = dueDate(b); return (x ? x.getTime() : 9e15) - (y ? y.getTime() : 9e15); }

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

function toggleSub(id, sid) {
  var t = findTask(id); if (!t || t.done) return;
  var s = (t.subtasks || []).filter(function (x) { return x.id === sid; })[0]; if (!s) return;
  s.done = !s.done; render(); saveCache();
  enqueue('subtask', { id: id, sid: sid, done: s.done }).catch(failOp('更新できませんでした'));
  if (s.done && t.subtasks.every(function (x) { return x.done; })) toggleDone(id);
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

function defRep(u, due) {
  var dd = due ? parseInt(due.slice(8, 10), 10) : 1;
  var wd = due ? new Date(due.slice(0, 10) + 'T00:00:00').getDay() : 0;
  return { unit: u, interval: 1, weekdays: [], monthMode: 'date', monthDay: dd, nth: 1, weekday: wd, fromCompletion: false };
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

function visible(t) { return S.filter === 'all' || t.assignee === S.me.id || t.private; }

S.cal = { mode: 'month', anchor: ymd(new Date()), sel: ymd(new Date()) };

function pd(s) { return new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)); }

function calMove(dir) {
  var c = S.cal, a = pd(c.anchor);
  if (c.mode === 'month') {
    var n = new Date(a.getFullYear(), a.getMonth() + dir, 1), now = new Date();
    c.anchor = ymd(n);
    c.sel = (n.getFullYear() === now.getFullYear() && n.getMonth() === now.getMonth()) ? ymd(now) : ymd(n);
  } else { a.setDate(a.getDate() + 7 * dir); c.anchor = ymd(a); c.sel = c.anchor; }
  render();
}

document.addEventListener('click', function (e) {
  if (e.target.closest('[data-act="login"]')) login();
});

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Enter') return;
  if (e.target.id === 'newtitle') addTask();
  if (e.target.id === 'tok') login();
  if (e.target.id === 'f-newsub') { e.preventDefault(); addSub(); }
});
document.addEventListener('visibilitychange', function () { if (!document.hidden && S.me && !S.sheet) load(true); });
setInterval(function () { if (!document.hidden && S.me && !S.sheet) load(true); }, 60000);

if (S.token) {
  try {
    var c = JSON.parse(localStorage.getItem('todo_cache') || 'null');
    if (c && c.me) { S.me = c.me; S.tasks = c.tasks || []; S.members = c.members || []; S.groups = c.groups || []; }
  } catch (e) {}
  if (!S.me) S.busy = true;
  document.addEventListener('DOMContentLoaded', function () {
    load().then(function () { S.busy = false; render(); });
  });
}

/* views3.js : 案Bのメンバー管理（家族と共有）。views2.js の後に読み込む */
(function () {
  var st = document.createElement('style');
  st.textContent =
    '.mcard{margin:12px 16px 0;background:#fff;border-radius:18px;padding:14px 16px;box-shadow:0 1px 2px rgba(30,60,40,.08)}' +
    '.mcard .top{display:flex;align-items:center;gap:12px}' +
    '.mcard .av3{width:46px;height:46px;font-size:20px;border:0;background:#E1F0ED;color:#0B4F4A}' +
    '.mcard .nm2{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:16px;font-weight:700}' +
    '.mcard .chip{font-size:11px;font-weight:700;padding:2px 8px;border-radius:10px;background:#E1F0ED;color:#0B4F4A}' +
    '.mcard .em{font-size:13px;color:#5B636B;word-break:break-all}' +
    '.mcard .ed{border:0;background:transparent;color:#0F766E;font-weight:700;font-size:14px;min-height:44px;padding:0 4px}' +
    '.mcard .acts{display:flex;gap:8px;margin-top:8px;padding-top:8px;border-top:1px solid #EAEFE8}' +
    '.mcard .acts button{flex:1;height:40px;border-radius:12px;border:0;background:#EAEFE8;color:#1F2328;font-size:14px;font-weight:700}' +
    '.mcard .acts button.red{background:#FBEDEA;color:#B42318}' +
    '.msh{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.4);display:flex;align-items:flex-end;justify-content:center}' +
    '.msh>div{width:100%;max-width:520px;max-height:88vh;overflow:auto;background:#F1F4EF;border-radius:22px 22px 0 0;padding:12px 0 24px}' +
    '.msh .card{margin:0 12px;box-shadow:none;background:#fff}' +
    '.mnote{margin:12px 16px 0;padding:14px 16px;border-radius:14px;background:#E1F0ED;color:#0B4F4A;font-size:13px;line-height:1.7}';
  document.head.appendChild(st);
  if (window.__skinReg) window.__skinReg(st);

  var _mv = membersView;
  membersView = function () {
    if (S.msub !== true) return _mv();
    var admin = S.me.role === 'admin';
    var h = '<div class="hd2"><button class="ci" data-u="navm" aria-label="戻る">' + ic('back') + '</button><h1>家族と共有</h1><span class="cnt2">' + S.members.length + '人</span></div>';
    S.members.forEach(function (m) {
      var you = m.id === S.me.id;
      h += '<div class="mcard"><div class="top"><span class="av3">' + esc(m.icon || (you ? '自' : m.name.charAt(0))) + '</span><div style="flex:1;min-width:0"><div class="nm2">' + esc(you ? '自分' : m.name) + '<span class="chip">' + (m.role === 'admin' ? '管理者' : '編集できる') + '</span></div><div class="em">' + esc(m.email || 'メール未登録') + '</div></div>' +
        ((admin || you) ? '<button class="ed" data-u="medit" data-id="' + esc(m.id) + '">編集</button>' : '') + '</div>' +
        (admin && m.id !== 'owner' ? '<div class="acts"><button data-u="reissue" data-id="' + esc(m.id) + '">合言葉を再発行</button><button class="red" data-u="rmmember" data-id="' + esc(m.id) + '">削除</button></div>' : '') + '</div>';
    });
    if (admin) {
      if (S.memForm) h += '<div class="card pad" style="margin:12px 16px 0"><label class="lb">名前</label><input class="in" id="m-name" placeholder="例: Aさん"><label class="lb">メールアドレス（通知用）</label><input class="in" id="m-email" placeholder="a@example.com" inputmode="email"><button class="btn" data-u="addmember" style="margin-top:16px">合言葉を発行</button></div>';
      else h += '<div class="foot l"><button class="dash" data-u="memform">' + ic('plus', 20) + ' 家族の合言葉を発行する</button></div>';
    }
    h += '<div class="mnote"><b>共有のしくみ</b><br>・共有するタスクは、持ち主のGoogleドライブの1つのファイルに保存されます。<br>・「自分だけに表示」のタスクは、その人専用の別ファイルに保存され、他の人には返されません。<br>・合言葉は家族ごとに別です。<br>・「全員」宛ての通知は、各自のメールアドレスへ送られます（最大で約5分遅れます）。</div>';
    if (S.medit) { var em0 = member(S.medit); if (em0) h += '<div class="msh" data-u="mecancel"><div data-u="selnop">' + meForm(em0) + '</div></div>'; }
    return h;
  };
})();

/* ============================================================
 * actions.js  「選択モード」に「期限」と「削除」を追加する
 *  対象は リスト / グループ 画面の選択モード（ui.js の「複数選択してグループに入れる」機能）。
 *  ui.js は変更せず、render と uact を包んで後から機能を足している。
 *   - 選択バー:  [N件] [すべて] [グループ] [期限] [削除]
 *   - 期限:      日付を選んで一括設定 / 「期限をなくす」で一括解除
 *   - 削除:      確認ダイアログのあと一括削除
 *  どちらも画面に即反映し、サーバーへは1件ずつ enqueue（保存キュー）で送る。
 * ============================================================ */
(function(){
// --- 見た目（選択バーを4ボタンが並ぶ幅に調整 / 期限シートのボタン） ---
var st=document.createElement('style');
st.textContent='.selbar{gap:6px;padding-left:12px;padding-right:12px}.selbar span{font-size:14px;white-space:nowrap}.selbar button{padding:0 11px;font-size:14px;white-space:nowrap}.selbar .dg{background:#FDECEC;color:#B42318}.selbar .dg:disabled{opacity:.4}.selbar .s:disabled{opacity:.4}.dsh .in{width:100%;margin:8px 0 12px}.dsh .bt{display:flex;align-items:center;justify-content:center;width:100%;height:48px;border:0;border-radius:12px;font-size:16px;font-weight:700;margin-top:8px}.dsh .bt.ok{background:#0F766E;color:#fff}.dsh .bt.cl{background:#E8E6DE;color:#1F2328}';
document.head.appendChild(st);window.__skinReg&&window.__skinReg(st);
// --- 画面描画: 元の render の後に、選択バーのボタン差し替えと期限シートの表示を行う ---
var _r=render;
render=function(){
  _r();
  if(!S.me||!S.sel||(S.view!=='list'&&S.view!=='group'))return;
  // 元の選択バー（ui.js が作る）を取得。無ければ何もしない
  var bar=document.querySelector('.selbar');if(!bar)return;
  var n=Object.keys(S.sel).length; // 選択中の件数（S.sel は {タスクID:true}）
  var sp=bar.querySelector('span');if(sp)sp.textContent=n+'件';
  // 元の主ボタン「グループに入れる」を短い「グループ」に変え、右に「期限」「削除」を足す
  var g=bar.querySelector('.p');if(g){g.textContent='グループ';g.classList.remove('p');g.classList.add('s');g.disabled=!n}
  var d=n?'':' disabled';
  g&&g.insertAdjacentHTML('afterend','<button class="s" data-u="seldue"'+d+'>期限</button><button class="dg" data-u="seldel"'+d+'>削除</button>');
  // 期限シート（下から出る画面）。S.dpick が true のときだけ表示する
  if(S.dpick){
    var app=document.getElementById('app');
    app.insertAdjacentHTML('beforeend','<div class="selov" data-u="seldclose"><div class="selsh dsh" data-u="selnop"><h2>'+n+'件の期限を設定</h2><input class="in" type="date" id="sel-due" value="'+ymd(new Date())+'"><button class="bt ok" data-u="seldapply">この日にする</button><button class="bt cl" data-u="seldclear">期限をなくす</button><button class="bt" data-u="seldclose" style="background:transparent;color:#5B636B">キャンセル</button></div></div>');
  }
};
// 保存用データの作成（ui.js の taskPayload を利用）
function pay(t){return taskPayload(t)}
// 選択中のうち未完了のタスクだけを返す（完了済みは期限設定の対象外）
function targets(){return Object.keys(S.sel||{}).map(findTask).filter(function(t){return t&&!t.done})}
// --- 操作の振り分け: 追加したボタンの処理。それ以外は元の uact に渡す ---
var _u=uact;
uact=function(a,id,v,b){
  // 「期限」ボタン: 期限シートを開く
  if(a==='seldue'){if(S.sel&&Object.keys(S.sel).length){S.dpick=true;render()}return}
  // 期限シートを閉じる
  if(a==='seldclose'){S.dpick=false;render();return}
  // 「この日にする」/「期限をなくす」: 選択中のタスクの期限を一括で書き換える
  //  ・時刻つきの期限（日付T時刻）は、時刻を残して日付だけ変える
  //  ・期限をなくすときは繰り返し設定も外す（1件ずつ編集したときと同じ挙動）
  if(a==='seldapply'||a==='seldclear'){
    var el=document.getElementById('sel-due'),val=el&&el.value,clr=a==='seldclear';
    if(!clr&&!val){toast('日付を選んでください');return}
    var ts=targets();
    ts.forEach(function(t){
      if(clr){t.due=null;t.repeat=null}
      else{var tm=t.due&&t.due.length>10?t.due.slice(10):'';t.due=val+tm}
      enqueue('upsert',{task:pay(t)}).catch(failOp('保存できませんでした'));
    });
    S.sel=null;S.dpick=false;saveCache();render();
    toast(clr?ts.length+'件の期限をなくしました':ts.length+'件の期限を設定しました');return
  }
  // 「削除」: 確認のあと、選択したタスクを一括削除（繰り返しタスクはシリーズごと消える）
  if(a==='seldel'){
    var ids=Object.keys(S.sel||{});if(!ids.length)return;
    if(!confirm(ids.length+'件のタスクを削除します。よろしいですか。'))return;
    S.tasks=S.tasks.filter(function(x){return ids.indexOf(x.id)<0});
    ids.forEach(function(i){enqueue('remove',{id:i}).catch(failOp('削除できませんでした'))});
    S.sel=null;S.dpick=false;saveCache();render();toast(ids.length+'件を削除しました');return
  }
  // 選択をやめる／別画面に移るときは期限シートも閉じておく
  if(a==='selcancel'||a==='nav'){S.dpick=false}
  return _u(a,id,v,b)
};
})();

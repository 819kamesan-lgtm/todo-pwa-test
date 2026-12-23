/* ============================================================
 * tapdelay.js  「完了」ボタンを続けて押したときの押し間違い防止
 *  これまで: 完了を押した瞬間に一覧から消え、下のタスクが上にずれる → 続けて押すと別のタスクに当たる。
 *  今回から: 完了を押したタスクは、チェックと取り消し線をつけたまま一覧に残す。
 *            最後に押してから1秒たったら、まとめて完了にする（一覧から消える）。
 *            押すたびに1秒を数え直すので、連続で押している間は位置がずれない。
 *            消える前にもう一度押すと、取り消せる。
 *  元の完了処理（app.js の toggleDone）は書き換えず、uact と render を包んで差し込む。
 * ============================================================ */
(function(){
var WAIT=1000;      // 最後に押してから実際に完了にするまでの時間(ミリ秒)
var pend={};        // 完了待ちのタスク {タスクID:true}
var timer=null;
// --- 見た目: 完了待ちの行 ---
var st=document.createElement('style');
st.textContent='.tk.pnd .rt{text-decoration:line-through;opacity:.5}.tk.pnd .rm,.tk.pnd .rmemo{opacity:.5}';
document.head.appendChild(st);window.__skinReg&&window.__skinReg(st);
// 待っている全部を、実際に完了にする（元の toggleDone を1件ずつ呼ぶ）
function flush(){
  timer=null;
  var ids=Object.keys(pend);pend={};
  ids.forEach(function(id){var t=findTask(id);if(t&&!t.done)toggleDone(id)});
}
// --- render を包む: 描画のあと、完了待ちの行にチェックと取り消し線をつける ---
var _r=render;
render=function(){
  _r();
  Object.keys(pend).forEach(function(id){
    document.querySelectorAll('.rc[data-id="'+id+'"]').forEach(function(b){
      var cc=b.querySelector('.cc');if(cc&&!cc.classList.contains('on')){cc.classList.add('on');cc.innerHTML=ic('check',14,3.5)}
      var row=b.closest('.tk');if(row)row.classList.add('pnd');
      var dv=document.querySelectorAll('.dvchip[data-id="'+id+'"],.dvev[data-id="'+id+'"]');for(var k=0;k<dv.length;k++)dv[k].classList.add('pnd');  // 1日表示の行
    });
  });
};
// --- uact を包む: 未完了のタスクの「完了」は、すぐ処理せず待ちに入れる ---
var _u=uact;
uact=function(a,id,v,b){
  if(a==='done'){
    var t=findTask(id);
    if(t&&!t.done){
      if(pend[id])delete pend[id];else pend[id]=true;   // 待ち中にもう一度押したら取り消し
      if(timer)clearTimeout(timer);
      timer=Object.keys(pend).length?setTimeout(flush,WAIT):null;
      render();return
    }
  }
  return _u(a,id,v,b)
};
})();

/* ============================================================
 * polish.js  細かな見た目の調整（一番最後に読み込む）
 *  1. 画面上端の大見出し（「リスト」「グループ」「カレンダー」）を出さない。下ナビで今の画面が分かるため。
 *     余白が減るので、上端・下端までスクロールしたときの画面全体の動き（ゴムのように伸びる動き）も止める。
 *  2. 下ナビで選んでいる項目は、色を反転（背景が色・文字が白）にする。
 *  3. 下ナビの幅は、どの画面でも・パソコンでも同じにする（スマホは全幅、広い画面は680px）。
 *  4. 月カレンダーの月が変わるとき、新しい月が横からすべって入ってくる動きを付ける。
 *     （ボタン・スワイプ・一覧のスクロールで月が変わったときに共通で動く。「動きを減らす」設定の端末では動かさない）
 * ============================================================ */
(function(){
// --- 1. 大見出しを消す ---
var _hm=headMain;
headMain=function(){
  var h=_hm.apply(this,arguments);
  return h.replace(/<div class="hd">.*?<\/div><\/div>/,'');
};
// --- 見た目 ---
var st=document.createElement('style');
st.textContent=
'html,body{overscroll-behavior-y:none}'+
'#app{padding-top:8px}'+
'#app>.ccard:first-child{margin-top:8px}'+
'.bnav,#app .bnav,#app:has(.ccard) .bnav,#app:has(.dv3) .bnav{max-width:680px!important}'+
'.bnav{padding-left:6px;padding-right:6px;box-sizing:border-box}'+
'.bnav button{margin:4px 3px;height:52px;border-radius:14px}'+
'.bnav button.on{background:#1E7F46;color:#FFFFFF}'+
'@media(min-width:960px){#app:has(.ccard)>.ccard{margin-top:8px}}';
document.head.appendChild(st);window.__skinReg&&window.__skinReg(st);

// --- 4. 月が変わるときの動き ---
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var lastYM=null;
function ym(d){return d.slice(0,7);}
var _r=render;
render=function(){
  var r=_r.apply(this,arguments);
  try{   // 下ナビの並びを リスト・グループ・カレンダー・メニュー の順にする
    var nv=document.querySelector('.bnav'),bc=nv&&nv.querySelector('[data-v=cal]'),bg=nv&&nv.querySelector('[data-v=group]');
    if(bc&&bg&&bg.nextElementSibling!==bc)bg.after(bc);
  }catch(e){}
  try{
    if(S.view==='cal'&&S.cal&&S.cal.mode==='month'){
      var cur=ym(S.cal.anchor);
      if(lastYM&&cur!==lastYM&&!reduce){
        var dir=cur>lastYM?1:-1,box=document.querySelector('.ccard');
        if(box&&box.animate){
          var parts=box.querySelectorAll('.cg,.cn2 b,.m2t');
          for(var i=0;i<parts.length;i++){
            parts[i].animate([{transform:'translateX('+(dir*36)+'px)',opacity:0},{transform:'translateX(0)',opacity:1}],{duration:240,easing:'cubic-bezier(.2,.8,.2,1)'});
          }
        }
      }
      lastYM=cur;
    }else if(S.view!=='cal'){lastYM=null;}
  }catch(e){}
  return r;
};
// --- アプリを開いたとき最初に出す画面をカレンダーにする ---
if(S.view==='list'){S.view='cal';try{if(S.me)render();}catch(e){}}
})();

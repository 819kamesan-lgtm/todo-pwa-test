/* ============================================================
 * calswipe.js  カレンダー画面の2つの動き
 *  1. 下の一覧を、上にスクロールして過去にさかのぼれる
 *     一覧は「選んだ日の14日前」から始まる（events.js の S.cal.back）。上の端に近づくと、さらに30日分ずつ前へ増やす。
 *     日を選んだとき・月を切り替えたときは、選んだ日の枠が一覧の先頭（カレンダーの真下）に来るようスクロールする。
 *     それより古い予定・タスクがもう無ければ、増やさない。
 *  2. カレンダーを横にスワイプして、前へ/次へ（月表示は1か月、日表示は1日）切り替える
 *     対象: 上のカレンダーのカード、日表示の時間軸。ボタン（前へ/次へ）と同じ処理を呼ぶ。
 *  events.js などは書き換えず、uact と render を包んで差し込む。
 * ============================================================ */
(function(){
// --- 見た目: カレンダーのカードは、横の動きをブラウザに取られないようにする（縦スクロールだけ任せる） ---
var st=document.createElement('style');
st.textContent='.ccard,.dvw{touch-action:pan-y}';
document.head.appendChild(st);window.__skinReg&&window.__skinReg(st);

// --- 選んだ日を一覧の先頭へスクロールする ---
// カレンダーのカードは画面上部に固定されているので、その下端のすぐ下に選んだ日の枠を合わせる
function scrollToSel(){
  if(S.view!=='cal'||!S.cal||S.cal.mode!=='month')return;
  var sec=document.querySelector('section.csec[data-day="'+S.cal.sel+'"]');if(!sec)return;
  var pc=window.matchMedia('(min-width:960px)').matches,card=document.querySelector('.ccard');
  var line=pc?80:(card?card.offsetHeight+6:120);              // 一覧の先頭を合わせる画面上の位置(px)
  window.scrollTo(0,Math.max(0,sec.getBoundingClientRect().top+window.scrollY-line));
}
// 日を選ぶ・月を動かす・カレンダーのタブを押す、のあとは先頭へ合わせる印を付ける
var _u=uact;
uact=function(a,id,v,b){
  var jump=(a==='cday'||a==='cmode'||a==='cprev'||a==='cnext'||((a==='tab'||a==='nav')&&v==='cal'));
  if(jump&&S.cal){S.cal.go=true;if(a!=='cday'&&a!=='cmode')S.cal.back=null}   // 月を動かしたときも、さかのぼりは初期値に戻す
  var r=_u(a,id,v,b);
  return r;
};
var _r=render;
render=function(){
  var r=_r.apply(this,arguments);
  if(S.cal&&S.cal.go&&S.view==='cal'){S.cal.go=false;requestAnimationFrame(function(){requestAnimationFrame(scrollToSel)})}   // 他の仕組みのスクロール指定より後に実行する
  return r;
};

// --- 上へスクロールしたら、過去をさらに読み込む ---
var busy=false;
function oldest(){   // 予定・未完了タスクのうち、いちばん古い日付
  var m='9999-99-99';
  S.events.forEach(function(e){if(e.date<m)m=e.date});
  var mp=calMapU();Object.keys(mp).forEach(function(k){if(k<m)m=k});
  return m;
}
function loadPast(){
  if(busy||S.view!=='cal'||!S.me||S.sheet||!S.cal||S.cal.mode!=='month'||window.scrollY>350)return;
  var first=document.querySelector('section.csec[data-day]');if(!first)return;
  var fd=first.getAttribute('data-day');
  if(fd<=oldest())return;                                       // これより古いものは無い
  var back=S.cal.back==null?14:S.cal.back;if(back>=1500)return;
  busy=true;
  var top=first.getBoundingClientRect().top;                    // 増やす前の、先頭の枠の位置
  S.cal.back=back+30;render();
  var again=document.querySelector('section.csec[data-day="'+fd+'"]');
  if(again)window.scrollBy(0,again.getBoundingClientRect().top-top);   // 見ていた場所がずれないよう補正する
  requestAnimationFrame(function(){busy=false;if(window.scrollY<350)loadPast()});   // 勢いよく上端まで来た場合も、続けて読み込む
}
window.addEventListener('scroll',loadPast,{passive:true});

// --- 横スワイプで前へ/次へ ---
var sx=0,sy=0,st0=0,tracking=false;
function inside(t){
  var el=t&&t.closest?t:(t&&t.parentElement);if(!el||!S.cal)return false;
  if(el.closest('.ccard'))return true;
  if(S.cal.mode==='day'&&el.closest('.dvw,.dv3'))return true;
  return false;
}
document.addEventListener('touchstart',function(ev){
  tracking=false;
  if(S.view!=='cal'||S.sheet||ev.touches.length!==1)return;
  if(!inside(ev.target))return;
  var t=ev.touches[0];sx=t.clientX;sy=t.clientY;st0=Date.now();tracking=true;
},{passive:true});
document.addEventListener('touchend',function(ev){
  if(!tracking)return;tracking=false;
  var t=ev.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
  if(Date.now()-st0>800||Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.6)return;   // 短くて横向きの動きだけ
  uact(dx<0?'cnext':'cprev');                                   // 左へスワイプ=次へ / 右へスワイプ=前へ
},{passive:true});
})();

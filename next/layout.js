/* ============================================================
 * layout.js  画面レイアウトの調整（追加スタイルと小さな動作）
 *  - 既存の ui.js / next/skin.js / next/events.js を書き換えずに、
 *    後から読み込んで「上書き」する方針のファイルです。
 *  - 4つのブロックに分かれています（上から順に読み込まれます）。
 *      1. カレンダーの上部固定と、PC・タブレット向けの幅・2カラム
 *      2. カレンダーの日付の高さ・丸印とマークの間隔、PCの2か月表示
 *      3. グループ画面の「まとめて」ボタンの再表示
 *      4. 下ナビの「カレンダー」を連続で押したときに今日へ戻る
 *  - 色は、ブロック3だけ next/views.js と同じ配色（#EAEFE8 など）を使い、
 *    他のブロックは影（rgba）と寸法だけを指定しています。
 * ============================================================ */
// ブロック1: カレンダーカードの上部固定 + 画面幅ごとのレイアウト
//  ・.ccard（カレンダー）は position:sticky で画面上部に残す（下の一覧がスクロールしても隠れない）
//  ・幅640px以上: 全体の最大幅を520→680pxに広げる（下ナビ・選択バー・追加ボタンも同じ幅に合わせる）
//  ・幅960px以上: カレンダー画面だけ2カラム（左=カレンダー400px固定表示 / 右=予定・タスク一覧）
//    #app:has(.ccard) は「カレンダー画面のときだけ」を意味する（他の画面には影響しない）
//  ・下の max-height の2行は旧設定。ブロック2の指定が後から上書きするので実際は使われない
(function(){
var st=document.createElement('style');
st.textContent=
'.ccard{position:sticky;top:0;z-index:6;margin:0;border-radius:0 0 18px 18px;box-shadow:0 3px 8px rgba(0,0,0,.10)}'+
'.hd+.ccard,.sg3+.ccard{margin-top:12px}'+
'@media(max-height:760px){.ccard .cdy{min-height:46px}}'+
'@media(max-height:640px){.ccard .cdy{min-height:40px}}'+
'@media(min-width:640px){#app,.bnav,.selbar{max-width:680px}.fab{right:max(16px,calc(50% - 324px))}}'+
'@media(min-width:960px){'+
'#app:has(.ccard){max-width:1100px;display:grid;grid-template-columns:400px minmax(0,1fr);column-gap:16px;row-gap:0;align-content:start;grid-auto-rows:auto;padding-left:16px;padding-right:16px}'+
'#app:has(.ccard)>*{grid-column:2}'+
'#app:has(.ccard)>.hd,#app:has(.ccard)>.sg3{grid-column:1/-1}'+
'#app:has(.ccard)>.ccard{grid-column:1;grid-row:span 300;align-self:start;margin:12px 0 0;top:12px;border-radius:18px;box-shadow:0 1px 2px rgba(30,60,40,.08)}'+
'#app:has(.ccard)>.csec,#app:has(.ccard)>.nt{margin-left:0;margin-right:0}'+
'#app:has(.ccard) .bnav{max-width:1100px}.fab.fabc,#app:has(.ccard) .fab{right:max(16px,calc(50% - 534px))}'+
'}';
document.head.appendChild(st);
window.__skinReg&&window.__skinReg(st);
})();
// ブロック2: 日付セルの高さを詰める / 今日の丸印と●★の間隔を空ける / PCの2か月目の見出し
//  ・.m2t は PC幅で縦に並ぶ「2か月目」の見出し（next/events.js が描画する）
//  ・.dts（●★の行）に margin-top を入れて、今日の丸印（.dnum.td）と重ならないようにしている
//  ・画面の高さが低い端末（700px以下）では日付の行をさらに少し詰める
//  ・PC幅ではカレンダーカードが画面より高くなったら、カード内だけスクロールさせる
(function(){
var st=document.createElement('style');
st.textContent='.m2t{font-weight:700;font-size:15px;padding:10px 16px 0}.ccard .cdy{min-height:44px;padding:1px 0 0}.ccard .dnum{width:28px;height:28px;font-size:15px}.ccard .cwd{padding:2px 0}.ccard .dts{height:12px;margin-top:3px;overflow:visible}.ccard .mk{font-size:9px}.ccard .mk.t{font-size:10px}@media(max-height:700px){.ccard .cdy{min-height:42px}}@media(min-width:960px){.ccard{max-height:calc(100vh - 100px);overflow:auto}#app:has(.ccard)>.ccard .m2t{padding-left:16px}}';
document.head.appendChild(st);window.__skinReg&&window.__skinReg(st);
})();
// ブロック3: グループ画面の「まとめて」ボタンを表示する
//  新しい見た目に変えた際に next/views.js が .gpaste を display:none にしていたため、
//  ここで小さな丸いボタンとして再表示する（まとめて追加の本体処理は ui.js の gBulkAdd など）
(function(){
var st=document.createElement('style');
st.textContent='.csec .gpaste{display:inline-flex;align-items:center;justify-content:center;height:42px;border:0;border-radius:22px;background:#EAEFE8;color:#0F766E;font-size:13px;font-weight:700;padding:0 12px;white-space:nowrap}.csec .gbulk{padding:0 12px 12px}';
document.head.appendChild(st);window.__skinReg&&window.__skinReg(st);
})();
// ブロック4: 下ナビの「カレンダー」ボタン
//  すでにカレンダー画面を開いている状態でもう一度押したときだけ、今日の日付に戻す。
//  他の画面（リスト等）からカレンダーに移るときは、前回の表示位置を保つ。
//  ・S.cal.sel    = 選択中の日付、S.cal.anchor = 上のカレンダーに表示する月（週）の基準日
//  ・S.cal.span   = 下の一覧に出す日数（スクロールで増えるので、今日に戻すときは初期値45日に戻す）
//  ・_u は元の uact（操作の振り分け関数）。必ず元の処理も呼んで画面を切り替える
(function(){
var _u=uact;
uact=function(a,id,v,b){
  if(a==='tab'&&v==='cal'&&S.cal&&S.view==='cal'){var t=ymd(new Date());S.cal.sel=t;S.cal.anchor=t;S.cal.span=45;var r=_u(a,id,v,b);window.scrollTo(0,0);return r}
  return _u(a,id,v,b)
};
})();

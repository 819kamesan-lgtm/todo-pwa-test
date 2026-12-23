/* ============================================================
 * evrepeat.js  予定の「繰り返し」（毎日 / 毎週 / 毎月）
 *  新しい予定を作るときに「繰り返し」と「終了日」を選べるようにする。
 *  仕組み: 保存すると、まず1回目の予定を普通に保存し、続けて2回目以降の日付を計算して、
 *          既存の「ほかの日にコピー」（event_copy）でまとめて追加する。サーバー側の変更は不要。
 *  注意:   追加された予定は、それぞれ独立した予定になる（1つを直しても、ほかは変わらない）。
 *          1回目を含めて最大52回まで。
 *  events.js の予定入力画面(overlayHtml)と uact を包んで差し込む。
 * ============================================================ */
(function(){
var MAX=52;   // 1回目を含めた最大回数
var LABEL={none:'なし',day:'毎日',week:'毎週',month:'毎月'};
// --- 日付の計算 ---
function addDays(s,n){var d=pdate(s);d.setDate(d.getDate()+n);return ymd(d)}
function addMonths(s,n){var d=pdate(s),day=d.getDate(),t=new Date(d.getFullYear(),d.getMonth()+n,1),last=new Date(t.getFullYear(),t.getMonth()+1,0).getDate();t.setDate(Math.min(day,last));return ymd(t)}   // 31日の予定は、30日までの月では月末にする
// 開始日から終了日まで、2回目以降の日付の一覧（最大 MAX-1 件）
function datesOf(start,freq,until){
  var out=[];
  for(var i=1;i<MAX;i++){
    var d=freq==='day'?addDays(start,i):freq==='week'?addDays(start,7*i):addMonths(start,i);
    if(d>until)break;out.push(d);
  }
  return out;
}
// 繰り返しを選んだときの、終了日の初期値（毎日=2週間後 / 毎週=約3か月後 / 毎月=約1年後）
function defUntil(start,freq){return freq==='day'?addDays(start,13):freq==='week'?addDays(start,77):addMonths(start,11)}
// --- 見た目なし（既存の行のスタイルを使う） ---
// --- 予定入力画面に「繰り返し」の行を足す（新しい予定のときだけ） ---
var _o=overlayHtml;
overlayHtml=function(){
  var h=_o(),sh=S.sheet;
  if(!sh||sh.type!=='event'||!sh.isNew||S.sub)return h;
  var r=sh.rep=sh.rep||{freq:'none',until:''},on=r.freq!=='none';
  var opts=Object.keys(LABEL).map(function(k){return '<option value="'+k+'"'+(r.freq===k?' selected':'')+'>'+LABEL[k]+'</option>'}).join('');
  // 既存の「予定表」の行の前に、同じ行の並びとして差し込む（events2.js の参加メンバー行の後ろ）
  var rows='<div class="sr2"><span class="k">繰り返し</span><span class="v'+(on?' on':'')+'">'+LABEL[r.freq]+'</span>'+ic('chev',18)+'<select class="ovs" data-uchg="evrep" aria-label="繰り返し">'+opts+'</select></div>';
  if(on){
    var un=r.until||defUntil(sh.e.date,r.freq),n=datesOf(sh.e.date,r.freq,un).length+1;
    rows+='<div class="sr2"><span class="k">終了日（全'+n+'回）</span><span class="evchips"><input id="ev-until" class="evin dt" type="date" value="'+esc(un)+'"></span></div>';
  }
  var mark='<div class="sr2"><span class="k">予定表</span>';
  var i=h.indexOf(mark);
  if(i<0)return h;
  h=h.slice(0,i)+rows+h.slice(i);
  return h.replace('<div class="hint">繰り返しの予定は、追加したあとに「ほかの日にコピー」でまとめて入れられます。</div>','');
};
// --- 選択の変更 ---
document.addEventListener('change',function(ev){
  var t=ev.target,sh=S.sheet;
  if(!sh||sh.type!=='event'||!sh.isNew)return;
  var a=t.getAttribute&&t.getAttribute('data-uchg');
  if(a==='evrep'){
    var d=document.getElementById('ev-d1');if(d&&d.value)sh.e.date=d.value;
    sh.rep={freq:t.value,until:t.value==='none'?'':defUntil(sh.e.date,t.value)};render();
  }else if(t.id==='ev-until'&&sh.rep){sh.rep.until=t.value;render()}
});
// --- 保存: 1回目を保存してから、2回目以降をまとめてコピーする ---
var _u=uact;
uact=function(a,id,v,b){
  var sh=S.sheet;
  if(a==='evsave'&&sh&&sh.type==='event'&&sh.isNew&&sh.rep&&sh.rep.freq!=='none'){
    var u=document.getElementById('ev-until'),d1=document.getElementById('ev-d1'),base=(d1&&d1.value)||sh.e.date,until=(u&&u.value)||sh.rep.until,freq=sh.rep.freq,eid=sh.e.id;
    if(!until||until<=base){toast('終了日は、開始日より後の日にしてください');return}
    _u(a,id,v,b);                                  // 1回目の保存（名前が空などで失敗したら、画面が閉じないのでここで終わる）
    if(S.sheet)return;
    S.copyAsk=null;                                // 「コピーしますか？」は出さない
    var src=S.events.filter(function(e){return e.id===eid})[0];if(!src){render();return}
    var dates=datesOf(src.date,freq,until);
    if(!dates.length){render();return}
    var span=Math.round((pdate(src.endDate||src.date)-pdate(src.date))/864e5),tmp=[];
    dates.forEach(function(d){var e2=pdate(d);e2.setDate(e2.getDate()+span);var c=Object.assign({},src,{id:'tmp-'+uuid(),date:d,endDate:ymd(e2),due:src.start?d+'T'+src.start:d});tmp.push(c.id);S.events.push(c)});
    render();saveCache();toast((dates.length+1)+'回分の予定を入れました');
    enqueue('event_copy',{id:src.id,dates:dates}).then(function(r){S.events=S.events.filter(function(e){return tmp.indexOf(e.id)<0}).concat(r.events||[]);saveCache();render()}).catch(failOp('繰り返しの予定を入れられませんでした'));
    return;
  }
  return _u(a,id,v,b)
};

// ============================================================
// 繰り返しの予定を、まとめて消す
//  繰り返しで入れた予定は1回ずつ独立していて、印は付いていない。
//  そこで「名前・開始と終了の時間・予定表の人が同じ予定」を、同じ繰り返しの仲間として扱う。
//  すでにある予定の詳細画面に、仲間が2件以上あるときだけボタンを出す。
//    ・これ以降の同じ予定を削除（この日を含め、これより後の仲間）
//    ・同じ予定をすべて削除（過去の分も含む）
//  消す前に、件数と期間を出して確認する。サーバーへは1件ずつ event_remove を送る。
// ============================================================
function key(e){return [e.title||'',e.start||'',e.end||'',e.allDay?'1':'0',e.calOwner||''].join('|')}
function mates(id){
  var me=S.events.filter(function(e){return e.id===id})[0];if(!me)return [];
  return S.events.filter(function(e){return key(e)===key(me)}).sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:0});
}
function fmt(d){var x=pdate(d);return (x.getMonth()+1)+'/'+x.getDate()}
var _o2=overlayHtml;
overlayHtml=function(){
  var h=_o2(),sh=S.sheet;
  if(!sh||sh.type!=='event'||sh.isNew||S.sub)return h;
  var ms=mates(sh.e.id);if(ms.length<2)return h;
  var fut=ms.filter(function(e){return e.date>=sh.e.date}).length;
  var btn='<button class="delb" data-u="evdelfut">これ以降の同じ予定を削除（'+fut+'件）</button><button class="delb" data-u="evdelall">同じ予定をすべて削除（'+ms.length+'件）</button><div class="hint">名前・時間・予定表の人が同じ予定を、同じ繰り返しとして扱います。</div>';
  var mark='<button class="delb" data-u="evdel">';
  var i=h.indexOf(mark);if(i<0)return h;
  var j=h.indexOf('</button>',i)+9;
  return h.slice(0,j)+btn+h.slice(j);
};
var _u2=uact;
uact=function(a,id,v,b){
  var sh=S.sheet;
  if((a==='evdelfut'||a==='evdelall')&&sh&&sh.type==='event'&&!sh.isNew){
    var ms=mates(sh.e.id),base=sh.e.date;
    if(a==='evdelfut')ms=ms.filter(function(e){return e.date>=base});
    if(ms.length<2&&a==='evdelall')ms=ms;                       // 1件だけでも、確認のうえ消せる
    if(!ms.length)return;
    if(!confirm('「'+ms[0].title+'」を'+ms.length+'件削除します（'+fmt(ms[0].date)+'〜'+fmt(ms[ms.length-1].date)+'）。元に戻せません。よろしいですか。'))return;
    var ids=ms.map(function(e){return e.id});
    S.events=S.events.filter(function(e){return ids.indexOf(e.id)<0});
    S.sheet=null;S.sub=null;render();saveCache();toast(ids.length+'件の予定を削除しました');
    ids.forEach(function(x){enqueue('event_remove',{id:x}).catch(failOp('削除できませんでした'))});
    return;
  }
  return _u2(a,id,v,b)
};
})();

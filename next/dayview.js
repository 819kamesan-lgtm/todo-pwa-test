/* ============================================================
 * dayview.js  カレンダーの「日」表示（時間軸つき）
 *  - PC幅(960px以上)では、選んだ日から3日分を横に並べる（スマホ幅は1日）。
 *  - 上の「月 / 週」切り替えのうち「週」を「日」に置き換える（週表示のコードは events.js に残してあるが、ボタンは出さない）。
 *  - 日表示は、上の週の帯（日付を選ぶ）の下に、選んだ日の時間軸を出す。
 *      ・家族（メンバー）ごとに縦の列を並べ、予定を時間の位置に置く
 *      ・同じ時間に2人以上の予定があると、その時間帯に色の帯を引き、上に「重なり」を一覧で出す
 *      ・終日の予定と、時間のないタスクは、時間軸の上の「終日」の行にまとめる
 *      ・時間つきのタスクは ★ つきで30分の枠として置く
 *  - 「前へ / 次へ」は日表示のときは1日ずつ動く
 *  - events.js などは書き換えず、calView と uact を包んで後から差し込む
 *  予定の持ち方（events.js 参照）: date/endDate=日付, start/end="HH:MM"(終日は空), calOwner=予定表の人, members=参加メンバーのID配列
 * ============================================================ */
(function(){
// --- 見た目 ---
var st=document.createElement('style');
st.textContent='.dvw{padding:0 0 96px}.dvt{font-weight:700;font-size:16px;padding:12px 16px 4px}.dvt small{font-weight:400;font-size:12px;color:#5B636B;margin-left:6px}'+
'.dvov{margin:4px 12px 8px;padding:8px 12px;border-radius:12px;background:#FFF4D6;color:#1F2328;font-size:13px;line-height:1.5}.dvov b{font-size:12px;color:#8A5A00}.dvov.ok{background:#EAEFE8;color:#5B636B}'+
'.dvr{display:flex}.dvr>.dvcs{flex:1}.dvg{flex:none;width:36px;position:relative}.dvcs{flex:1;min-width:0;display:flex}.dvc{flex:1;min-width:0}'+
'.dvbar{position:absolute;left:0;top:0;bottom:0;width:4px}'+
'.dva{border-top:1px solid #EAEFE8;border-bottom:1px solid #EAEFE8;min-height:28px}.dva .dvg{font-size:10px;color:#5B636B;padding:6px 2px 0 6px}.dva .dvc{padding:3px 2px;display:flex;flex-direction:column;gap:2px}'+
'.dvchip{position:relative;display:block;width:100%;border:0;border-radius:4px;padding:3px 4px 3px 9px;font-size:11px;line-height:1.3;text-align:left;color:#1F2328;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;background:#EAEFE8}'+
'.dvb{position:relative}.dvb .dvg span{position:absolute;right:4px;font-size:10px;color:#5B636B;transform:translateY(-6px)}'+
'.dvb .dvc{position:relative}.dvln{position:absolute;left:36px;right:0;height:0;border-top:1px solid #EAEFE8}'+
'.dvband{position:absolute;left:36px;right:0;background:rgba(227,181,5,.16);pointer-events:none;z-index:0}'+
'.dvev{position:absolute;box-sizing:border-box;border:0;border-radius:6px;padding:2px 4px 2px 9px;font-size:11px;line-height:1.25;text-align:left;color:#1F2328;overflow:hidden;z-index:1}.dvev small{display:block;font-size:10px;color:#5B636B}.dvev.tk{border:1px dashed #5B636B}.dvchip small{margin-left:6px;color:#5B636B;font-size:10px}'+
/* タスクの完了ボタン（丸）。タップで完了にする（1秒待ちは tapdelay.js が担当） */
'.dvk.rc{position:absolute;width:30px;height:30px;z-index:3}.dvk .cc{width:18px;height:18px;border-width:2px}.dvw{position:relative}.dvw .dvchip{padding-left:32px;min-height:30px;display:flex;align-items:center}.dvw .dvk{left:1px;top:0}.dvev.tk{padding-right:32px}.dvchip.pnd,.dvev.pnd{text-decoration:line-through;opacity:.55}'+
'.dvnow{position:absolute;left:30px;right:0;height:0;border-top:2px solid #D93025;z-index:2;pointer-events:none}'+
'.dvemp{padding:16px;font-size:13px;color:#5B636B;text-align:center}'+
// PC幅の3日表示: 左のカレンダーを細くして、3日分の時間軸の幅を広げる
'.dv3{display:flex;gap:14px}.dv3 .dvw{flex:1;min-width:0}.dv3 .dvw+.dvw{border-left:1px solid #EAEFE8;padding-left:10px}'+
'@media(min-width:960px){#app:has(.dv3){max-width:1400px;grid-template-columns:300px minmax(0,1fr)}#app:has(.dv3) .bnav{max-width:1400px}.dv3 .dvev{font-size:11px}}';
document.head.appendChild(st);window.__skinReg&&window.__skinReg(st);
// --- 小さな道具 ---
var PAL=['#3DBE74','#F06FA6','#9B6BE0','#E3B505','#4DB5F0'];   // メンバーの予定色（events.js と同じ5色）
var PX=0.75;                                                    // 1分あたりの高さ(px)。1時間=45px
function colorOf(id){var m=member(id),n=0;if(m&&typeof m.calColor==='number')n=m.calColor;else S.members.forEach(function(x,i){if(x.id===id)n=i});return PAL[n%PAL.length]}
function nameOf(id){return id===S.me.id?'自分':((member(id)||{}).name||'')}
function initOf(id){var m=member(id),ic=m&&m.icon;if(ic&&ic.length<=4)return ic;return id===S.me.id?'自':((m&&m.name)||'?').charAt(0)}
function mins(hm){var p=String(hm||'').split(':');return (parseInt(p[0],10)||0)*60+(parseInt(p[1],10)||0)}
function hm(m){var h=Math.floor(m/60),n=m%60;return h+':'+(n<10?'0':'')+n}
// --- 選んだ日の項目を集める ---
// 人ごとの列は作らず、その日の項目を1つの並びにまとめる。同じ予定を複数人で共有していても1件。
// 項目={id,title,kind:'e'|'t',who:[メンバーID],s,e}（s,eは分。終日・時間なしは s,e なし）
function collect(D){
  var allday=[],timed=[],ok={};S.members.forEach(function(m){ok[m.id]=1});
  S.events.forEach(function(e){
    if(e.date>D||(e.endDate||e.date)<D)return;
    var who=[e.calOwner].concat(e.members||[]).filter(function(x,i,a){return x&&a.indexOf(x)===i&&ok[x]});
    var it={id:e.id,title:e.title,kind:'e',who:who};
    if(!e.start){allday.push(it);return}
    it.s=(e.date===D)?mins(e.start):0;                                   // 前日からの続きは0:00から
    it.e=((e.endDate||e.date)===D)?(e.end?mins(e.end):it.s+60):1440;   // 翌日以降に続くなら24:00まで
    if(it.e<=it.s)it.e=it.s+30;
    timed.push(it);
  });
  (calMapU()[D]||[]).forEach(function(t){
    var it={id:t.id,title:t.title,kind:'t',who:ok[t.assignee]?[t.assignee]:[]};   // 担当者が未設定・不明でも消さずに、灰色で出す
    if(t.due&&t.due.length>10){it.s=mins(t.due.slice(11,16));it.e=it.s+30;timed.push(it)}
    else allday.push(it);
  });
  return {allday:allday,timed:timed};
}
// 時間が重なる項目を、横に並べるための段(lane)に割り当てる。重なっていなければ全部1段（横幅いっぱい）
function lanes(list){
  list.sort(function(a,b){return a.s-b.s||a.e-b.e});
  var ends=[];
  list.forEach(function(it){var k=0;while(k<ends.length&&ends[k]>it.s)k++;it.lane=k;ends[k]=it.e});
  list.forEach(function(it){var n=it.lane+1;list.forEach(function(o){if(o.s<it.e&&o.e>it.s)n=Math.max(n,o.lane+1)});it.n=n});
}
// 別々の予定が同じ時間にある区間を求める（タスクは含めない）
function overlaps(timed){
  var ev=timed.filter(function(it){return it.kind==='e'}),pts=[];
  ev.forEach(function(it){pts.push(it.s);pts.push(it.e)});
  pts=pts.filter(function(x,i,a){return a.indexOf(x)===i}).sort(function(a,b){return a-b});
  var segs=[];
  for(var i=0;i+1<pts.length;i++){
    var a=pts[i],b=pts[i+1],on=ev.filter(function(it){return it.s<b&&it.e>a});
    if(on.length<2)continue;
    var who=[];on.forEach(function(it){it.who.forEach(function(w){if(who.indexOf(w)<0)who.push(w)})});
    var key=on.map(function(it){return it.id}).sort().join(',');         // 同じ予定の組が続く区間は1つにまとめる
    if(segs.length&&segs[segs.length-1].e===a&&segs[segs.length-1].key===key)segs[segs.length-1].e=b;else segs.push({s:a,e:b,key:key,who:who});
  }
  return segs;
}
// 項目の色: 左端の帯は、関わる人の色を縦に分けて並べる（1人なら単色）。塗りは先頭の人の色を薄くしたもの
function bar(it){
  var cs=it.who.map(colorOf);if(!cs.length)return 'background:#5B636B';if(cs.length===1)return 'background:'+cs[0];
  var st=[];cs.forEach(function(c,i){st.push(c+' '+(i*100/cs.length)+'% '+((i+1)*100/cs.length)+'%')});
  return 'background:linear-gradient(to bottom,'+st.join(',')+')';
}
function whoLabel(it){return it.who.length?it.who.map(nameOf).join('・'):'担当なし'}
// --- 日表示のHTML ---
// 時間軸の範囲は 7:00〜22:00 を基本に、はみ出す予定があれば広げる（複数日を並べるときは全日で共通にする）
function rangeOf(data){
  // 前日から/翌日へ続く部分(0:00・24:00)では範囲を広げず、はみ出す分は切って表示する
  var lo=420,hi=1320;
  data.timed.forEach(function(it){if(it.s>0)lo=Math.min(lo,Math.floor(it.s/60)*60);if(it.e<1440)hi=Math.max(hi,Math.ceil(it.e/60)*60);else if(it.s>0)hi=Math.max(hi,Math.min(1440,Math.ceil((it.s+120)/60)*60))});   // 夜に始まって翌日へ続く予定は、24:00まで軸を伸ばす
  return {lo:lo,hi:hi};
}
// 1日分のHTML。lo/hi=時間軸の範囲、gutter=左端の時刻目盛りを出すか
// タスクの完了ボタン（丸）。data-u="done" は既存の完了処理と同じ
function ckBtn(id,style){return '<button class="rc dvk" data-u="done" data-id="'+esc(id)+'" aria-label="完了にする"'+(style?' style="'+style+'"':'')+'><span class="cc"></span></button>'}
function dayBlock(D,data,lo,hi,gutter){
  var cnt=data.timed.length+data.allday.length;
  // 時間軸の範囲の外に完全に出ている項目（例: 前日から続く夜行バスの 0:00〜6:00）は、終日の行に時間つきで出す
  var timed=data.timed.filter(function(it){return it.e>lo&&it.s<hi}),allday=data.allday.concat(data.timed.filter(function(it){return !(it.e>lo&&it.s<hi)}).map(function(it){return Object.assign({},it,{t:hm(it.s)+'〜'+hm(it.e)})}));
  var d=pdate(D),isToday=D===ymd(new Date());
  lanes(timed);
  var nmax=1;timed.forEach(function(it){nmax=Math.max(nmax,it.n)});
  // 日ごとの幅: 同時に重なる予定が多い日ほど広く。何も入っていない日は細く
  var h='<section class="dvw" style="flex:'+(cnt?nmax:0.6)+' 1 0"><div class="dvt">'+(isToday?'今日 ・ ':'')+fmtMDW(d)+'<small>'+cnt+'件</small></div>';
  var segs=overlaps(timed);                                              // 重なる時間帯は、時間軸に黄色い帯で示す（文章での案内は出さない）
  if(!cnt)h+='<div class="dvemp">この日の予定・タスクはありません</div>';
  var gt='<div class="dvg"'+(gutter?'':' style="width:0"')+'>';
  // 終日の行（終日の予定、時間のないタスク）
  if(allday.length){
    h+='<div class="dvr dva">'+gt+(gutter?'終日':'')+'</div><div class="dvcs"><div class="dvc">'+allday.map(function(it){var chip='<button class="dvchip" data-u="'+(it.kind==='e'?'evopen':'open')+'" data-id="'+esc(it.id)+'"><i class="dvbar" style="'+bar(it)+'"></i>'+(it.kind==='t'?'★ ':'')+esc(it.title)+'<small>'+(it.t?it.t+'　':'')+esc(whoLabel(it))+'</small></button>';return it.kind==='t'?'<div class="dvw">'+ckBtn(it.id,'')+chip+'</div>':chip}).join('')+'</div></div></div>';
  }
  // 時間軸の本体
  var H=(hi-lo)*PX,gw=gutter?36:0;
  h+='<div class="dvr dvb" style="height:'+H+'px">'+gt;
  if(gutter)for(var m=lo;m<=hi;m+=60)h+='<span style="top:'+((m-lo)*PX)+'px">'+(m/60)+':00</span>';
  h+='</div>';
  for(var m2=lo;m2<=hi;m2+=60)h+='<div class="dvln" style="left:'+gw+'px;top:'+((m2-lo)*PX)+'px"></div>';
  segs.forEach(function(g){h+='<div class="dvband" style="left:'+gw+'px;top:'+((g.s-lo)*PX)+'px;height:'+((g.e-g.s)*PX)+'px"></div>'});
  h+='<div class="dvcs"><div class="dvc">'+timed.map(function(it){
    var s0=Math.max(it.s,lo),e0=Math.min(it.e,hi),top=(s0-lo)*PX,ht=Math.max((e0-s0)*PX-1,18),w=100/it.n,c1=it.who.length?colorOf(it.who[0]):'#5B636B';
    return '<button class="dvev'+(it.kind==='t'?' tk':'')+'" style="top:'+top+'px;height:'+ht+'px;left:'+(it.lane*w)+'%;width:calc('+w+'% - 1px);background:'+c1+'33" data-u="'+(it.kind==='e'?'evopen':'open')+'" data-id="'+esc(it.id)+'"><i class="dvbar" style="'+bar(it)+'"></i>'+(it.kind==='t'?'★ ':'')+esc(it.title)+(ht>=30?'<small>'+hm(it.s)+(it.kind==='e'?'〜'+hm(it.e):'')+'　'+esc(whoLabel(it))+'</small>':'')+'</button>'+(it.kind==='t'?ckBtn(it.id,'left:calc('+(it.lane*w+w)+'% - 32px);top:'+top+'px;height:'+Math.min(30,ht)+'px'):'')
  }).join('')+'</div></div>';
  if(isToday){var n=new Date(),nm=n.getHours()*60+n.getMinutes();if(nm>=lo&&nm<=hi)h+='<div class="dvnow" style="left:'+(gw?30:0)+'px;top:'+((nm-lo)*PX)+'px"></div>'}
  h+='</div></section>';
  return h;
}
// 日表示の全体: スマホ幅は選んだ日の1日分、PC幅(960px以上)は選んだ日から3日分を横に並べる
function dayHtml(){
  var n=window.matchMedia('(min-width:960px)').matches?3:1,days=[],datas=[],lo=420,hi=1320;
  for(var i=0;i<n;i++){var d=pdate(S.cal.sel);d.setDate(d.getDate()+i);var D=ymd(d),dt=collect(D),r=rangeOf(dt);days.push(D);datas.push(dt);lo=Math.min(lo,r.lo);hi=Math.max(hi,r.hi)}
  if(n===1)return dayBlock(days[0],datas[0],lo,hi,true);
  return '<div class="dv3">'+days.map(function(D,i){return dayBlock(D,datas[i],lo,hi,i===0)}).join('')+'</div>';
}
// --- calView を包む: 日表示のときは、週の帯（上）+ 時間軸（下）に組み替える ---
var _cv=calView;
calView=function(){
  if(S.cal.mode==='week')S.cal.mode='day';                       // 週表示は廃止。古い状態が残っていたら日表示にする
  var day=S.cal.mode==='day',h;
  if(day){S.cal.mode='week';try{h=_cv()}finally{S.cal.mode='day'}}  // 週の帯と日付選択は、元の週表示の描画を借りる
  else h=_cv();
  // 「週」ボタンを「日」ボタンに差し替える
  var a=h.indexOf('<button data-u="cmode" data-v="week"');
  if(a>=0){var b=h.indexOf('</button>',a)+9;h=h.slice(0,a)+'<button data-u="cmode" data-v="day" class="'+(day?'on':'')+'">日</button>'+h.slice(b)}
  if(!day)return h;
  var k=h.indexOf('<section class="csec"');                         // ここから下は週表示の一覧なので、時間軸に置き換える
  if(k<0)k=h.length;
  return h.slice(0,k)+dayHtml();
};
// --- uact を包む: 「日」ボタンと、日表示での前へ/次へ(1日ずつ) ---
var _u=uact;
uact=function(a,id,v,b){
  if(a==='cmode'&&v==='day'){S.cal.mode='day';S.cal.anchor=S.cal.sel;render();return}
  if((a==='cprev'||a==='cnext')&&S.view==='cal'&&S.cal.mode==='day'){
    var d=pdate(S.cal.sel);d.setDate(d.getDate()+(a==='cnext'?1:-1));
    S.cal.sel=ymd(d);S.cal.anchor=S.cal.sel;render();return
  }
  return _u(a,id,v,b)
};
})();

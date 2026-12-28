/* ============================================================
 * caltext.js  月カレンダーの日付セルに予定の文字を出す（デザインD案）
 *  ・時間指定のある予定 … 文字チップ（左端に担当者の色の線）
 *  ・終日の予定 / 日をまたぐ予定 … 担当者の色の薄い帯（日をまたぐ予定は1本につながる。週が変わると切れて、月曜に名前を再表示）
 *  ・タスク … 日付の下に、グループの色の ● だけを並べる（★は使わない）
 *  ・1日に出す予定は2件まで。3件目以降は「+N」
 *  やり方: calView() が返すHTMLの中の各セル（.cdy）の .dts の中身だけを、ここで作り直して差し替える。
 *  events.js の本体は触らない。他の calView の上書き（dayview.js など）より後に読み込む。
 * ============================================================ */
(function(){
var PAL=["#3DBE74","#F06FA6","#9B6BE0","#E3B505","#4DB5F0"];
function ownerColor(id){
  try{
    var m=member(id);
    if(m&&typeof m.calColor==="number")return PAL[m.calColor%PAL.length];
    var n=0;S.members.forEach(function(x,i){if(x.id===id)n=i;});
    return PAL[n%PAL.length];
  }catch(e){return PAL[0];}
}
function isAd(e){return !e.start||(e.endDate&&e.endDate>e.date);}
function evMap(){
  var m={};
  (S.events||[]).forEach(function(t){
    var a=pdate(t.date),b=pdate(t.endDate||t.date),k=0;
    while(a<=b&&k<62){var y=ymd(a);(m[y]=m[y]||[]).push(t);a.setDate(a.getDate()+1);k++;}
  });
  Object.keys(m).forEach(function(y){
    var ad=m[y].filter(isAd),tm=m[y].filter(function(e){return !isAd(e);});
    ad.sort(function(p,q){return (p.date<q.date?-1:p.date>q.date?1:0)||String(p.id).localeCompare(String(q.id));});
    tm.sort(function(p,q){return (p.start||0)-(q.start||0);});
    m[y]=ad.concat(tm);
  });
  return m;
}
function seg(e,day,col){
  var c=ownerColor(e.calOwner),t=esc(e.title||"");
  if(!isAd(e))return '<span class="ctc" style="--c:'+c+'"><i></i><span>'+t+'</span></span>';
  var end=e.endDate||e.date,first=day===e.date,last=day===end,multi=end>e.date;
  var show=first||col===0;
  return '<span class="ctb'+(first?" f":"")+(last?" l":"")+(multi?" m":"")+'" style="--c:'+c+'">'+(show?'<span class="ctx">'+t+'</span>':'')+'</span>';
}
function dots(tasks){
  var h="";
  (tasks||[]).slice(0,4).forEach(function(k){
    var g=(k.groups||[]).map(grp).filter(Boolean)[0],c=g?GC[g.color]:"#5B636B";
    h+='<span style="color:'+c+'">●</span>';
  });
  return '<span class="ctd">'+h+'</span>';
}
function inner(day,evs,tasks){
  var col=(pdate(day).getDay()+6)%7,h="";
  evs.slice(0,2).forEach(function(e){h+=seg(e,day,col);});
  if(evs.length>2)h+='<span class="ctm">+'+(evs.length-2)+'</span>';
  return h+dots(tasks);
}
var st=document.createElement("style");
st.textContent=
'.ccard .cdy{min-height:64px;padding:2px 1px 0;align-items:stretch;gap:2px;min-width:0;text-align:left}'+
'.ccard .cdy .dnum{width:22px;height:22px;font-size:13px;align-self:center;flex:none}'+
'.ccard .cdy .dts{display:flex;flex-direction:column;gap:2px;height:auto;margin-top:0;align-items:stretch;justify-content:flex-start;overflow:visible;min-width:0}'+
'.cdy.dim .dts{opacity:.55}'+
'.ctc{display:flex;align-items:center;height:13px;border-radius:3px;background:rgba(127,127,127,.16);overflow:hidden;white-space:nowrap;font-size:9px;line-height:13px;min-width:0}'+
'.ctc i{display:block;width:3px;height:13px;align-self:flex-start;background:var(--c);flex:none;margin-right:2px;border-radius:0}'+
'.ctc span{overflow:hidden}'+
'.ctb{display:block;height:13px;margin:0 -1px;background:color-mix(in srgb,var(--c) 20%,transparent);font-size:9px;line-height:13px;font-weight:700;position:relative}'+
'.ctb.f{margin-left:0;border-radius:3px 0 0 3px}.ctb.l{margin-right:0;border-radius:0 3px 3px 0}.ctb.f.l{border-radius:3px;overflow:hidden}'+
'.ctb .ctx{position:relative;z-index:2;padding:0 2px;white-space:nowrap}'+
'.ctb:not(.m) .ctx{display:block;overflow:hidden}'+
'.ctm{font-size:9px;line-height:10px;color:#5B636B;text-align:center}'+
'.ctd{display:flex;gap:1px;height:10px;align-items:center;justify-content:center;line-height:10px;font-size:9px}'+
'@media(max-height:760px){.ccard .cdy{min-height:58px}}';
document.head.appendChild(st);window.__skinReg&&window.__skinReg(st);
var base=calView;
calView=function(){
  var html=base.apply(this,arguments);
  try{
    var em=evMap(),tm=calMapU();
    html=html.replace(/(<button class="cdy[^"]*" data-u="cday" data-v="(\d{4}-\d\d-\d\d)">.*?<span class="dts">).*?(<\/span><\/button>)/g,
      function(_,a,day,z){return a+inner(day,em[day]||[],tm[day]||[])+z;});
  }catch(e){}
  return html;
};
})();

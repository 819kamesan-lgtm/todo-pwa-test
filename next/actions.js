(function(){
var st=document.createElement('style');
st.textContent='.selbar{gap:6px;padding-left:12px;padding-right:12px}.selbar span{font-size:14px;white-space:nowrap}.selbar button{padding:0 11px;font-size:14px;white-space:nowrap}.selbar .dg{background:#FDECEC;color:#B42318}.selbar .dg:disabled{opacity:.4}.selbar .s:disabled{opacity:.4}.dsh .in{width:100%;margin:8px 0 12px}.dsh .bt{display:flex;align-items:center;justify-content:center;width:100%;height:48px;border:0;border-radius:12px;font-size:16px;font-weight:700;margin-top:8px}.dsh .bt.ok{background:#0F766E;color:#fff}.dsh .bt.cl{background:#E8E6DE;color:#1F2328}';
document.head.appendChild(st);window.__skinReg&&window.__skinReg(st);
var _r=render;
render=function(){
  _r();
  if(!S.me||!S.sel||(S.view!=='list'&&S.view!=='group'))return;
  var bar=document.querySelector('.selbar');if(!bar)return;
  var n=Object.keys(S.sel).length;
  var sp=bar.querySelector('span');if(sp)sp.textContent=n+'件';
  var g=bar.querySelector('.p');if(g){g.textContent='グループ';g.classList.remove('p');g.classList.add('s');g.disabled=!n}
  var d=n?'':' disabled';
  g&&g.insertAdjacentHTML('afterend','<button class="s" data-u="seldue"'+d+'>期限</button><button class="dg" data-u="seldel"'+d+'>削除</button>');
  if(S.dpick){
    var app=document.getElementById('app');
    app.insertAdjacentHTML('beforeend','<div class="selov" data-u="seldclose"><div class="selsh dsh" data-u="selnop"><h2>'+n+'件の期限を設定</h2><input class="in" type="date" id="sel-due" value="'+ymd(new Date())+'"><button class="bt ok" data-u="seldapply">この日にする</button><button class="bt cl" data-u="seldclear">期限をなくす</button><button class="bt" data-u="seldclose" style="background:transparent;color:#5B636B">キャンセル</button></div></div>');
  }
};
function pay(t){return taskPayload(t)}
function targets(){return Object.keys(S.sel||{}).map(findTask).filter(function(t){return t&&!t.done})}
var _u=uact;
uact=function(a,id,v,b){
  if(a==='seldue'){if(S.sel&&Object.keys(S.sel).length){S.dpick=true;render()}return}
  if(a==='seldclose'){S.dpick=false;render();return}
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
  if(a==='seldel'){
    var ids=Object.keys(S.sel||{});if(!ids.length)return;
    if(!confirm(ids.length+'件のタスクを削除します。よろしいですか。'))return;
    S.tasks=S.tasks.filter(function(x){return ids.indexOf(x.id)<0});
    ids.forEach(function(i){enqueue('remove',{id:i}).catch(failOp('削除できませんでした'))});
    S.sel=null;S.dpick=false;saveCache();render();toast(ids.length+'件を削除しました');return
  }
  if(a==='selcancel'||a==='nav'){S.dpick=false}
  return _u(a,id,v,b)
};
})();

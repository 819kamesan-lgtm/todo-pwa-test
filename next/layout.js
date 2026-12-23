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
(function(){
var st=document.createElement('style');
st.textContent='.m2t{font-weight:700;font-size:15px;padding:10px 16px 0}.ccard .cdy{min-height:44px;padding:1px 0 0}.ccard .dnum{width:28px;height:28px;font-size:15px}.ccard .cwd{padding:2px 0}.ccard .dts{height:12px;margin-top:3px;overflow:visible}.ccard .mk{font-size:9px}.ccard .mk.t{font-size:10px}@media(max-height:700px){.ccard .cdy{min-height:42px}}@media(min-width:960px){.ccard{max-height:calc(100vh - 100px);overflow:auto}#app:has(.ccard)>.ccard .m2t{padding-left:16px}}';
document.head.appendChild(st);window.__skinReg&&window.__skinReg(st);
})();
(function(){
var st=document.createElement('style');
st.textContent='.csec .gpaste{display:inline-flex;align-items:center;justify-content:center;height:42px;border:0;border-radius:22px;background:#EAEFE8;color:#0F766E;font-size:13px;font-weight:700;padding:0 12px;white-space:nowrap}.csec .gbulk{padding:0 12px 12px}';
document.head.appendChild(st);window.__skinReg&&window.__skinReg(st);
})();
(function(){
var _u=uact;
uact=function(a,id,v,b){
  if(a==='tab'&&v==='cal'&&S.cal){var t=ymd(new Date());S.cal.sel=t;S.cal.anchor=t;S.cal.span=45;var r=_u(a,id,v,b);window.scrollTo(0,0);return r}
  return _u(a,id,v,b)
};
})();

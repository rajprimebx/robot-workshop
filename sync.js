/* Report sync for the kids' apps. Each app sets window.REPORT_SYNC = {app:'lab', report:()=>text} and has <div id="rsync"></div> in its grown-ups page.
   A grown-up pastes a private web address (their own Google script) there once. After that the app sends its report the first time it is opened each day,
   and again when it is put away after play. The address is kept only on this iPad, never in this public code. It can add reports; it cannot read anything. */
(function(){
'use strict';
var C=window.REPORT_SYNC; if(!C||!C.app) return;
var UK='kidsReportSync.url', SK='kidsReportSync.'+C.app, busy=false, msg='', opened=Date.now();
function get(k){ try{ return localStorage.getItem(k)||''; }catch(e){ return ''; } }
function put(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
function st(){ try{ return JSON.parse(get(SK))||{}; }catch(e){ return {}; } }
function day(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
/* Google's script garbles picture characters, so send ingredient names instead of emoji. */
var EM={'🌰':'chestnut','🍓':'strawberry','💎':'gem','🍄':'mushroom','🐚':'shell','⭐':'star'};
function plain(t){ return String(t||'').replace(/[\u{1F000}-\u{1FAFF}\u2B50]\uFE0F?/gu,function(x){ x=x.replace('\uFE0F',''); return EM[x]||''; }); }
function clean(u){ var m=String(u||'').match(/https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]{20,}\/exec/); return m?m[0]:''; }
async function send(quiet){
  var url=clean(get(UK)); if(!url||busy) return false; busy=true; if(!quiet){ msg='Sending…'; draw(); }
  var ok=false;
  try{
    var text=plain(C.report()).slice(0,60000);
    var o={method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({v:1,app:C.app,day:day(),report:text})};
    var t=new Promise(function(_,no){ setTimeout(function(){ no(new Error('slow')); },30000); });
    var r=await Promise.race([fetch(url,o),t]); var j=JSON.parse(await r.text()); ok=!!j.ok;
  }catch(e){ ok=false; }
  busy=false;
  if(ok){ var s=st(); s.day=day(); s.at=Date.now(); put(SK,JSON.stringify(s)); }
  msg=ok?'':(quiet?'':'It did not go through. Check the Wi-Fi and the address, then try again.'); draw(); return ok;
}
/* when it goes away after at least 2 minutes of being open: best effort. The next day's opening sends it anyway. */
document.addEventListener('visibilitychange',function(){
  if(!document.hidden){ opened=Date.now(); daily(); return; }
  var url=clean(get(UK)); if(!url||Date.now()-opened<120000) return;
  try{ var b=JSON.stringify({v:1,app:C.app,day:day(),report:plain(C.report()).slice(0,18000)}); fetch(url,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain;charset=utf-8'},body:b}).catch(function(){}); }catch(e){}
});
function daily(){ if(clean(get(UK)) && st().day!==day()) send(true); }
setTimeout(daily,4000);
/* newer version on the site? refresh, but only on the start page (Ajay's two apps have their own copy of this) */
async function fresh(){ var A=window.APP_BUILD; if(!A) return; try{
  var v=(await (await fetch('version.txt?t='+Date.now(),{cache:'no-store'})).text()).trim();
  if(!/^[0-9a-z-]{8,20}$/.test(v)||v===A.v||sessionStorage.getItem('upd')===v) return;
  await (await fetch(location.href.split('#')[0],{cache:'reload'})).text();
  if(A.idle()){ sessionStorage.setItem('upd',v); location.reload(); }
}catch(e){} }
fresh(); document.addEventListener('visibilitychange',function(){ if(!document.hidden) fresh(); });
/* ---- grown-ups panel ---- */
function draw(){
  var h=document.getElementById('rsync'); if(!h) return;
  var on=!!clean(get(UK)), s=st();
  h.innerHTML='<div style="border:2px solid #9bb7d4;border-radius:14px;padding:14px;margin:12px 0;background:#fff;color:#222;font-size:17px;line-height:1.45;text-align:left">'
   +'<b style="font-size:20px">📤 Send reports to Google Docs</b><br>'
   +(on?'✅ Connected. This app sends its report once a day by itself.<br>Last sent: <b>'+(s.at?new Date(s.at).toLocaleString():'not yet')+'</b>'
       :'Paste the private address from your Google script here once. Reports then go to your own Google Drive.')
   +'<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center">'
   +(on?B('send','Send now')+B('off','Disconnect'):B('paste','📋 Paste address')+'<input data-r="in" type="url" autocapitalize="off" autocorrect="off" placeholder="https://script.google.com/…" style="flex:1 1 220px;min-height:44px;font-size:16px;padding:8px;border:2px solid #9bb7d4;border-radius:10px;-webkit-user-select:text;user-select:text;color:#222;background:#fff">'+B('save','Connect'))
   +'</div><div data-r="msg" style="margin-top:8px;font-weight:700">'+msg+'</div></div>';
  h.dataset.on='1';
  h.querySelectorAll('[data-r]').forEach(function(b){ var k=b.dataset.r; if(k==='in'||k==='msg') return; b.onclick=function(){ act(k); }; });
}
function B(k,t){ return '<button type="button" data-r="'+k+'" style="min-height:44px;padding:8px 16px;font-size:17px;font-weight:700;border:0;border-radius:12px;background:#2f6fb5;color:#fff">'+t+'</button>'; }
function connect(v){ var u=clean(v); if(!u){ msg='That does not look right. It should start with https://script.google.com/macros/s/ and end with /exec'; draw(); return; } put(UK,u); send(false); }
function act(k){
  if(k==='send') send(false);
  else if(k==='off'){ try{ localStorage.removeItem(UK); }catch(e){} msg='Disconnected.'; draw(); }
  else if(k==='save'){ connect(document.querySelector('#rsync [data-r=in]').value); }
  else if(k==='paste'){ if(navigator.clipboard&&navigator.clipboard.readText) navigator.clipboard.readText().then(connect,function(){ msg='Press and hold in the box and choose Paste.'; draw(); }); else { msg='Press and hold in the box and choose Paste.'; draw(); } }
}
/* the apps block some touches (double-tap zoom, press-and-hold); keep those blocks out of this panel */
['touchstart','touchend','touchmove','pointerdown','pointerup','click','dblclick','contextmenu','selectstart','keydown'].forEach(function(n){
  document.addEventListener(n,function(e){ var h=e.target&&e.target.closest&&e.target.closest('#rsync'); if(!h||h.dataset.g) return; h.dataset.g='1';
    ['touchstart','touchend','touchmove','pointerdown','pointerup','click','dblclick','contextmenu','selectstart','keydown'].forEach(function(m){ h.addEventListener(m,function(x){ x.stopPropagation(); }); }); },true);
});
new MutationObserver(function(){ var h=document.getElementById('rsync'); if(h&&!h.dataset.on){ msg=''; draw(); } }).observe(document.documentElement,{childList:true,subtree:true});
window.__RSYNC={plain:plain,send:send,connect:connect,clean:clean};
})();

(function(){
'use strict';
var K=window.K;
if(!K)return;
var P=null,T=0,fails=0;
var st=document.createElement('style');
st.textContent='.cr{position:absolute;left:10px;bottom:10px;z-index:2;display:inline-flex;align-items:center;gap:4px;padding:5px 9px 5px 7px;border-radius:999px;background:rgba(255,255,255,.95);box-shadow:0 1px 6px rgba(15,23,42,.25);font-size:12px;line-height:1;font-weight:700;color:#0f172a}.cr.cf{position:static;margin:4px 0 0;padding:0;background:none;box-shadow:none;color:#64748b}.cr svg{width:13px;height:13px;flex:none}.cr span{font-weight:600;color:#64748b}';
document.head.appendChild(st);
var SP='M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z';
function load(){
  if(P&&Date.now()-T<300000)return P;
  T=Date.now();
  P=(async function(){
    var r=await K.sb.from('reviews').select('product_id,rating').eq('approved',true).limit(5000);
    if(r.error)throw new Error(r.error.message);
    var m={};
    (r.data||[]).forEach(function(x){
      var k=String(x.product_id),o=m[k]||(m[k]={n:0,s:0});
      o.n++;
      o.s+=+x.rating||0;
    });
    fails=0;
    return m;
  })().catch(function(){
    fails++;
    P=null;
    return null;
  });
  return P;
}
function line(o,f){
  var a=(o.s/o.n).toFixed(1).replace('.',',');
  return'<div class="cr'+(f?' cf':'')+'" role="img" aria-label="Note moyenne '+a+' sur 5, '+o.n+' avis"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+SP+'" fill="#ffc933" stroke="#f5b301" stroke-width="1.5" stroke-linejoin="round"/></svg>'+a+'<span>('+o.n+')</span></div>';
}
async function deco(){
  if(fails>2||!K.sb||!K.$$('.card:not([data-r])').length)return;
  var m=await load();
  if(!m)return;
  K.$$('.card:not([data-r])').forEach(function(c){
    c.setAttribute('data-r','1');
    var a=c.querySelector('a[data-arg]');
    if(!a||c.querySelector('.cr'))return;
    var o=m[String(a.getAttribute('data-arg'))];
    if(!o||!o.n)return;
    var ph=c.querySelector('.ph');
    if(ph)ph.insertAdjacentHTML('beforeend',line(o));
    else a.insertAdjacentHTML('beforeend',line(o,1));
  });
}
var app=document.getElementById('app');
if(app)new MutationObserver(deco).observe(app,{childList:true,subtree:true});
})();
// FIN app14.js

(function(){
'use strict';
var K=window.K;
if(!K)return;

var st=document.createElement('style');
st.textContent=[
'body.adm{background:#f4f6fb;padding-bottom:calc(76px + env(safe-area-inset-bottom))}',
'body.adm #hd .hr,body.adm #ft,body.adm #app .tabs{display:none}',
'body.adm #app .sec{padding:16px}',
'body.adm #app .sec>.row h3{font-size:22px;margin:0}',
'body.adm .box{border-radius:16px;padding:14px;margin-bottom:10px;box-shadow:0 3px 10px rgba(15,23,42,.05)}',
'body.adm .stat{background:#fff;border:1px solid #e3e7f0;box-shadow:0 3px 10px rgba(15,23,42,.05)}',
'body.adm .chip.on{background:#2447e5;border-color:#2447e5}',
'body.adm .line img{flex:none}',
'body.adm .toast{bottom:90px}',
/* Commandes */
'body.adm .chips{gap:8px}',
'body.adm .chip{padding:10px 14px;font-size:13px}',
'body.adm #csv{width:100%;padding:12px}',
'body.adm .box[data-o]{border-left:5px solid #cbd5e1}',
'body.adm .box[data-o]:has(.st.nouvelle){border-left-color:#ffc933}',
'body.adm .box[data-o]:has(.st.confirmee){border-left-color:#2447e5}',
'body.adm .box[data-o]:has(.st.en_livraison){border-left-color:#6d28d9}',
'body.adm .box[data-o]:has(.st.livree){border-left-color:#0f7a45}',
'body.adm .box[data-o]:has(.st.annulee){border-left-color:#d92d3a}',
'body.adm .st{font-size:12px}',
'body.adm .sheet #mx{min-width:44px;min-height:44px}',
'body.adm .sheet .btn.full{padding:16px}',
/* Menu du bas */
'.an{position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;background:#fff;border-top:1px solid #e3e7f0;padding-bottom:env(safe-area-inset-bottom)}',
'.an button{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 0;font:700 12px system-ui;color:#5b6478;border-top:3px solid transparent}',
'.an button.on{color:#2447e5;border-top-color:#ffc933}',
'.an svg,.am svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.am button{display:block;width:100%;text-align:left;padding:16px 4px;border-bottom:1px solid #e3e7f0;font-weight:700;font-size:16px}'
].join('');
document.head.appendChild(st);

function ic(p){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';}
var MAIN=[
['dash','Accueil',ic('<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>')],
['orders','Commandes',ic('<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h6M9 12h6"/>')],
['products','Produits',ic('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>')],
['reviews','Avis',ic('<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.900l-5.400 2.900 1.1-6.100-4.500-4.3 6.1-.8z"/>')]
];
var MORE=ic('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/>');
var nav=null,sig='';

function app(){return document.getElementById('app');}
function go(k){
  var b=app().querySelector('.tabs [data-t="'+k+'"]');
  if(b){b.click();window.scrollTo(0,0);}
}
function isMain(k){return MAIN.some(function(m){return m[0]===k;});}

function more(list){
  var m=document.createElement('div');
  m.className='modal';
  m.innerHTML='<div class="sheet am"><div class="row"><h3>Plus</h3><button class="btn alt s" data-x="1" style="width:auto;border:1px solid #7d8699;padding:9px 14px">✕</button></div>'+
    list.map(function(t){return'<button data-k="'+t.k+'">'+K.esc(t.l)+'</button>';}).join('')+'</div>';
  document.body.appendChild(m);
  m.onclick=function(e){
    var b=e.target.closest('[data-k]');
    if(b){m.remove();go(b.getAttribute('data-k'));}
    else if(e.target===m||e.target.closest('[data-x]'))m.remove();
  };
}

/* Le menu du bas reprend les onglets autorises pour le role connecte */
function sync(){
  var tabs=K.state.view==='admin'?K.$$('.tabs [data-t]',app()):[];
  document.body.classList.toggle('adm',tabs.length>0);
  if(!tabs.length){
    if(nav){nav.remove();nav=null;sig='';}
    return;
  }
  var all=tabs.map(function(b){return{k:b.getAttribute('data-t'),l:b.textContent,on:b.className==='on'};});
  var s=all.map(function(t){return t.k+t.on;}).join();
  if(s===sig)return;
  sig=s;
  if(!nav){
    nav=document.createElement('nav');
    nav.className='an';
    nav.setAttribute('aria-label','Menu vendeur');
    document.body.appendChild(nav);
  }
  var rest=all.filter(function(t){return!isMain(t.k);});
  var h=MAIN.map(function(m){
    var t=all.filter(function(x){return x.k===m[0];})[0];
    return t?'<button data-k="'+m[0]+'"'+(t.on?' class="on" aria-current="page"':'')+'>'+m[2]+'<span>'+m[1]+'</span></button>':'';
  }).join('');
  if(rest.length)h+='<button data-k="more"'+(rest.some(function(t){return t.on;})?' class="on"':'')+'>'+MORE+'<span>Plus</span></button>';
  nav.innerHTML=h;
  nav.onclick=function(e){
    var b=e.target.closest('[data-k]');
    if(!b)return;
    var k=b.getAttribute('data-k');
    if(k==='more')more(rest);else go(k);
  };
}
new MutationObserver(sync).observe(app(),{childList:true,subtree:true});
})();
// FIN app17.js

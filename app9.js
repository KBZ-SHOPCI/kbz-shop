(function(){
'use strict';
var K=window.K;
if(!K||!K.views||!K.views.home)return;
var esc=K.esc;
var st=document.createElement('style');
st.textContent=[
'.bnr{padding:8px 0 4px}',
'.bv{position:relative;height:200px;border-radius:22px;overflow:hidden;background:linear-gradient(105deg,#fff 0%,#e8efff 36%,#5585f6 64%,#2447e5 100%);box-shadow:0 8px 22px rgba(36,71,229,.18);touch-action:pan-y;user-select:none;-webkit-user-select:none}',
'.bv::before{content:"";position:absolute;top:0;bottom:0;right:0;width:45%;background:repeating-linear-gradient(135deg,transparent 0 22px,rgba(255,255,255,.1) 22px 40px)}',
'.bt{position:absolute;z-index:3;left:14px;top:0;bottom:18px;width:52%;display:flex;flex-direction:column;justify-content:center}',
'.bt h1{font-size:23px;line-height:1.08;margin:0 0 6px;font-weight:800;color:#0b0f1a}',
'.bt h1 em{font-style:normal;color:#2447e5}',
'.bt p{font-size:11px;line-height:1.35;color:#1e293b;margin:0 0 8px;font-weight:600}',
'.bt .b1{align-self:flex-start;display:inline-flex;align-items:center;gap:8px;background:#ffc933;color:#0f172a;padding:8px 12px;font-size:12px;line-height:1.15;font-weight:800;text-align:left}',
'.bt .b1 b{font-size:20px;line-height:1}',
'.sl img{position:absolute;z-index:2;right:2px;top:4px;width:48%;height:calc(100% - 4px);object-fit:contain;object-position:center bottom;opacity:0;transform:translateX(14px) scale(1.03);pointer-events:none;transition:opacity 1s ease,transform 1.6s cubic-bezier(.2,.7,.2,1)}',
'.sl img:not(.k){top:10px;right:10px;width:43%;height:calc(100% - 30px);object-position:center;background:#fff;border-radius:16px;padding:5px;box-sizing:border-box;box-shadow:0 8px 20px rgba(0,0,0,.25)}',
'.sl img.k{filter:drop-shadow(0 8px 12px rgba(0,0,0,.3))}',
'.sl img.on{opacity:1;transform:none;pointer-events:auto}',
'.sl img.on[data-bp]{cursor:pointer}',
'.sl img.pv{transform:translateX(-14px) scale(1.01)}',
'.dt{position:absolute;z-index:4;left:0;right:0;bottom:7px;display:flex;justify-content:center;gap:6px;pointer-events:none}',
'.dt i{width:6px;height:6px;border-radius:3px;background:rgba(255,255,255,.7);box-shadow:0 0 3px rgba(15,23,42,.35);transition:width .4s,background .4s}',
'.dt i.on{width:18px;background:#ffc933}',
'@media(min-width:760px){.bv{height:380px}.bt h1{font-size:44px}.bt p{font-size:16px}.bt .b1{font-size:15px}.bt{left:36px;width:38%}.sl img{right:6%;width:44%}}',
'@media(prefers-reduced-motion:reduce){.sl img{transition:opacity .3s}}',
'.hrow .card,.grid .card{border-radius:18px;overflow:hidden}',
'.card .ph{position:relative;overflow:hidden}',
'.card .ph .low,.card .ph .soldout{position:absolute;top:10px;left:10px;right:auto;bottom:auto;z-index:2;display:inline-flex;align-items:center;gap:6px;width:auto;height:auto;min-width:0;margin:0;padding:5px 10px 5px 8px;border:0;border-radius:999px;background:rgba(15,23,42,.8);box-shadow:none;color:#fff;font-size:12px;font-weight:700;line-height:1;letter-spacing:.2px;text-transform:none;white-space:nowrap}',
'@supports(backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px)){.card .ph .low,.card .ph .soldout{background:rgba(15,23,42,.58);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}}',
'.card .ph .low::before,.card .ph .soldout::before{content:"";width:7px;height:7px;border-radius:50%;background:#ffc933}',
'.card .ph .soldout::before{background:#ef4444}',
'.card .ph:has(.soldout) img{filter:grayscale(.85);opacity:.7}',
'.card .ph img{transition:transform .5s ease}',
'.card:active .ph img{transform:scale(1.06)}',
'@media(hover:hover){.card:hover .ph img{transform:scale(1.06)}}',
'@keyframes cz{from{transform:scale(.94);opacity:.65}to{transform:none;opacity:1}}',
'@supports(animation-timeline:view()){.hrow .card{animation:cz linear both;animation-timeline:view(inline);animation-range:entry 0% cover 35%}}'
].join('');
document.head.appendChild(st);

function cv(k,d){var v=K.cfg[k];return v==null||v===''?d:v;}
function photos(){
  var v=K.cfg.banner_photos,a=[];
  try{a=typeof v==='string'?JSON.parse(v):(Array.isArray(v)?v:[]);}catch(e){a=[];}
  a=(a||[]).filter(function(x){return x&&x.u;});
  if(!a.length){
    a=K.state.products.filter(function(p){return p.visible&&K.images(p).length;}).slice(0,5)
      .map(function(p){return{u:K.cover(p),k:0,i:p.id};});
  }
  return a;
}
function run(n,auto){
  var bv=document.getElementById('bv');
  if(!bv)return;
  var im=bv.querySelectorAll('.sl img'),dt=bv.querySelectorAll('.dt i'),c=0,t,x0=null,sw=0;
  function show(j){
    j=(j+n)%n;
    if(j===c)return;
    var o=im[c],x=im[j];
    x.style.transition='none';
    x.classList.remove('pv');
    void x.offsetWidth;
    x.style.transition='';
    o.classList.remove('on');o.classList.add('pv');o.setAttribute('aria-hidden','true');
    x.classList.add('on');x.removeAttribute('aria-hidden');
    dt[c].classList.remove('on');dt[j].classList.add('on');
    c=j;
  }
  function arm(){
    clearInterval(t);
    if(auto&&n>1)t=setInterval(function(){
      if(!document.getElementById('bv')){clearInterval(t);return;}
      if(!document.hidden)show(c+1);
    },5000);
  }
  bv.addEventListener('pointerdown',function(e){x0=e.clientX;});
  bv.addEventListener('pointerup',function(e){
    if(x0==null)return;
    var d=e.clientX-x0;x0=null;
    if(Math.abs(d)>40){sw=1;setTimeout(function(){sw=0;},80);show(c+(d<0?1:-1));arm();}
  });
  bv.addEventListener('pointercancel',function(){x0=null;});
  bv.addEventListener('click',function(e){
    var b=e.target.closest('[data-bp]');
    if(!b||sw)return;
    var id=b.getAttribute('data-bp');
    if(K.state.products.some(function(p){return p.id===id;}))K.go('product',id);
  });
  arm();
}
var home0=K.views.home;
K.views.home=function(app,a){
  home0(app,a);
  var s=document.getElementById('hero');
  if(!s)return;
  if(cv('banner_on','1')==='0'){s.className='';s.innerHTML='';return;}
  var p=photos(),n=p.length;
  var im=p.map(function(x,i){
    return'<img class="'+(x.k?'k ':'')+(i?'':'on')+'" src="'+esc(x.u)+'"'+(x.i?' data-bp="'+esc(x.i)+'"':'')+' alt="Produit KBZ SHOP" decoding="async" draggable="false"'+(i?' loading="lazy" aria-hidden="true"':' fetchpriority="high"')+'>';
  }).join('');
  var dots='';
  if(n>1)for(var i=0;i<n;i++)dots+='<i'+(i?'':' class="on"')+'></i>';
  var ti=String(cv('banner_title','Ton style, ton choix.')),k=ti.indexOf(','),h1=k>0?esc(ti.slice(0,k+1))+'<br><em>'+esc(ti.slice(k+1).trim())+'</em>':esc(ti);
  s.className='bnr';
  s.innerHTML='<div class="wrap"><div class="bv" id="bv" role="group" aria-roledescription="carrousel" aria-label="Sélection KBZ SHOP"><div class="bt"><h1>'+h1+'</h1><p>'+esc(cv('banner_text','Découvre notre sélection de vêtements et d\'accessoires tendance.'))+'</p><button class="b1" data-bl="'+esc(cv('banner_link','#cat'))+'"><span>'+esc(cv('banner_btn','Découvrir la boutique'))+'</span><b aria-hidden="true">›</b></button></div><div class="sl">'+im+'</div><div class="dt">'+dots+'</div></div></div>';
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  run(n,cv('banner_auto','1')!=='0'&&!rm);
};
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-bl]');
  if(!b)return;
  var l=b.getAttribute('data-bl')||'#cat';
  if(/^https?:/.test(l))window.open(l,'_blank','noopener');
  else if(l.charAt(0)==='#'){
    var t=document.getElementById(l.slice(1));
    if(t)t.scrollIntoView({behavior:'smooth',block:'start'});
  }else K.go(l);
});

/* Retour en arriere : historique du navigateur et position de defilement */
if('scrollRestoration' in history)history.scrollRestoration='manual';
var go0=K.go,pop=false,first=true;
function snap(){
  var s=history.state||{};
  s.y=window.scrollY;
  s.h=K.$$('.hrow').map(function(r){return r.scrollLeft;});
  try{history.replaceState(s,'');}catch(e){}
}
K.go=function(v,a){
  if(!pop){
    var s=history.state;
    try{
      if(first||!s||!s.v)history.replaceState({v:v,a:a,n:0},'');
      else if(s.v!==v||s.a!==a){snap();history.pushState({v:v,a:a,n:(s.n||0)+1},'');}
    }catch(e){}
    first=false;
  }
  go0(v,a);
};
window.addEventListener('popstate',function(e){
  var s=e.state;
  if(!s||!s.v)return;
  pop=true;
  try{K.go(s.v,s.a);}finally{pop=false;}
  function r(){
    window.scrollTo(0,s.y||0);
    K.$$('.hrow').forEach(function(x,i){x.scrollLeft=(s.h||[])[i]||0;});
  }
  r();
  setTimeout(r,120);
});
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-go]'),s=history.state;
  if(!b||!s||!(s.n>0)||!/^\s*(←|Retour)/.test(b.textContent))return;
  e.preventDefault();
  e.stopImmediatePropagation();
  history.back();
},true);

/* Favoris : coeur sur chaque carte */
var FK='kbz_fav',HT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';
var fs=document.createElement('style');
fs.textContent='.card{position:relative}.fv{position:absolute;top:10px;right:10px;z-index:3;width:38px;height:38px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 2px 8px rgba(15,23,42,.18);display:flex;align-items:center;justify-content:center;cursor:pointer}.fv svg{width:20px;height:20px;fill:none;stroke:#0f172a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.fv.on svg{fill:#d92d3a;stroke:#d92d3a;animation:fvp .35s}.fv:active{transform:scale(.9)}@keyframes fvp{50%{transform:scale(1.3)}}';
document.head.appendChild(fs);
function fav(){try{var a=JSON.parse(localStorage.getItem(FK)||'[]');return Array.isArray(a)?a:[];}catch(e){return[];}}
function fvb(id){
  var on=fav().indexOf(id)>=0,p=K.state.products.filter(function(x){return x.id===id;})[0];
  return'<button class="fv'+(on?' on':'')+'" data-fav="'+esc(id)+'" aria-pressed="'+on+'" aria-label="Favori : '+esc(p?p.name:'')+'">'+HT+'</button>';
}
function deco(){
  K.$$('.card:not([data-f])').forEach(function(c){
    c.setAttribute('data-f',1);
    var a=c.querySelector('a[data-arg]');
    if(a)c.insertAdjacentHTML('beforeend',fvb(a.getAttribute('data-arg')));
  });
}
new MutationObserver(deco).observe(document.getElementById('app'),{childList:true,subtree:true});
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-fav]');
  if(!b)return;
  e.preventDefault();
  e.stopImmediatePropagation();
  var id=b.getAttribute('data-fav'),a=fav(),i=a.indexOf(id);
  if(i<0)a.unshift(id);else a.splice(i,1);
  try{localStorage.setItem(FK,JSON.stringify(a));}catch(x){}
  K.$$('[data-fav]').forEach(function(x){
    if(x.getAttribute('data-fav')===id){x.classList.toggle('on',i<0);x.setAttribute('aria-pressed',i<0);}
  });
  K.toast(i<0?'Ajouté aux favoris':'Retiré des favoris');
  if(i>=0&&K.state.view==='favs')K.views.favs(K.$('#app'));
},true);

/* Favoris : entrée dans la barre du bas + page */
K.titles.favs='Mes favoris';
var rb0=K.renderBn;
K.renderBn=function(){
  rb0();
  var c=K.$('#bn [data-go="cart"]');
  if(c)c.insertAdjacentHTML('beforebegin','<button class="fb'+(K.state.view==='favs'?' on':'')+'" data-go="favs"'+(K.state.view==='favs'?' aria-current="page"':'')+'>'+HT+'<span>Favoris</span></button>');
  var b=K.$('#bn'),o=b.querySelector('.on'),i=K.$$('button',b).indexOf(o),p=b.getAttribute('data-i');
  b.classList.toggle('sel',i>=0);
  if(i<0)return;
  if(p!==null&&p!==String(i))o.classList.add('an');
  b.setAttribute('data-i',i);
  b.style.setProperty('--i',i);
};
var fs2=document.createElement('style');
fs2.textContent='.fvh{display:flex;align-items:baseline;justify-content:space-between;margin:18px 0 14px}.fvh h2{margin:0;font-size:22px}.fvh span{color:#64748b;font-size:14px}.fvc a{display:block;color:inherit;text-decoration:none}.fvc h3{margin:10px 12px 2px;font-size:15px;font-weight:600;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.fvc p{margin:0 12px 14px;font-size:15px;font-weight:800;color:#2447e5}.fvc p s{margin-left:6px;font-size:13px;font-weight:500;color:#94a3b8}.fve{text-align:center;padding:64px 20px}.fve i{display:flex;align-items:center;justify-content:center;width:72px;height:72px;margin:0 auto 16px;border-radius:50%;background:#fdecee}.fve i svg{width:32px;height:32px;fill:none;stroke:#d92d3a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.fve h3{margin:0 0 6px;font-size:18px}.fve p{margin:0 0 20px;color:#64748b}';
document.head.appendChild(fs2);

/* Barre du bas : modèle 1, fond bleu glissant */
var ns=document.createElement('style');
ns.textContent=[
'.bn{left:10px;right:10px;bottom:calc(8px + env(safe-area-inset-bottom));max-width:520px;margin:0 auto;grid-template-columns:repeat(4,minmax(0,1fr));column-gap:9px;padding:6px;border:1px solid #edf1fc;border-radius:28px;box-shadow:0 6px 22px rgba(36,71,229,.22)}',
'.bn::before{content:"";position:absolute;left:6px;top:6px;height:54px;width:calc((100% - 39px)/4);border-radius:19px;background:#2447e5;opacity:0;transform:translateX(calc(var(--i,0)*(100% + 9px)));transition:transform .35s cubic-bezier(.4,0,.2,1),opacity .2s}',
'.bn.sel::before{opacity:1}',
'.bn button{justify-content:center;min-width:0;height:54px;padding:0;border-radius:19px;color:#0f172a;transition:color .2s,transform .15s}',
'.bn button+button::before{content:"";position:absolute;left:-5px;top:11px;bottom:11px;width:1.5px;background:#b9ccfa}',
'.bn .on{color:#fff;font-weight:700}',
'.bn .on::after{display:none}',
'.bn button:active{transform:scale(.95)}',
'.bn .an{animation:bna .35s ease-in}',
'@keyframes bna{from{color:#0f172a}}',
'.bn .hm.on path+path{fill:#2447e5;stroke:#2447e5}',
'.bn .fb.on svg{fill:currentColor}',
'.bn .bdg{top:2px;right:calc(50% - 22px)}',
'body.hasbn{padding-bottom:calc(84px + env(safe-area-inset-bottom))}',
'@media(max-width:350px){.bn{left:6px;right:6px}.bn button{font-size:11px}}',
'@media(prefers-reduced-motion:reduce){.bn::before,.bn button{animation:none!important;transition:none}}'
].join('');
document.head.appendChild(ns);

K.views.favs=function(app){
  var l=fav().map(function(id){return K.state.products.filter(function(x){return x.id===id;})[0];}).filter(function(p){return p&&p.visible!==false;});
  var h='<div class="wrap"><div class="fvh"><h2>Mes favoris</h2>'+(l.length?'<span>'+l.length+' article'+(l.length>1?'s':'')+'</span>':'')+'</div>';
  if(!l.length)h+='<div class="fve"><i>'+HT+'</i><h3>Pas encore de favoris</h3><p>Touche le cœur d\'un article pour le retrouver ici.</p><button class="btn" data-go="home">Découvrir la boutique</button></div>';
  else h+='<div class="grid">'+l.map(function(p){
    var out=(p.product_variants||[]).length&&K.stock(p)<1;
    return'<div class="card fvc"><a href="#" data-go="product" data-arg="'+esc(p.id)+'"><div class="ph"><img src="'+esc(K.cover(p))+'" alt="'+esc(p.name)+'" loading="lazy">'+(out?'<span class="soldout">Épuisé</span>':'')+'</div><h3>'+esc(p.name)+'</h3><p>'+K.fmt(K.price(p))+(p.promo_price!=null?'<s>'+K.fmt(p.base_price)+'</s>':'')+'</p></a></div>';
  }).join('')+'</div>';
  app.innerHTML=h+'</div>';
};
/* Invitation a installer l'application */
var IK='kbz_inst',dp=null;
function inst(){return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}
function ihid(){try{return Date.now()-(+localStorage.getItem(IK)||0)<12096e5;}catch(e){return false;}}
var ist=document.createElement('style');
ist.textContent='.ib{position:fixed;left:12px;right:12px;bottom:calc(86px + env(safe-area-inset-bottom));z-index:45;display:flex;align-items:center;gap:10px;padding:10px 10px 10px 14px;border-radius:16px;background:#0f172a;color:#fff;box-shadow:0 8px 24px rgba(15,23,42,.3);font:600 14px/1.3 system-ui}.ib span{flex:1}.ib button{border:0;cursor:pointer;font:700 14px system-ui}.ib .go{padding:9px 14px;border-radius:999px;background:#ffc933;color:#0f172a}.ib .x{width:32px;height:32px;border-radius:50%;background:none;color:#cbd5e1;font-size:18px}';
document.head.appendChild(ist);
function ishow(){
  if(inst()||ihid()||K.$('.ib')||K.state.view!=='home')return;
  var u=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(u);
  if(!dp&&!ios)return;
  var b=document.createElement('div');
  b.className='ib';
  b.setAttribute('role','region');
  b.setAttribute('aria-label','Installer l\'application');
  b.innerHTML='<span>'+(dp?'Installe KBZ SHOP sur ton écran d\'accueil':'Pour installer : touche Partager, puis « Sur l\'écran d\'accueil »')+'</span>'+(dp?'<button class="go">Installer</button>':'')+'<button class="x" aria-label="Fermer">×</button>';
  document.body.appendChild(b);
  b.addEventListener('click',function(e){
    var t=e.target;
    if(t.className==='go'&&dp){dp.prompt();dp.userChoice.then(function(){dp=null;b.remove();});}
    else if(t.className==='x'){try{localStorage.setItem(IK,Date.now());}catch(x){}b.remove();}
  });
}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;if(document.readyState==='complete'&&performance.now()>8000)ishow();});
window.addEventListener('appinstalled',function(){var b=K.$('.ib');if(b)b.remove();});
var gi=K.go;
K.go=function(v,a){var b=K.$('.ib');if(b&&v!=='home')b.remove();gi(v,a);};
window.addEventListener('load',function(){setTimeout(ishow,8000);});
})();
// FIN app9.js

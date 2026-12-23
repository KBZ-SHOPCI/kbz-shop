(function(){
'use strict';
var K=window.K;
function uniq(a){var r=[];a.forEach(function(x){if(x&&r.indexOf(x)<0)r.push(x);});return r;}
function nv(x){return x==null?'':x;}

/* Couleurs : ajouter ici les nouvelles nuances (nom sans accent, en minuscules) */
var COL={
  'noir':'#111111','noir mat':'#292929','blanc':'#ffffff','blanc casse':'#f5f3e8',
  'gris':'#8e949e','gris clair':'#cfd3da','gris fonce':'#4b5058','anthracite':'#33373d','gris anthracite':'#33373d','gris souris':'#929292','gris perle':'#d9d9d9','argent':'#c0c4cc',
  'bleu':'#1e5bd8','bleu ciel':'#87ceeb','bleu clair':'#8ec5ff','bleu fonce':'#12327a','bleu marine':'#0b1f4d','bleu nuit':'#141b41','bleu roi':'#2747c9','bleu royal':'#4169e1','bleu pastel':'#a7c7e7','bleu denim':'#1560bd','bleu jean':'#416b9b','bleu electrique':'#0066ff','bleu petrole':'#005f6a','bleu turquoise':'#30d5c8','turquoise':'#30d5c8','cyan':'#00bcd4',
  'rouge':'#d92027','rouge vif':'#ff0000','rouge fonce':'#8b0000','bordeaux':'#6d071a','rouge bordeaux':'#6d071a','corail':'#ff6f61','saumon':'#fa8072',
  'orange':'#f57c00','orange clair':'#ffb347','orange fonce':'#d96200',
  'jaune':'#ffd600','jaune clair':'#fff4a3','moutarde':'#d4a017','jaune moutarde':'#d4a017','or':'#d4af37','dore':'#d4af37','bronze':'#cd7f32',
  'vert':'#2e9e44','vert clair':'#90d88f','vert fonce':'#14532d','vert olive':'#708238','olive':'#708238','kaki':'#7c7442','vert kaki':'#7c7442','menthe':'#98e2c6','vert menthe':'#98e2c6','vert emeraude':'#50c878','vert sapin':'#0b6623',
  'rose':'#f06292','rose clair':'#f8bbd0','rose pale':'#f4c2c2','fuchsia':'#e0218a','rose fuchsia':'#e0218a','magenta':'#ff00ff',
  'violet':'#7b3fbf','violet clair':'#b19cd9','violet fonce':'#4b0082','mauve':'#b38bc9','lilas':'#c8a2c8','lavande':'#c9c3f0',
  'marron':'#6f4326','marron clair':'#b87945','marron fonce':'#4b2e19','chocolat':'#4e2a1a','camel':'#c19a6b','taupe':'#8b8589',
  'beige':'#e0cda9','beige clair':'#eee3cc','creme':'#f7f0d8','ivoire':'#fffbea',
  'multicolore':'conic-gradient(#d92027,#ffd600,#2e9e44,#1e5bd8,#7b3fbf,#d92027)'
};
var ALIAS={'noire':'noir','blanche':'blanc','grise':'gris','bleue':'bleu','verte':'vert','violette':'violet','marine':'bleu marine','brun':'marron','argente':'argent','doree':'dore','kakhi':'kaki'};
function ck(c){return String(nv(c)).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[-_\s]+/g,' ').trim();}
function own(o,k){return Object.prototype.hasOwnProperty.call(o,k)?o[k]:'';}
function paint(c){
  var k=ck(c);
  if(/^#([0-9a-f]{3}){1,2}$/.test(k))return k;
  return own(COL,own(ALIAS,k)||k);
}

/* Style de la fiche produit (préfixe kp-, n'affecte pas le reste) */
if(!document.getElementById('kp-css')){
var st=document.createElement('style');st.id='kp-css';
st.textContent=
'.kp{padding-bottom:96px}'+
'.kp button{font-family:inherit}'+
'.kp-back{display:flex;align-items:center;gap:10px;margin:14px 0;background:none;border:0;font-size:15px;font-weight:600;color:#0b1437;cursor:pointer;padding:0}'+
'.kp-back svg{width:18px;height:18px}'+
'.kp-g{position:relative;border-radius:18px;overflow:hidden;background:#f1f3f8}'+
'.kp-g .fv{top:14px;right:14px;width:52px;height:52px;box-shadow:0 2px 8px rgba(0,0,0,.15)}'+
'.kp-g .fv svg{width:26px;height:26px}'+
'.kp-big{display:block;width:100%;padding:0;border:0;background:none;cursor:zoom-in}'+
'.kp-big img{display:block;width:100%;height:auto}'+
'.kp-bd{position:absolute;top:14px;left:14px;background:#ffc933;color:#0b1437;font-size:14px;font-weight:700;padding:8px 16px;border-radius:999px;z-index:2}'+
'.kp-ar{position:absolute;top:50%;margin-top:-22px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;background:#fff;border:0;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,.15);cursor:pointer;z-index:2;color:#0b1437}'+
'.kp-ar svg{width:20px;height:20px}'+
'.kp-pv{left:12px}.kp-nx{right:12px}'+
'.kp-ct{position:absolute;right:14px;bottom:14px;background:rgba(255,255,255,.92);color:#0b1437;font-size:14px;font-weight:600;padding:8px 16px;border-radius:999px;z-index:2}'+
'.kp-th{display:flex;gap:10px;margin:12px 0 4px;overflow-x:auto;padding:2px}'+
'.kp-th button{flex:none;width:70px;height:70px;padding:0;border-radius:12px;overflow:hidden;background:#f4f6fa;border:2px solid #e8ecf6;cursor:pointer}'+
'.kp-th button.on{border-color:#2447e5}'+
'.kp-th img{width:100%;height:100%;object-fit:contain;display:block}'+
'.kp-cat{color:#2447e5;font-size:14px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;margin-top:14px}'+
'.kp-nm{font-size:26px;line-height:1.2;margin:6px 0;color:#0b1437;font-weight:800}'+
'.kp-pr{font-size:28px;font-weight:800;color:#2447e5}'+
'.kp-pr .old{font-size:16px;font-weight:500;color:#8a93a8;text-decoration:line-through;margin-left:10px}'+
'.kp-ds{margin:12px 0;font-size:16px;line-height:1.6;color:#5b657d;white-space:pre-line;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}'+
'.kp-ds.kp-expanded{display:block;-webkit-line-clamp:unset;overflow:visible}'+
'.kp-more{display:inline-block;margin:-5px 0 12px;padding:5px 0;border:0;background:#fff;color:#1d4ed8;font-size:14px;font-weight:700;cursor:pointer}'+
'.kp-more[hidden]{display:none}'+
'.kp-lb{font-weight:700;margin:14px 0 6px;color:#0b1437}'+
'.kp-dots{display:flex;flex-wrap:wrap;gap:14px;padding:6px}'+
'.kp button.kp-dot{-webkit-appearance:none;appearance:none;box-sizing:border-box;flex:none;width:42px;height:42px;min-width:0;min-height:0;padding:0;border-radius:50%;border:1px solid #bcc3d4;cursor:pointer;transition:box-shadow .15s,transform .15s}'+
'.kp button.kp-dot.on{box-shadow:0 0 0 3px #fff,0 0 0 5px #2447e5}'+
'.kp button.kp-dot:focus-visible{outline:3px solid #ffc933;outline-offset:7px}'+
'.kp button.kp-dot:active{transform:scale(.94)}'+
'.kp-st{display:flex;align-items:center;gap:10px;margin:12px 0;font-weight:700;color:#1a8f1a}'+
'.kp-st i{width:16px;height:16px;border-radius:50%;background:#2ecc2e;display:inline-block}'+
'.kp-st.off{color:#c62828}.kp-st.off i{background:#e53935}'+
'.kp-st.ch{color:#2447e5}.kp-st.ch i{background:#ffc933}'+
'.kp-q{display:flex;align-items:center;justify-content:space-between;margin:16px 0}'+
'.kp-q>b{font-size:17px;color:#0b1437}'+
'.kp-qs{display:flex;align-items:center;gap:12px}'+
'.kp-qs button{width:56px;height:56px;border-radius:16px;border:1px solid #e3e8f5;background:#f4f6fc;font-size:26px;color:#0b1437;cursor:pointer}'+
'.kp-qs b{min-width:32px;text-align:center;font-size:20px}'+
'.kp-add{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:64px;border:0;border-radius:18px;background:#2447e5;color:#fff;font-size:18px;font-weight:700;cursor:pointer;box-shadow:0 6px 16px rgba(36,71,229,.3)}'+
'.kp-add:disabled{background:#b8c0d9;box-shadow:none}'+
'.kp-add svg{width:26px;height:26px}'+
'.kp-r2{display:flex;gap:12px;margin-top:12px}'+
'.kp-wa,.kp-sh{flex:1 1 0;min-width:0;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:10px;height:64px;margin:0;padding:6px 10px;border:1px solid #dfe5f3;border-radius:18px;background:#fff;color:#0b1437;font-family:inherit;font-size:16px;font-weight:700;line-height:1.2;text-align:center;text-decoration:none;cursor:pointer;-webkit-appearance:none;appearance:none}'+
'.kp-wa.kp-no{opacity:.45;cursor:not-allowed}'+
'.kp-wa svg,.kp-sh svg{width:26px;height:26px;flex:none}'+
'.kp-pay{display:flex;align-items:center;gap:12px;margin-top:18px;color:#5b657d;font-size:15px}'+
'.kp-pay svg{width:28px;height:28px;flex:none}'+
'@media(min-width:800px){.kp-pg{display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:start}}';
document.head.appendChild(st);
}

/* Anciens liens #article-identifiant (lus au chargement, avant que l'adresse change) */
var OLD=/^#article-(.+)$/.exec(location.hash);
var go1=K.go,first=true;
K.go=function(v,a){
  go1(v,a);
  if(first){
    first=false;
    if(OLD&&v==='home')K.go('product',decodeURIComponent(OLD[1]));
  }
};
window.addEventListener('hashchange',function(){
  var m=/^#article-(.+)$/.exec(location.hash);
  if(m&&K.state.products.length)K.go('product',decodeURIComponent(m[1]));
});

/* Icônes */
var IC={
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h3l2.6 12.4a2 2 0 002 1.6h8.2a2 2 0 002-1.5L21 8H6"/><circle cx="10" cy="20.5" r="1.5"/><circle cx="18" cy="20.5" r="1.5"/></svg>',
  wa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.6-4.8A9 9 0 1112 21a9 9 0 01-4.3-1.1L3 21z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 8.5z" fill="currentColor" stroke="none"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>',
  truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="6.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>'
};

/* Favoris : lecture seule de kbz_fav ; le clic est géré par app9.js (data-fav) */
function isFav(id){
  try{var a=JSON.parse(localStorage.getItem('kbz_fav')||'[]');return Array.isArray(a)&&a.indexOf(id)>=0;}
  catch(e){return false;}
}

/* ---------- Fiche article ---------- */
K.views.product=function(app,id){
  var p=K.state.products.filter(function(x){return x.id===id;})[0];
  if(!p||(!p.visible&&!K.state.staff)){
    app.innerHTML='<div class="wrap"><div class="box center" role="alert">Article introuvable.<p style="margin-top:10px"><button class="btn s" data-go="shop">Retour au catalogue</button></p></div></div>';
    return;
  }
  var vs=p.product_variants||[];
  /* une seule entrée par couleur normalisée */
  var seen=[],colors=[];
  vs.forEach(function(v){
    var k=ck(v.color);
    if(k&&seen.indexOf(k)<0){seen.push(k);colors.push(v.color);}
  });
  var sizes=uniq(vs.map(function(v){return v.size;}));
  /* null = choix obligatoire ; '' = pas de couleur/taille sur ce produit */
  var S={color:colors.length?(colors.length===1?colors[0]:null):'',
         size:sizes.length?(sizes.length===1?sizes[0]:null):'',qty:1,i:0};

  function link(){return location.origin+location.pathname+'?p='+p.id;}
  function variant(){
    if(S.color===null||S.size===null)return null;
    var m=vs.filter(function(v){return ck(v.color)===ck(S.color)&&nv(v.size)===nv(S.size);});
    return m.filter(function(v){return v.stock>0;})[0]||m[0]||null;
  }
  function availSize(s){
    return vs.some(function(v){return nv(v.size)===nv(s)&&v.stock>0;});
  }
  function isNew(){
    if(!p.created_at)return false;
    var t=new Date(p.created_at).getTime();
    return !isNaN(t)&&(Date.now()-t)<30*864e5;
  }

  /* Détection automatique : description de plus de 4 lignes */
  function checkDescription(){
    var ds=app.querySelector('.kp-ds');
    var more=app.querySelector('.kp-more');
    if(!ds||!more)return;
    requestAnimationFrame(function(){
      if(!ds.isConnected)return;
      more.hidden=ds.scrollHeight<=ds.clientHeight+1;
    });
  }

  function render(){
    var imgs=K.images(p,S.color||null);
    if(S.i>=imgs.length)S.i=0;
    var main=imgs.length?imgs[S.i].url:K.PH;
    var v=variant();
    if(v&&S.qty>v.stock)S.qty=Math.max(1,v.stock);
    var price=K.price(p,v);
    var nm=K.esc(p.name);
    var old=(!v&&p.promo_price!=null&&p.promo_price<p.base_price)?'<span class="old">'+K.fmt(p.base_price)+'</span>':'';
    var fv=isFav(p.id);
    var h='<div class="wrap kp"><button class="kp-back" data-go="shop">'+IC.back+'Retour au catalogue</button><div class="kp-pg"><div>';
    h+='<div class="kp-g">';
    if(isNew())h+='<span class="kp-bd">Nouveau</span>';
    h+='<button class="fv'+(fv?' on':'')+'" data-fav="'+K.esc(p.id)+'" aria-pressed="'+fv+'" aria-label="Favori : '+nm+'">'+IC.heart+'</button>';
    h+='<button class="kp-big" data-act="zoom"><img src="'+K.esc(main)+'" alt="'+nm+' : agrandir la photo"></button>';
    if(imgs.length>1){
      h+='<button class="kp-ar kp-pv" data-act="prev" aria-label="Photo précédente" style="transform:scaleX(-1)">'+IC.next+'</button><button class="kp-ar kp-nx" data-act="next" aria-label="Photo suivante">'+IC.next+'</button>';
      h+='<span class="kp-ct">'+(S.i+1)+' / '+imgs.length+'</span>';
    }
    h+='</div>';
    if(imgs.length>1){
      h+='<div class="kp-th">'+imgs.map(function(m,i){
        return '<button class="'+(i===S.i?'on':'')+'" data-act="thumb" data-i="'+i+'" aria-label="Photo '+(i+1)+' sur '+imgs.length+'" aria-pressed="'+(i===S.i)+'"><img src="'+K.esc(m.url)+'" alt=""></button>';
      }).join('')+'</div>';
    }
    h+='</div><div><div class="kp-cat">'+K.esc(p.category)+'</div><h1 class="kp-nm">'+nm+'</h1>';
    h+='<div class="kp-pr">'+K.fmt(price)+old+'</div>';
    h+='<p class="kp-ds">'+K.esc(p.description)+'</p><button type="button" class="kp-more" data-act="description" aria-expanded="false" hidden>Voir plus</button>';
    if(colors.length){
      /* le nom n'apparaît dans le titre que si la couleur choisie est inconnue */
      var unk=S.color&&!paint(S.color);
      h+='<p class="kp-lb" id="lcol">Couleur'+(unk?' : '+K.esc(S.color):'')+'</p><div class="kp-dots" role="group" aria-labelledby="lcol">'+colors.map(function(c,i){
        var on=S.color!==null&&ck(S.color)===ck(c);
        var bg=paint(c)||'repeating-linear-gradient(45deg,#f1f3f8 0 5px,#cfd5e3 5px 10px)';
        return '<button type="button" class="kp-dot'+(on?' on':'')+'" data-act="color" data-i="'+i+'" aria-pressed="'+on+'" aria-label="'+K.esc(c)+'" title="'+K.esc(c)+'" style="background:'+bg+'"></button>';
      }).join('')+'</div>';
    }
    if(sizes.length){
      h+='<p class="kp-lb" id="lsiz">Taille / Pointure</p><div class="opts" role="group" aria-labelledby="lsiz">'+sizes.map(function(s,i){
        var off=!availSize(s);
        return '<button class="opt'+(S.size===s?' on':'')+(off?' off':'')+'" data-act="size" data-i="'+i+'" aria-pressed="'+(S.size===s)+'"'+(off?' disabled':'')+'>'+K.esc(s)+'</button>';
      }).join('')+'</div>';
    }
    var none=K.stock(p)<1;
    var choose=none?'':(S.color===null?'Choisissez une couleur':(S.size===null?'Choisissez une taille':''));
    var blocked=none||(vs.length>0&&!choose&&(!v||v.stock<1));
    var info=none?'Épuisé':choose||(blocked?'Indisponible dans cette combinaison':(v&&v.stock<=3?'Plus que '+v.stock+' en stock':'En stock'));
    h+='<p class="kp-st'+(blocked?' off':(choose?' ch':''))+'" role="status"><i></i>'+info+'</p>';
    h+='<div class="kp-q"><b>Quantité</b><div class="kp-qs"><button data-act="minus" aria-label="Diminuer la quantité">−</button><b id="qv" role="status" aria-live="polite">'+S.qty+'</b><button data-act="plus" aria-label="Augmenter la quantité">+</button></div></div>';
    h+='<button class="kp-add" data-act="add"'+(blocked?' disabled':'')+'>'+(none?'Article épuisé':blocked?'Indisponible':IC.cart+'Ajouter au panier')+'</button>';
    var wl=K.waLink('Bonjour '+(K.cfg.shop_name||'KBZ SHOP')+', cet article m\'intéresse : '+p.name+' ('+K.fmt(price)+')'+(S.color?' - '+S.color:'')+(S.size?' - '+S.size:'')+'\n'+link());
    h+='<div class="kp-r2"><a class="kp-wa'+(blocked?' kp-no" aria-disabled="true"':'" target="_blank" rel="noopener" href="'+K.esc(wl)+'"')+'>'+IC.wa+'<span>Commander sur WhatsApp<span class="sr"> (s\'ouvre dans WhatsApp)</span></span></a><button class="kp-sh" data-act="share">'+IC.share+'<span>Partager</span></button></div>';
    h+='<p class="kp-pay">'+IC.truck+'<span>Paiement : Mobile Money ou à la livraison</span></p></div></div></div>';
    app.innerHTML=h;
    checkDescription();
  }

  async function share(){
    var t=p.name+' - '+K.fmt(K.price(p,variant())),u=link();
    try{
      if(navigator.share){await navigator.share({title:p.name,text:t,url:u});return;}
    }catch(x){if(x&&x.name==='AbortError')return;}
    window.open('https://wa.me/?text='+encodeURIComponent(t+'\n'+u),'_blank','noopener');
  }
  function addCart(){
    if(colors.length&&S.color===null)return K.toast('Choisissez une couleur',1);
    if(sizes.length&&S.size===null)return K.toast('Choisissez une taille',1);
    var v=variant();
    if(!v||v.stock<1)return K.toast('Cette option est indisponible',1);
    var ex=K.cart.filter(function(i){return i.variant_id===v.id;})[0];
    var have=ex?ex.qty:0;
    if(have+S.qty>v.stock)return K.toast('Stock insuffisant ('+v.stock+' disponibles)',1);
    if(ex){ex.qty+=S.qty;ex.max=v.stock;}
    else{
      var im=K.images(p,v.color||null);
      K.cart.push({variant_id:v.id,product_id:p.id,name:p.name,color:v.color,size:v.size,
        price:K.price(p,v),qty:S.qty,image:im.length?im[0].url:K.PH,max:v.stock});
    }
    K.saveCart();
    K.toast('Ajouté au panier ✓');
  }
  function zoom(){
    var imgs=K.images(p,S.color||null);
    var u=imgs.length?imgs[S.i].url:K.PH;
    var opener=document.activeElement;
    var z=document.createElement('div');
    z.className='zoom';
    z.setAttribute('role','dialog');
    z.setAttribute('aria-modal','true');
    z.setAttribute('aria-label','Photo agrandie : '+p.name);
    z.innerHTML='<button class="x" aria-label="Fermer la photo">✕</button><img src="'+K.esc(u)+'" alt="'+K.esc(p.name)+'">';
    function key(e){if(e.key==='Escape')close();}
    function close(){
      z.remove();
      document.removeEventListener('keydown',key);
      if(opener&&opener.focus)opener.focus();
    }
    z.onclick=close;
    document.addEventListener('keydown',key);
    document.body.appendChild(z);
    z.firstChild.focus();
  }
  app.onclick=function(e){
    var b=e.target.closest('[data-act]');
    if(!b)return;
    var a=b.getAttribute('data-act'),ri=b.getAttribute('data-i'),i=+ri;
    if(a==='zoom'){zoom();return;}
    if(a==='add'){addCart();return;}
    if(a==='share'){share();return;}

    /* Ouvrir ou refermer uniquement la description */
    if(a==='description'){
      var ds=app.querySelector('.kp-ds');
      if(!ds)return;
      var expanded=ds.classList.toggle('kp-expanded');
      b.textContent=expanded?'Voir moins':'Voir plus';
      b.setAttribute('aria-expanded',String(expanded));
      return;
    }

    if(a==='minus'||a==='plus'){
      var v=variant(),mx=v?v.stock:20;
      S.qty=a==='minus'?Math.max(1,S.qty-1):Math.max(1,Math.min(mx,S.qty+1));
      app.querySelector('#qv').textContent=S.qty;
      return;
    }
    if(a==='prev'||a==='next'){
      var n=K.images(p,S.color||null).length||1;
      S.i=(S.i+(a==='next'?1:n-1))%n;
    }
    else if(a==='thumb'){S.i=i;}
    else if(a==='color'){S.color=colors[i];S.i=0;}
    else if(a==='size'){S.size=sizes[i];}
    render();
    var nb=app.querySelector('[data-act="'+a+'"]'+(ri!==null?'[data-i="'+ri+'"]':''));
    if(nb&&!nb.disabled)nb.focus();
  };
  render();
};
})();
// FIN app2.js

/* app15.js : menu latéral et suivi de commande */
(function(){
'use strict';
var K=window.K;
if(!K)return;
var KEY='kbz_suivi',SLOGAN='Ton style, ton choix !';

function ic(p){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';}
var I={
menu:ic('<path d="M4 6h16M4 12h16M4 18h16"/>'),
x:ic('<path d="M6 6l12 12M18 6 6 18"/>'),
home:ic('<path d="M3 11l9-8 9 8v10h-6v-7H9v7H3z"/>'),
grid:ic('<path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/>'),
cart:ic('<circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M2 3h3l3 13h11l2-9H6"/>'),
box:ic('<path d="M12 3l9 5v8l-9 5-9-5V8zM3 8l9 5 9-5M12 13v8"/>'),
heart:ic('<path d="M12 21C-6 9 6-2 12 6c6-8 18 3 0 15z"/>'),
info:ic('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>'),
tel:ic('<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2z"/>'),
help:ic('<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3zM19 19c0 2-3 2-6 2"/>'),
ok:ic('<path d="M5 12l5 5 9-10"/>'),
truck:ic('<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>')
};

var st=document.createElement('style');
st.textContent=[
'.lgo{margin-right:auto}',
'#kmenu{display:flex;align-items:center;justify-content:center;width:40px;height:44px;margin:0 8px 0 -6px;border:0;background:none;color:#2447e5;cursor:pointer}',
'#kmenu svg,.kdr svg,.ks svg{width:24px;height:24px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.kov{position:fixed;inset:0;z-index:100;background:rgba(15,23,42,.45);opacity:0;visibility:hidden;transition:.25s}',
'.kdr{position:absolute;top:0;bottom:0;left:0;display:flex;flex-direction:column;width:82%;max-width:320px;padding:16px;overflow-y:auto;background:#fff;transform:translateX(-100%);transition:transform .25s ease}',
'.kov.on{opacity:1;visibility:visible}.kov.on .kdr{transform:none}',
'.kx{align-self:flex-end;border:0;background:none;color:#0f172a;padding:4px;cursor:pointer}',
'.kbr{display:flex;align-items:center;gap:10px;padding-bottom:14px;border-bottom:1px solid #e5e9f2}',
'.kbr img{width:52px;height:52px;border-radius:50%}',
'.kbr b{display:block;font:italic 900 20px system-ui;color:#2447e5}.kbr small{color:#475569}',
'.kit{display:flex;align-items:center;gap:14px;width:100%;margin-top:4px;padding:12px;border:0;border-radius:12px;background:none;font:600 15px system-ui;color:#0f172a;text-align:left;text-decoration:none;cursor:pointer}',
'.kit svg{color:#2447e5}.kit.on{background:#e8edff;color:#2447e5}',
'.khl{display:flex;align-items:center;gap:12px;margin-top:16px;padding:14px;border-radius:14px;background:#eef2ff;color:#0f172a;font-size:13px;text-decoration:none}',
'.khl svg{color:#2447e5}',
'.kdr .khl{margin-top:auto}',
'.ks{max-width:480px;margin:0 auto;padding:12px 16px 24px}',
'.kbk{border:0;background:none;padding:6px 0;font:700 14px system-ui;color:#0f172a;cursor:pointer}',
'.ks h1{margin:8px 0 14px;font-size:22px}',
'.kil{display:flex;justify-content:center;padding:22px;border-radius:18px;background:#eef2ff;color:#2447e5}',
'.ks .kil svg{width:84px;height:84px;stroke-width:1.2}',
'.ks label{display:block;margin:14px 0 6px;font:700 14px system-ui}',
'.ks input{box-sizing:border-box;width:100%;padding:13px;border:1px solid #cbd5e1;border-radius:12px;font-size:16px}',
'.kgo{width:100%;margin-top:16px;padding:14px;border:0;border-radius:12px;background:#2447e5;color:#fff;font:800 15px system-ui;cursor:pointer}',
'.kgo:disabled{opacity:.6}',
'.ker{margin:12px 0 0;color:#b91c1c;font-size:14px}',
'.kcd{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px;border-radius:14px;background:#eef2ff;font-size:13px}',
'.kbg{padding:5px 10px;border-radius:99px;background:#ffc933;font-weight:800;white-space:nowrap}',
'.ktl{list-style:none;margin:14px 0 0;padding:0}',
'.ktl li{position:relative;display:flex;gap:12px;padding:10px;border-radius:14px;color:#64748b;font-size:13px}',
'.ktl li:not(:last-child)::after{content:"";position:absolute;left:27px;top:46px;bottom:-10px;width:2px;background:#cbd5e1}',
'.ktl li.dn:not(:last-child)::after{background:#2447e5}',
'.ktl i{display:flex;align-items:center;justify-content:center;flex:none;width:36px;height:36px;border-radius:50%;background:#e2e8f0}',
'.ktl b{display:block;font-size:15px}.ktl p{margin:3px 0 0}',
'.ktl .dn{color:#0f172a}.ktl .dn i,.ktl .cu i{background:#2447e5;color:#fff}',
'.ktl .cu{background:#eef2ff;color:#0f172a}.ktl .cu b{color:#2447e5}'
].join('');
document.head.appendChild(st);

function wa(t){return K.esc(K.waLink('Bonjour '+(K.cfg.shop_name||'KBZ SHOP')+', '+t));}
function help(t){return'<a class="khl" target="_blank" rel="noopener" href="'+wa(t)+'">'+I.help+'<span><b>Besoin d\'aide ?</b><br>Contactez-nous sur WhatsApp</span></a>';}

var ov;
function close(){ov.classList.remove('on');document.body.style.overflow='';}
function open(){
if(!ov){
ov=document.createElement('div');
ov.className='kov';
document.body.appendChild(ov);
ov.addEventListener('click',function(e){
if(e.target===ov||e.target.closest('.kx')){close();return;}
var b=e.target.closest('[data-m]');
if(!b){if(e.target.closest('a'))close();return;}
close();
var v=b.getAttribute('data-m');
if(v!=='fav'){K.go(v);return;}
var f=K.$$('#bn button').filter(function(x){return x.textContent.indexOf('Favoris')>-1;})[0];
if(f)f.click();
});
ov.offsetWidth;
}
function it(v,i,t){return'<button class="kit'+(K.state.view===v?' on':'')+'" data-m="'+v+'">'+i+t+'</button>';}
ov.innerHTML='<nav class="kdr" aria-label="Menu"><button class="kx" aria-label="Fermer le menu">'+I.x+'</button>'+
'<div class="kbr"><img src="icon-v2-192.png" alt=""><div><b>KBZ SHOP</b><small>'+SLOGAN+'</small></div></div>'+
it('home',I.home,'Accueil')+it('cats',I.grid,'Catégories')+it('cart',I.cart,'Panier')+
it('track',I.box,'Suivre ma commande')+it('fav',I.heart,'Favoris')+it('about',I.info,'À propos')+
'<a class="kit" target="_blank" rel="noopener" href="'+wa('je souhaite vous contacter.')+'">'+I.tel+'Nous contacter</a>'+
help('j\'ai besoin d\'aide.')+'</nav>';
ov.classList.add('on');
document.body.style.overflow='hidden';
}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov)close();});

var render=K.renderHd;
K.renderHd=function(){
render.apply(this,arguments);
var l=K.$('#hd .lgo');
if(!l||K.$('#kmenu'))return;
var b=document.createElement('button');
b.id='kmenu';
b.setAttribute('aria-label','Ouvrir le menu');
b.innerHTML=I.menu;
b.onclick=open;
l.parentNode.insertBefore(b,l);
};

function date(s){
return s?new Date(s).toLocaleString('fr-FR',{timeZone:'Africa/Abidjan',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}):'';
}

var STEPS=[
['nouvelle','Commande passée',I.ok,'Votre commande a été enregistrée.'],
['confirmee','En préparation',I.box,'Notre équipe prépare votre commande.'],
['en_livraison','Expédiée',I.truck,'Votre commande est en route.'],
['livree','Livrée',I.ok,'Votre commande a été remise.']
];

function result(o){
var n=STEPS.map(function(s){return s[0];}).indexOf(o.status);
var label=o.status==='annulee'?'Annulée':(STEPS[n]?STEPS[n][1]:o.status);
var h='<div class="kcd"><div><b>Commande N° '+K.esc(o.ref)+'</b><br>Passée le '+date(o.created_at)+'</div><span class="kbg">'+K.esc(label)+'</span></div>';
if(o.status==='annulee')return h+'<p>Cette commande a été annulée. Contactez-nous pour plus d\'informations.</p>';
return h+'<ol class="ktl">'+STEPS.map(function(s,i){
var done=i<n||o.status==='livree',cur=i===n&&!done;
var ev=(o.history||[]).filter(function(x){return x.status===s[0];})[0];
var when=i===0?date(o.created_at):(ev?date(ev.at):'');
return'<li class="'+(done?'dn':cur?'cu':'')+'"><i>'+(done?I.ok:s[2])+'</i><div><b>'+s[1]+'</b>'+
(done||cur?when:'En attente')+'<p>'+s[3]+'</p></div></li>';
}).join('')+'</ol>';
}

K.titles.track='Suivi de ma commande';
K.views.track=function(el,arg){
var s={};
try{s=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){}
el.innerHTML='<div class="ks"><button class="kbk">← Retour</button><h1>Suivi de ma commande</h1>'+
'<div id="kfm"><div class="kil">'+I.box+'</div>'+
'<label for="kref">Numéro de commande</label><input id="kref" placeholder="KBZ-123456" maxlength="12" value="'+K.esc(s.ref)+'">'+
'<label for="ktel">Téléphone utilisé pour la commande</label><input id="ktel" type="tel" maxlength="20" value="'+K.esc(s.phone)+'">'+
'<button class="kgo">Suivre ma commande</button><p class="ker" role="alert"></p></div>'+
'<div id="kres"></div>'+help('j\'ai une question sur ma commande.')+'</div>';
var fm=K.$('#kfm',el),res=K.$('#kres',el),btn=K.$('.kgo',el),er=K.$('.ker',el);
K.$('.kbk',el).onclick=function(){
if(fm.style.display==='none'){fm.style.display='';res.innerHTML='';}
else K.go('home');
};
async function search(){
var ref=K.$('#kref',el).value.trim(),tel=K.$('#ktel',el).value.trim();
if(!ref||!tel){er.textContent='Remplissez les deux champs.';return;}
er.textContent='';btn.disabled=true;
try{
var o=await K.rpc('track_order',{p_ref:ref,p_phone:tel});
if(!fm.isConnected)return;
if(o.ok){
try{localStorage.setItem(KEY,JSON.stringify({ref:o.ref,phone:tel}));}catch(e){}
fm.style.display='none';
res.innerHTML=result(o);
}else er.textContent=o.error==='bloque'?'Trop d\'essais. Réessayez dans une heure.':'Aucune commande trouvée. Vérifiez le numéro et le téléphone.';
}catch(e){er.textContent='Connexion impossible. Réessayez.';}
btn.disabled=false;
}
btn.onclick=search;
if(arg==='auto'&&s.ref&&s.phone)search();
};

/* Bouton de suivi sur la confirmation */
var success=K.views.success;
K.views.success=function(el){
success.apply(this,arguments);
var o=K.last,w=K.$('.wa',el);
if(!o||!o.ref||!w)return;
try{localStorage.setItem(KEY,JSON.stringify({ref:o.ref,phone:o.phone}));}catch(e){}
var b=document.createElement('button');
b.className='kgo';
b.textContent='Suivre ma commande';
b.onclick=function(){K.go('track','auto');};
w.parentNode.insertBefore(b,w.nextSibling);
};

K.views.about=function(el){
el.innerHTML='<div class="ks"><button class="kbk" data-go="home">← Retour</button><h1>À propos</h1>'+
'<p><b>KBZ SHOP</b> · '+SLOGAN+'</p><p>Maillots, vêtements, chaussures et accessoires.</p>'+
'<p>'+K.esc(K.cfg.address||'')+'</p>'+help('j\'ai une question.')+'</div>';
};
K.titles.about='À propos';
})();
// FIN app15.js

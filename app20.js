(function(){
'use strict';
var K=window.K;
if(!K)return;
var esc=K.esc;
var st=document.createElement('style');
st.textContent=[
'#app:focus,#app:focus-visible{outline:none}',
'.kt{display:grid;grid-template-columns:1fr 1fr;margin:8px 12px 12px;padding:6px 0;border-radius:14px;background:#eef3ff;border:1px solid #dfe7fd}',
'.kt div{display:flex;align-items:center;gap:8px;padding:6px 8px;min-width:0;font:700 12px/1.25 system-ui;color:#0f172a}',
'.kt div:nth-child(even){border-left:1px solid #cbd8fb}',
'.kt svg{flex:none;width:32px;height:30px}',
'@media(min-width:620px){.kt{grid-template-columns:repeat(4,1fr);max-width:1068px;margin:8px auto 12px;min-height:76px}.kt div{justify-content:center}.kt div+div{border-left:1px solid #cbd8fb}}',
'.kf{background:#2447e5;color:#fff;padding:22px 16px 18px;font:14px/1.5 system-ui}',
'.kf a{color:#fff;text-decoration:none}',
'.kf .in{max-width:1068px;margin:0 auto;text-align:center}',
'.kf .lg{font:italic 900 30px/1 system-ui}',
'.kf .lg b{position:relative;display:inline-block}',
'.kf .lg b svg{position:absolute;left:-2px;bottom:-6px;width:100%;height:8px}',
'.kf .sg{margin-top:12px;font-size:13px}',
'.kf .rb{display:grid;grid-template-columns:1fr 1fr;column-gap:14px;align-items:start;margin:14px 0;text-align:left;border-top:1px solid rgba(255,255,255,.3)}',
'.kf details{border-bottom:1px solid rgba(255,255,255,.3);min-width:0}',
'.kf details:last-child{grid-column:1/-1}',
'.kf summary{display:flex;align-items:center;gap:7px;min-height:46px;font-weight:700;font-size:13px;line-height:1.3;cursor:pointer;list-style:none}',
'.kf summary::-webkit-details-marker{display:none}',
'.kf summary::after{content:"+";margin-left:auto;font-size:18px}',
'.kf [open] summary::after{content:"−"}',
'.kf summary svg{flex:none;width:20px;height:20px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
'.kf .ls{display:flex;flex-direction:column;align-items:flex-start;padding-bottom:10px;font-size:13px}',
'.kf .ls a,.kf .ls button{padding:6px 0;background:none;border:0;color:#fff;font:inherit;text-align:left;overflow-wrap:anywhere}',
'.kf .ls p{margin:4px 0}',
'.kf .so{display:flex;justify-content:center;gap:14px}',
'.kf .so a{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border:1.5px solid rgba(255,255,255,.6);border-radius:50%}',
'.kf .so svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.kf .ct{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 18px;margin:10px 0}',
'.kf .ct a{padding:8px 0;overflow-wrap:anywhere}',
'.kf .cp{border-top:1px solid rgba(255,255,255,.3);padding-top:12px;font-size:12px}',
'@media(min-width:760px){.kf .rb{grid-template-columns:repeat(5,1fr)}.kf details:last-child{grid-column:auto}}'
].join('');
document.head.appendChild(st);

function svg(v,p){return'<svg viewBox="'+v+'" aria-hidden="true">'+p+'</svg>';}
var TRUCK=svg('0 0 48 36','<path fill="#2447e5" d="M2 6a3 3 0 0 1 3-3h23a2 2 0 0 1 2 2v23H2z"/><path fill="#3d63f0" d="M30 10h8.500l7.500 9v9H30z"/><path fill="#dbe6ff" d="M33 13h5l5 6H33z"/><path stroke="#fff" stroke-width="1.6" d="M6 10h15M6 15h10"/><path fill="#132a9a" d="M2 25h44v4H2z"/><g fill="#0f172a" stroke="#fff" stroke-width="1.5"><circle cx="12" cy="29" r="5"/><circle cx="37" cy="29" r="5"/></g><g fill="#fff"><circle cx="12" cy="29" r="1.6"/><circle cx="37" cy="29" r="1.6"/></g><path fill="#ffc933" d="M43 21h3v3h-3z"/>');
var SHIELD=svg('0 0 36 36','<path fill="#2447e5" d="M18 1l15 5v11c0 9-6 15-15 18C9 32 3 26 3 17V6z"/><path fill="#4a70f5" d="M18 5l11 3.700V17c0 6.500-4 11.500-11 14z"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M11 18l5 5 9-10"/>');
var BOLT=svg('0 0 36 36','<path fill="#2447e5" stroke="#132a9a" stroke-width="1.5" stroke-linejoin="round" d="M22 1L6 21h10l-3 14 17-21H19z"/><path fill="#6f92ff" d="M20 6L10 19h8z"/>');
var MEDAL=svg('0 0 36 36','<path fill="#132a9a" d="M10 20L5 33l6-1 3 4 5-13zM26 20l5 13-6-1-3 4-5-13z"/><path fill="#2447e5" d="M18 1l4 3 5-.5 2 4.500 4.500 2-.5 5 3 4-3 4-4.500 1-3 3.500-4.500-1.500-3 2-3-2-4.500 1.500-3-3.500L2.500 19l-1-4 3-4-.5-5 4.500-2 2-4.500 5 .5z" transform="translate(2 0) scale(.9)"/><circle cx="18" cy="14" r="8.500" fill="#fff"/><path fill="none" stroke="#2447e5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M14 14l3 3 5-6"/>');

function ic(p){return svg('0 0 24 24',p);}
var HEAD=ic('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H6a2 2 0 0 1-2-2zM20 14h-3v6h1a2 2 0 0 0 2-2z"/>');
var BOX=ic('<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>');
var STORE=ic('<path d="M4 10v10h16V10M3 9l2-5h14l2 5M3 9h18M9 20v-6h6v6"/>');
var MAIL=ic('<path d="M3 5h18v14H3zM3 6l9 7 9-7"/>');
var CARD=ic('<path d="M3 5h18v14H3zM3 10h18M7 15h4"/>');

function ln(u,t){return'<a href="'+u+'">'+t+'</a>';}
function ex(u,t,l){return'<a href="'+u+'" target="_blank" rel="noopener"'+(l?' aria-label="'+l+'"':'')+'>'+t+'</a>';}
function go(v,t){return'<button type="button" data-go="'+v+'">'+t+'</button>';}
function rub(i,t,c){return'<details><summary>'+i+'<span>'+t+'</span></summary><div class="ls">'+c+'</div></details>';}

K.renderFt=function(){
var f=K.$('#ft');
if(!f)return;
var shop=K.esc(K.cfg.shop_name||'KBZ SHOP'),
wa=esc(K.waLink('Bonjour KBZ SHOP, je voudrais commander.')),
ph=String(K.cfg.phone||''),
tel=ph?'tel:'+esc(ph.replace(/[^\d+]/g,'')):'',
em=String(K.cfg.email||'').trim(),
mail=em?'mailto:'+esc(em):'',
tt='https://www.tiktok.com/@kbz.shop.ci';
var contacts=ex(wa,'WhatsApp')+(tel?ln(tel,esc(ph)):'')+(mail?ln(mail,esc(em)):'');
f.innerHTML='<div class="kt">'+
'<div>'+TRUCK+'<span>Livraison partout en Côte d\'Ivoire</span></div>'+
'<div>'+SHIELD+'<span>Paiement sécurisé</span></div>'+
'<div>'+BOLT+'<span>Livraison rapide</span></div>'+
'<div>'+MEDAL+'<span>Qualité garantie</span></div></div>'+
'<footer class="kf"><div class="in">'+
'<div class="lg"><b>KBZ<svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8C30 2 70 0 100 2 70 4 35 6 0 8z" fill="#ffc933"/></svg></b> SHOP</div><p class="sg">Ton style, ton choix.</p>'+
'<div class="rb">'+
rub(HEAD,'Aide et commande',ex(wa,'Commander sur WhatsApp')+ln('conditions-de-vente.html','Conditions de vente'))+
rub(BOX,'Livraison et retours',ln('conditions-de-vente.html','Livraison')+ln('confidentialite.html#remboursement','Remboursement'))+
rub(STORE,'La boutique',go('home','Accueil')+go('cats','Catégories')+ln('mentions-legales.html','Mentions légales')+ln('confidentialite.html#confidentialite','Confidentialité')+ln('confidentialite.html#cookies','Cookies')+(K.cfg.address?'<p>'+esc(K.cfg.address)+'</p>':''))+
rub(MAIL,'Nous contacter',contacts)+
rub(CARD,'Moyens de paiement','<p>Mobile Money</p><p>Paiement à la livraison (après dépôt)</p>')+
'</div>'+
'<div class="so">'+
ex(wa,ic('<path d="M3 21l1.700-5A9 9 0 1 1 8 19.300z"/><path d="M9 9c0 3 3 6 6 6l1-1.500-2-1-1 1c-1-.5-2-1.500-2.500-2.500l1-1-1-2z"/>'),'WhatsApp')+
ex(tt,ic('<path d="M13 3v12a4 4 0 1 1-4-4M13 3c.5 3 2.500 5 6 5"/>'),'TikTok')+
'</div>'+
'<div class="ct">'+(mail?ln(mail,'✉ '+esc(em)):'')+(tel?ln(tel,'✆ '+esc(ph)):'')+'</div>'+
'<p class="cp">© 2026 '+shop+'. Tous droits réservés.</p>'+
'</div></footer>';
};
})();
// FIN app20.js

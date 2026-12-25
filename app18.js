(function(){
'use strict';
var K=window.K;
if(!K||!K.tabs||!K.tabs.dash)return;
var esc=K.esc;
var ST={nouvelle:'Nouvelle',confirmee:'Confirmée',en_livraison:'En livraison',livree:'Livrée',annulee:'Annulée'};
var days=7;

var st=document.createElement('style');
st.textContent=[
'.dh{padding:18px;border-radius:18px;background:#2447e5;color:#fff;margin-bottom:12px;border-bottom:4px solid #ffc933}',
'.dh b{display:block;font-size:20px}',
'.dg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}',
'.dg .stat{padding:14px}',
'.dg .wide{grid-column:1/-1}',
'.dc svg{display:block;width:100%;height:auto;margin-top:8px}',
'.dc .chip{padding:8px 14px;font-size:13px}',
'.do{display:block;width:100%;text-align:left;padding:12px 0;border-bottom:1px solid #e3e7f0}'
].join('');
document.head.appendChild(st);

/* Ventes = commandes livrees, classees par date de commande */
function chart(d){
  var v=[],labels=[],total=0,i;
  var t=new Date();t.setHours(0,0,0,0);
  for(i=days-1;i>=0;i--){
    var day=new Date(t.getFullYear(),t.getMonth(),t.getDate()-i),key=day.toDateString();
    var s=d.reduce(function(a,o){
      return o.status==='livree'&&new Date(o.created_at).toDateString()===key?a+o.total:a;
    },0);
    v.push(s);total+=s;
    labels.push(day.toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'}));
  }
  var max=Math.max.apply(null,v)||1,w=320/days;
  var bars=v.map(function(x,n){
    var h=x?Math.max(4,x/max*90):1;
    return'<rect x="'+(n*w+w*.18)+'" y="'+(100-h)+'" width="'+(w*.64)+'" height="'+h+'" rx="2" fill="'+(x?'#2447e5':'#cbd5e1')+'"><title>'+labels[n]+' : '+K.fmt(x)+'</title></rect>';
  }).join('');
  var axis='<text x="0" y="116" font-size="11" fill="#5b6478">'+labels[0]+'</text><text x="320" y="116" font-size="11" fill="#5b6478" text-anchor="end">'+labels[days-1]+'</text>';
  return'<div class="box dc"><div class="row"><b>Évolution des ventes</b><span><button class="chip'+(days===7?' on':'')+'" data-j="7">7 j</button> <button class="chip'+(days===30?' on':'')+'" data-j="30">30 j</button></span></div>'+
    '<p class="mut">'+(total?'Livrées : '+K.fmt(total):'Aucune vente livrée sur cette période.')+'</p>'+
    '<svg viewBox="0 0 320 120" role="img" aria-label="Ventes livrées sur '+days+' jours : '+K.fmt(total)+'">'+bars+axis+'</svg></div>';
}

K.tabs.dash.render=async function(el){
  el.innerHTML='<div class="load">Chargement…</div>';
  var d;
  try{d=await K.rpc('staff_orders');}
  catch(e){el.innerHTML='<p class="err">'+esc(e.message)+'</p>';return;}
  var P=K.state.products;
  function n(s){return d.filter(function(o){return o.status===s;}).length;}
  var ca=d.reduce(function(a,o){return o.status==='livree'?a+o.total:a;},0);
  function card(v,l,c){return'<div class="stat'+(c?' '+c:'')+'"><b>'+v+'</b>'+l+'</div>';}
  function draw(){
    var last=d.slice().sort(function(a,b){return new Date(b.created_at)-new Date(a.created_at);}).slice(0,3);
    el.innerHTML='<div class="dh"><b>Bonjour '+esc(K.state.staff.display_name||'')+' !</b>Bienvenue dans votre espace vendeur</div>'+
      '<div class="dg">'+card(K.fmt(ca),'Chiffre d\'affaires (livrées)','wide')+card(n('nouvelle'),'Nouvelles')+card(n('confirmee')+n('en_livraison'),'En cours')+card(n('livree'),'Livrées')+card(P.length,'Articles')+card(P.filter(function(p){return K.stock(p)<1;}).length,'En rupture','wide')+'</div>'+
      chart(d)+
      '<div class="box"><b>Dernières commandes</b>'+(last.length?last.map(function(o){
        return'<button class="do" data-or="1"><span class="row"><b>'+esc(o.ref)+'</b><span class="st '+o.status+'">'+ST[o.status]+'</span></span><span class="row"><span class="mut">'+esc(o.customer_name)+' · '+new Date(o.created_at).toLocaleDateString('fr-FR')+'</span><b>'+K.fmt(o.total)+'</b></span></button>';
      }).join(''):'<p class="mut">Aucune commande.</p>')+'</div>'+
      '<p class="mut">Les 300 dernières commandes sont prises en compte.</p>';
  }
  el.onclick=function(e){
    var j=e.target.closest('[data-j]');
    if(j){days=+j.getAttribute('data-j');draw();return;}
    if(e.target.closest('[data-or]')){
      var b=document.querySelector('#app .tabs [data-t="orders"]');
      if(b)b.click();
    }
  };
  draw();
};
})();
// FIN app18.js
